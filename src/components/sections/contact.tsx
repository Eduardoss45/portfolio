'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Loader2, Send, X } from 'lucide-react';
import { contact } from '@/data/contact';
import SocialLinks from '@/components/layout/social-links';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

export default function Contact() {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const handleOpenChange = (nextOpen: boolean) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpen(nextOpen);
    setStatus('idle');
    setErrorMessage('');
  };

  const handleCopyEmail = async () => {
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
    }

    try {
      if (!navigator?.clipboard?.writeText) {
        throw new Error('Clipboard API indisponível');
      }
      await navigator.clipboard.writeText(contact.email);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('error');
    } finally {
      copyTimerRef.current = setTimeout(() => {
        setCopyStatus('idle');
        copyTimerRef.current = null;
      }, 2000);
    }
  };

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setIsSubmitting(true);
    setStatus('idle');
    setErrorMessage('');

    const formData = new FormData(form);
    const payload = {
      name: String(formData.get('name') ?? ''),
      email: String(formData.get('email') ?? ''),
      message: String(formData.get('message') ?? ''),
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      let data: { error?: unknown } | null = null;
      const contentType = response.headers.get('content-type') ?? '';
      if (contentType.includes('application/json')) {
        try {
          data = (await response.json()) as { error?: unknown };
        } catch {
          data = null;
        }
      }

      if (!response.ok) {
        const message =
          typeof data?.error === 'string' && data.error.trim()
            ? data.error
            : 'Falha ao enviar mensagem. Tente novamente mais tarde.';
        setStatus('error');
        setErrorMessage(message);
        return;
      }

      setStatus('success');
      form.reset();
      closeTimerRef.current = setTimeout(() => {
        setOpen(false);
        setStatus('idle');
        closeTimerRef.current = null;
      }, 1800);
    } catch {
      setStatus('error');
      setErrorMessage('Não foi possível conectar ao serviço de envio. Tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-5xl scroll-mt-16 px-4 py-12">
      <div className="rounded-xl border border-border bg-card p-6 sm:p-10">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {contact.eyebrow}
          </span>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {contact.title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
            {contact.description}
          </p>
        </div>

        <div className="mt-8">
          <span className="block text-sm font-semibold text-foreground">E-mail</span>
          <div className="mt-1.5 flex items-center justify-between gap-4">
            <span className="truncate text-sm text-muted-foreground sm:text-base">
              {contact.email}
            </span>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={copyStatus === 'copied' ? 'E-mail copiado' : 'Copiar e-mail'}
              title={
                copyStatus === 'copied'
                  ? 'Copiado!'
                  : copyStatus === 'error'
                    ? 'Não foi possível copiar'
                    : 'Copiar e-mail'
              }
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {copyStatus === 'copied' ? (
                <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
              ) : copyStatus === 'error' ? (
                <X className="h-4 w-4 text-destructive" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
          <span className="sr-only" aria-live="polite">
            {copyStatus === 'copied' ? 'E-mail copiado para a área de transferência.' : ''}
          </span>
          {copyStatus === 'error' && (
            <p role="alert" className="mt-1.5 text-xs text-destructive">
              Não foi possível copiar automaticamente. Selecione o e-mail acima para copiar.
            </p>
          )}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <SocialLinks links={contact.socialLinks} />

          <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogTrigger className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary px-4 py-2.5 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/80">
              <span>Enviar e-mail</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </DialogTrigger>

            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Enviar mensagem</DialogTitle>
                <DialogDescription>
                  Preencha os campos abaixo e responderei diretamente no seu e-mail.
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleSubmit} className="mt-2 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nome</Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Seu nome ou empresa"
                    maxLength={100}
                    required
                    disabled={isSubmitting}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Seu e-mail</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="voce@empresa.com"
                    maxLength={254}
                    required
                    disabled={isSubmitting}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Mensagem</Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Conte um pouco sobre a oportunidade, projeto ou assunto..."
                    rows={4}
                    minLength={10}
                    maxLength={2000}
                    required
                    disabled={isSubmitting}
                  />
                </div>

                {status === 'error' && (
                  <p role="alert" className="text-xs font-medium text-destructive">
                    {errorMessage}
                  </p>
                )}

                {status === 'success' && (
                  <p role="status" aria-live="polite" className="text-xs font-medium text-emerald-500">
                    Mensagem enviada com sucesso!
                  </p>
                )}

                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Enviando...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Enviar mensagem</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </section>
  );
}
