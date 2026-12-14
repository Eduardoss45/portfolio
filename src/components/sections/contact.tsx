'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Loader2, Send, X } from 'lucide-react';
import { contact } from '@/data/contact';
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

  const handleCopyEmail = async () => {
    try {
      if (!navigator?.clipboard?.writeText) {
        throw new Error('Clipboard API indisponível');
      }
      await navigator.clipboard.writeText(contact.email);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('error');
    } finally {
      setTimeout(() => setCopyStatus('idle'), 2000);
    }
  };

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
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

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Falha ao enviar mensagem.');
      }

      setStatus('success');
      form.reset();
      setTimeout(() => {
        setOpen(false);
        setStatus('idle');
      }, 1800);
    } catch (err) {
      setStatus('error');
      setErrorMessage(err instanceof Error ? err.message : 'Erro inesperado ao enviar.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-5xl px-4 py-12">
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
              aria-label="Copiar e-mail"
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
                <Check className="h-4 w-4 text-emerald-500" />
              ) : copyStatus === 'error' ? (
                <X className="h-4 w-4 text-destructive" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </button>
          </div>
          {copyStatus === 'error' && (
            <p className="mt-1.5 text-xs text-destructive">
              Não foi possível copiar automaticamente. Selecione o e-mail acima para copiar.
            </p>
          )}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            {contact.socialLinks.map(link => {
              const Icon = link.icon;
              return (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.name}
                  title={link.username ?? link.name}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {Icon ? <Icon className="h-5 w-5" /> : <span>{link.name}</span>}
                </a>
              );
            })}
          </div>

          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary px-4 py-2.5 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/80">
              <span>Enviar e-mail</span>
              <ArrowUpRight className="h-4 w-4" />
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
                    required
                    disabled={isSubmitting}
                  />
                </div>

                {status === 'error' && (
                  <p className="text-xs font-medium text-destructive">{errorMessage}</p>
                )}

                {status === 'success' && (
                  <p className="text-xs font-medium text-emerald-500">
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
