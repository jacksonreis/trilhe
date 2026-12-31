-- Rode uma vez no SQL Editor do Supabase.

CREATE TABLE trilhas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  titulo TEXT NOT NULL,
  descricao TEXT NOT NULL,
  ordem INT NOT NULL
);

CREATE TABLE licoes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  trilha_id UUID REFERENCES trilhas(id) ON DELETE CASCADE,
  titulo TEXT NOT NULL,
  ordem INT NOT NULL,
  conteudo_json JSONB NOT NULL,
  UNIQUE (trilha_id, ordem) -- impede lição duplicada no cache
);

CREATE TABLE progresso_usuarios (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  xp_total INT DEFAULT 0 CHECK (xp_total >= 0),
  ofensiva_dias INT DEFAULT 0 CHECK (ofensiva_dias >= 0),
  vidas_atuais INT DEFAULT 5 CHECK (vidas_atuais BETWEEN 0 AND 5),
  ultima_atividade DATE,
  dia_das_vidas DATE,
  licoes_concluidas JSONB DEFAULT '[]'::jsonb,
  xp_por_dia JSONB DEFAULT '{}'::jsonb
);

-- Segurança: sem RLS, qualquer pessoa com a chave pública lê e altera tudo.
ALTER TABLE trilhas ENABLE ROW LEVEL SECURITY;
ALTER TABLE licoes ENABLE ROW LEVEL SECURITY;
ALTER TABLE progresso_usuarios ENABLE ROW LEVEL SECURITY;

CREATE POLICY "trilhas: leitura" ON trilhas FOR SELECT USING (true);
CREATE POLICY "licoes: leitura" ON licoes FOR SELECT USING (true);
-- escrita em trilhas/licoes: só o servidor (service_role ignora o RLS)

CREATE POLICY "progresso: ler o próprio" ON progresso_usuarios
  FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "progresso: criar o próprio" ON progresso_usuarios
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "progresso: alterar o próprio" ON progresso_usuarios
  FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

GRANT SELECT ON trilhas, licoes TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON progresso_usuarios TO authenticated;
GRANT ALL ON trilhas, licoes, progresso_usuarios TO service_role;

INSERT INTO trilhas (slug, titulo, descricao, ordem) VALUES
  ('logica', 'Lógica de Programação', 'Variáveis, Se/Senão e repetições', 1),
  ('python', 'Python na Prática', 'Comandos, listas e funções', 2),
  ('html5', 'HTML5 Essencial', 'Estrutura, textos, links e formulários', 3);
