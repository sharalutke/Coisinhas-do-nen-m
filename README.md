# Lista do Bebê e da Mamãe

App estático com Supabase para salvar escolhas da lista do bebê.

## Arquivos

- `index.html`: estrutura da página
- `style.css`: visual
- `app.js`: lógica e conexão Supabase
- `supabase.sql`: script para criar a tabela no Supabase

## Passo a passo

1. Abra o Supabase.
2. Vá em `SQL Editor > New query`.
3. Cole o conteúdo de `supabase.sql`.
4. Clique em `Run`.
5. Suba `index.html`, `style.css` e `app.js` no GitHub.
6. Ative o GitHub Pages no repositório.

## Importante

O app usa a publishable key do Supabase, que é própria para frontend.
Não coloque senha do banco, direct connection string ou service role key no app.
