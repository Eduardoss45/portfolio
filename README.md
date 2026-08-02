# Flow

```bash
main
│
└── develop
     │
     ├── feat/setup-nextjs          ✅
     ├── feat/project-foundation
     ├── feat/layout
     ├── feat/home-page
     ├── feat/theme
     ├── feat/github-integration
     ├── feat/projects-page
     ├── feat/markdown-renderer
     ├── feat/blog
     ├── feat/contact
     └── feat/seo
```

## feat/project-foundation

Antes de fazer qualquer tela. Essa branch seria responsável por:

- organizar a estrutura de pastas; ✅
- remover arquivos de exemplo do Next.js; ✅
- configurar aliases (@/components, @/lib...); ✅
- criar componentes base (Container, Section, etc.); ✅
- configurar fontes; ✅
- adicionar constantes e tipos iniciais.

Exemplo de commits:

```bash
refactor: organize project structure
chore: remove default Next.js assets
feat: add application fonts
feat: create base container component
```
