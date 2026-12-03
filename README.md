# Site profissional — Psicóloga infantil e adolescente

## Páginas para as campanhas

- `/` continua sendo o site institucional, sem links para as páginas de campanha no menu.
- `/psicoterapia-adulto`: psicoterapia para adultos, presencial em Hortolândia e online.
- `/psicoterapia-infantil`: atendimento infantil presencial em Hortolândia, com participação dos responsáveis.

As duas páginas usam a mesma estrutura em `src/components/CampaignLanding.tsx`, com textos próprios em `src/lib/campaignContent.ts`. O nome da Fernanda no cabeçalho e o link na seção sobre levam de volta ao site institucional. Esses retornos recarregam a página para manter a medição de visualizações compatível com o Analytics existente.

Os destinos não aparecem no menu principal, mas são páginas públicas acessíveis por URL; não há bloqueio de indexação. Os caminhos independem do domínio e podem ser mantidos quando o domínio próprio for configurado. As campanhas do Google Ads precisam ter seus destinos atualizados separadamente, após a publicação.

Os botões reutilizam `NEXT_PUBLIC_WHATSAPP_NUMBER`, com mensagens iniciais diferentes para adulto e infantil, sem diagnóstico pré-preenchido. A avaliação neuropsicológica tem sua própria mensagem. Não há alteração na medição nem no consentimento de Analytics.

Para testar localmente: configure `NEXT_PUBLIC_WHATSAPP_NUMBER` em `.env.local`, execute `npm ci`, `npm run build` e `npm start`. Confira as duas rotas e a página inicial no computador e no celular. A configuração de produção do WhatsApp é mantida no provedor de hospedagem.

## Google Analytics e privacidade

- ID: `G-LDG98SWNGY`. A tag só carrega após autorização explícita no aviso de privacidade (Consent Mode básico). Apenas `analytics_storage` passa para `granted`; os três consentimentos publicitários continuam negados. Recusar não impede o uso do site.
- Evento próprio: `whatsapp_click`, sem mensagem, URL de destino, telefone ou identificação do serviço. Mede um clique, não uma conversa ou agendamento.
- A escolha fica salva por até 180 dias e pode ser alterada no rodapé. Aceites da versão anterior não autorizam cookies; recusas anteriores são respeitadas durante a validade. Recusar bloqueia a coleta e remove cookies GA acessíveis.
- Google Signals e personalização desativados. Consentimentos de publicidade permanecem negados. A URL enviada não contém parâmetros ou fragmentos; a referência contém somente a origem. Isso limita a atribuição de anúncios.
- **Antes de publicar — configuração obrigatória na conta:** em Administrador → Fluxos de dados → fluxo Web, desative a Medição otimizada. Os eventos automáticos (especialmente cliques de saída) podem enviar URLs completas com o texto pré-preenchido do WhatsApp; o evento próprio acima não precisa deles. Essa configuração não é controlada pelo repositório.
- Após publicar: validar a tag e `whatsapp_click` no Tag Assistant/Tempo real, avaliar a política de dados sensíveis antes de vincular GA4 ao Google Ads ou importar conversões. Não enviar dados de pacientes ou informações sobre saúde; manter publicidade personalizada desativada. Nenhuma dessas ações na conta foi executada pelo código.
- Testes: `node --test tests/analytics.test.cjs`.

Landing page institucional em Next.js 15 para psicóloga que atende crianças e adolescentes, com foco em crianças e adolescentes, atendimento também a adultos e contato exclusivamente pelo WhatsApp.

## Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Supabase
- Lucide React
- Framer Motion

## Estrutura principal

```txt
src/
  app/
    page.tsx
    layout.tsx
    globals.css
  components/
  lib/
  types/
supabase/schema.sql
.env.example
```

## Pré-requisitos

- Node.js 18.18 ou superior
- Conta no [Supabase](https://supabase.com)
- Conta na [Vercel](https://vercel.com) (deploy)

## Como rodar localmente

1. Entre na pasta do projeto:

```bash
cd psicologa-infantil-site
```

2. Instale as dependências:

```bash
npm install
```

3. Copie as variáveis de ambiente:

```bash
cp .env.example .env.local
```

No Windows (PowerShell):

```powershell
Copy-Item .env.example .env.local
```

4. Configure o `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anon
NEXT_PUBLIC_WHATSAPP_NUMBER=5511999999999
```

Use o WhatsApp no formato internacional, sem `+` ou espaços.

5. Crie as tabelas no Supabase:

- Abra o projeto no Supabase
- Vá em **SQL Editor**
- Execute o conteúdo de `supabase/schema.sql`

6. Edite os textos principais em:

```txt
src/lib/content.ts
```

7. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Supabase

### Tabela `testimonials`

Armazena depoimentos exibidos na landing page.

Políticas:

- select público apenas com `is_active = true`

Para cadastrar depoimentos, insira registros diretamente no Supabase (Table Editor ou SQL).

Exemplo:

```sql
insert into public.testimonials (author_name, rating, comment, source, review_date, is_active)
values ('Ana L.', 5, 'Atendimento acolhedor e profissional.', 'Google', '2025-12-01', true);
```

## Deploy na Vercel

1. Faça push do projeto para um repositório Git (GitHub, GitLab ou Bitbucket).

2. Acesse [vercel.com/new](https://vercel.com/new) e importe o repositório.

3. Configure as variáveis de ambiente no painel da Vercel:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_WHATSAPP_NUMBER`

4. Faça o deploy.

A Vercel detecta automaticamente um projeto Next.js.

## Scripts úteis

```bash
npm run dev      # desenvolvimento
npm run build    # build de produção
npm run start    # servidor de produção
npm run lint     # ESLint
```

## Personalização rápida

Edite em `src/lib/content.ts`:

- nome da psicóloga
- textos das seções
- FAQ
- áreas de atuação

O CRP está centralizado em `src/lib/content.ts`. O local é divulgado apenas como Hortolândia; o endereço é informado no contato direto.

## Observações

- Sem painel administrativo nesta versão
- A página pública não exibe depoimentos de exemplo nem consulta depoimentos no Supabase.
- O site não possui formulário nem API para receber dados de contato; os botões abrem o WhatsApp.
- A remoção do formulário não altera tabelas ou registros existentes no Supabase.
