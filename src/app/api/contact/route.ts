import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 3;
const requestLog = new Map<string, number[]>();

function pruneExpiredEntries(now: number): void {
  for (const [key, timestamps] of requestLog) {
    const active = timestamps.filter(time => now - time < RATE_LIMIT_WINDOW_MS);
    if (active.length === 0) {
      requestLog.delete(key);
    } else if (active.length !== timestamps.length) {
      requestLog.set(key, active);
    }
  }
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  pruneExpiredEntries(now);

  const recent = requestLog.get(ip) ?? [];
  if (recent.length >= RATE_LIMIT_MAX) {
    return true;
  }

  recent.push(now);
  requestLog.set(ip, recent);
  return false;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const forwardedFor = request.headers.get('x-forwarded-for');
  const realIp = request.headers.get('x-real-ip');
  const ip = forwardedFor?.split(',')[0]?.trim() || realIp?.trim() || 'unknown';

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: 'Muitas tentativas. Aguarde alguns minutos antes de enviar novamente.' },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Corpo da requisição inválido.' }, { status: 400 });
  }

  if (!body || typeof body !== 'object') {
    return NextResponse.json({ error: 'Formato de dados inválido.' }, { status: 400 });
  }

  const { name, email, message } = body as Record<string, unknown>;

  if (typeof name !== 'string' || typeof email !== 'string' || typeof message !== 'string') {
    return NextResponse.json({ error: 'Todos os campos devem ser texto válido.' }, { status: 400 });
  }

  const cleanName = name.trim().replace(/[\r\n]+/g, ' ');
  const cleanEmail = email.trim();
  const cleanMessage = message.trim();

  if (!cleanName || !cleanEmail || !cleanMessage) {
    return NextResponse.json({ error: 'Preencha todos os campos obrigatórios.' }, { status: 400 });
  }

  if (cleanName.length > 100) {
    return NextResponse.json(
      { error: 'O nome deve ter no máximo 100 caracteres.' },
      { status: 400 }
    );
  }

  if (cleanEmail.length > 254 || !EMAIL_REGEX.test(cleanEmail)) {
    return NextResponse.json({ error: 'Informe um endereço de e-mail válido.' }, { status: 400 });
  }

  if (cleanMessage.length < 10 || cleanMessage.length > 2000) {
    return NextResponse.json(
      { error: 'A mensagem deve ter entre 10 e 2000 caracteres.' },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.CONTACT_FROM_EMAIL ?? 'Portfólio <onboarding@resend.dev>';
  const toEmail = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !toEmail) {
    console.error('Variáveis de ambiente de e-mail não configuradas.');
    return NextResponse.json(
      { error: 'Serviço de envio indisponível no momento.' },
      { status: 500 }
    );
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      replyTo: cleanEmail,
      subject: `Contato via Portfólio: ${cleanName}`,
      text: `Nome: ${cleanName}\nE-mail: ${cleanEmail}\n\nMensagem:\n${cleanMessage}`,
    });

    if (error) {
      console.error('Erro Resend:', error);
      return NextResponse.json(
        { error: 'Não foi possível enviar a mensagem no momento.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Erro inesperado na API de contato:', err);
    return NextResponse.json({ error: 'Erro interno ao enviar a mensagem.' }, { status: 500 });
  }
}
