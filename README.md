# Portfólio Pessoal (`Eduardoss45/portfolio`)

Aplicação web desenvolvida em **Next.js (TypeScript)** para apresentação de projetos, experiência profissional e habilidades técnicas, hospedada na **Vercel** (`portfolio-sigma-henna-37.vercel.app`).

---

## Como os Dados Funcionam

Este repositório contém apenas o código-fonte da interface e das rotas de API. Todo o conteúdo exibido no site é consumido remotamente a partir do repositório de dados **[Eduardoss45/portfolio-data](https://github.com)**:

- `profile.json` — Informações pessoais, bio e links sociais.
- `experience.json` — Trajetória profissional e formações.
- `projects.json` — Lista de projetos exibidos no portfólio.
- `technologies.json` — Stack e ferramentas.

Para atualizar qualquer texto, projeto ou experiência no site, basta editar o JSON correspondente no repositório `portfolio-data` (sem precisar alterar código neste repositório).

---

## Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz do projeto para rodar localmente e mantenha os mesmos valores configurados em **Vercel > Project Settings > Environment Variables**.

```env
RESEND_API_KEY=re_xxxxxxxxx
CONTACT_FROM_EMAIL="Portfólio <onboarding@resend.dev>"
CONTACT_TO_EMAIL=seu-email@dominio.com
GITHUB_DATA_OWNER=Eduardoss45
GITHUB_DATA_REPO=portfolio-data
GITHUB_TOKEN=github_pat_xxxxxxxxx
```

### 1. Formulário de Contato (Resend)

| Variável             | O que vai                                                                   | Observações de Manutenção                                                                                                                                  |
| :------------------- | :-------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `RESEND_API_KEY`     | Chave de API gerada no painel do [Resend](https://resend.com) (`API Keys`). | Precisa ter permissão de envio (_Sending access_). Se o formulário retornar erro 500, verifique se a chave não foi revogada.                               |
| `CONTACT_FROM_EMAIL` | Remetente exibido nos e-mails recebidos.                                    | Sem domínio próprio verificado no Resend, mantenha exatamente `"Portfólio <onboarding@resend.dev>"`.                                                       |
| `CONTACT_TO_EMAIL`   | E-mail de destino que recebe as mensagens do formulário.                    | **Regra do plano gratuito do Resend:** enquanto usar `onboarding@resend.dev`, este campo **deve ser obrigatoriamente** o mesmo e-mail da sua conta Resend. |

### 2. Consumo de Dados e Repositórios (GitHub)

| Variável            | O que vai                                                       | Observações de Manutenção                                                                                                                                                                                                                                                 |
| :------------------ | :-------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `GITHUB_DATA_OWNER` | Dono do repositório onde estão os arquivos JSON.                | Valor: `Eduardoss45`.                                                                                                                                                                                                                                                     |
| `GITHUB_DATA_REPO`  | Nome do repositório de dados.                                   | Valor: `portfolio-data`.                                                                                                                                                                                                                                                  |
| `GITHUB_TOKEN`      | Personal Access Token (PAT) do GitHub para autenticação na API. | Evita bloqueio por _rate limit_ da API do GitHub e permite leitura caso algum repositório seja privado. Gere em **GitHub > Settings > Developer settings > Personal access tokens > Fine-grained tokens** com acesso de leitura (_Read-only_ em _Contents_ e _Metadata_). |

---

## Rodando Localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

---

## Checklist Rápido se Algo Parar de Funcionar

1. **Projetos ou dados não carregam:** Verifique se o `GITHUB_TOKEN` expirou no GitHub. Se expirou, gere um novo, atualize na **Vercel** e faça um **Redeploy**.
2. **Formulário de contato falha:** Confira se `RESEND_API_KEY` está ativa e se `CONTACT_TO_EMAIL` bate com o e-mail cadastrado no Resend.
3. **Alterei um JSON no `portfolio-data` e não mudou no site:** Aguarde a revalidação de cache do Next.js ou force um **Redeploy** na Vercel.
