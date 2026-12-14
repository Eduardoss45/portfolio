'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navigation } from '@/data/navigation';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <a
          href="#"
          className="text-base font-semibold tracking-tight text-foreground transition-opacity hover:opacity-80"
        >
          {navigation.brand}
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-6 md:flex">
          {navigation.items.map(item => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setIsOpen(prev => !prev)}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background text-foreground transition-colors hover:bg-secondary md:hidden"
        >
          {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {isOpen && (
        <nav
          aria-label="Navegação mobile"
          className="border-t border-border bg-background px-4 py-4 md:hidden"
        >
          <ul className="mx-auto flex max-w-5xl flex-col space-y-3">
            {navigation.items.map(item => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block rounded-md py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
