# Trilhe (MVP)

## Rodar
```bash
npm install
npm run dev   # http://localhost:3000
```
Sem configurar nada: 3 trilhas, 9 lições, XP, ofensiva e vidas salvos no aparelho.

## Ligar o Supabase (contas)
1. Crie o projeto e rode `supabase/schema.sql` no SQL Editor.
   Se já rodou a versão anterior, rode só: `ALTER TABLE progresso_usuarios ADD COLUMN xp_por_dia JSONB DEFAULT '{}'::jsonb;`
2. Copie `.env.example` para `.env.local` e preencha as chaves.
3. Para testar, desligue "Confirm email" (Authentication > Providers > Email). Antes de lançar, configure um SMTP próprio e religue.
4. Para acesso com Google, habilite Google em Authentication > Providers > Google e informe as credenciais OAuth do Google. Adicione a URL da aplicação às Redirect URLs do Supabase (por exemplo, `http://localhost:3000/**` e a URL de produção).

## Ligar o Gemini (lições 4 a 6)
Preencha `GEMINI_API_KEY` (Google AI Studio). Os temas vêm de `lib/trilhas.ts`; para ter mais lições, acrescente temas.
A primeira visita gera a lição; depois ela vem do cache (Supabase, ou memória se ele não estiver ligado).
Revise o conteúdo gerado: a validação confere o formato, não se a resposta está correta.

## Publicar
GitHub + Vercel, com as mesmas variáveis de ambiente.

## Limites conhecidos
- XP e vidas são calculados no navegador e podem ser adulterados. Antes de criar ranking ou plano pago, mova o cálculo para o servidor.
- Não há tela de login fora da conclusão da lição, nem "sair" ou recuperação de senha.
