import "server-only";
import { GoogleGenAI } from "@google/genai";
import { createClient } from "@supabase/supabase-js";
import { LICOES } from "../licoes";
import { buscarTrilha } from "../trilhas";
import type { Licao, Slug } from "../tipos";
import { problemasDaLicao } from "../validar";

const MODELO = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
export const geminiAtivo = () => Boolean(process.env.GEMINI_API_KEY);

/** Cliente com service_role: só no servidor, usado para o cache de lições. */
function banco() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const chave = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return url && chave ? createClient(url, chave, { auth: { persistSession: false } }) : null;
}

const memoria = new Map<string, Promise<Licao | null>>();

/**
 * Lições 1–3 vêm do código. As demais: memória → Supabase → Gemini.
 * O tema sempre sai da lista da trilha (nunca do usuário), o que limita o gasto de cota.
 */
export function obterLicao(slug: Slug, ordem: number): Promise<Licao | null> {
  const trilha = buscarTrilha(slug);
  if (!trilha || !Number.isInteger(ordem) || ordem < 1 || ordem > trilha.temas.length) {
    return Promise.resolve(null);
  }
  const pronta = LICOES[slug][ordem - 1];
  if (pronta) return Promise.resolve(pronta);

  const chave = `${slug}:${ordem}`;
  let pedido = memoria.get(chave);
  if (!pedido) {
    pedido = buscarOuGerar(slug, ordem, trilha.titulo, trilha.temas[ordem - 1]).catch((e) => {
      console.error("Falha ao obter lição", chave, e);
      return null;
    });
    memoria.set(chave, pedido);
    // não guarda falhas: a próxima visita tenta de novo
    pedido.then((l) => !l && memoria.delete(chave));
  }
  return pedido;
}

async function buscarOuGerar(slug: Slug, ordem: number, trilha: string, tema: string) {
  const db = banco();
  let trilhaId: string | undefined;
  if (db) {
    const { data } = await db.from("trilhas").select("id").eq("slug", slug).maybeSingle();
    trilhaId = data?.id;
    if (trilhaId) {
      const cache = await db
        .from("licoes")
        .select("conteudo_json")
        .eq("trilha_id", trilhaId)
        .eq("ordem", ordem)
        .maybeSingle();
      const salvo = cache.data?.conteudo_json;
      if (salvo && problemasDaLicao(salvo).length === 0) return salvo as Licao;
    }
  }

  if (!geminiAtivo()) return null;
  const nova = await gerar(trilha, tema);
  if (db && trilhaId) {
    const { error } = await db
      .from("licoes")
      .upsert(
        { trilha_id: trilhaId, ordem, titulo: nova.titulo, conteudo_json: nova },
        { onConflict: "trilha_id,ordem" },
      );
    if (error) console.error("Lição gerada, mas não salva:", error.message);
  }
  return nova;
}

const s = { type: "string" } as const;
const objeto = (properties: Record<string, unknown>) => ({
  type: "object",
  properties,
  required: Object.keys(properties),
});
const tres = { type: "array", items: s, minItems: 3, maxItems: 3 };
const pecas = { type: "array", items: s, minItems: 3, maxItems: 6 };
const escolha = { opcoes: tres, indice_correto: { type: "integer" }, explicacao_feedback: s };

const ESQUEMA = objeto({
  titulo: s,
  explicacao: objeto({ texto: s, resumo: s }),
  atividade_quiz: objeto({ pergunta: s, ...escolha }),
  atividade_blocos: objeto({ enunciado: s, blocos_embaralhados: pecas, ordem_correta: pecas }),
  atividade_desafio: objeto({ cenario: s, ...escolha }),
});

async function gerar(trilha: string, tema: string): Promise<Licao> {
  const ia = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const prompt = `Você é um instrutor prático de tecnologia. Crie uma lição rápida de 5 minutos sobre "${tema}" (trilha "${trilha}") para iniciantes, em português do Brasil.
Regras:
- explicacao.texto com no máximo 40 palavras.
- resumo curto, objetivo e relacionado ao tema da lição, em uma ou duas frases.
- quiz e desafio com 3 opções e indice_correto de 0 a 2.
- atividade_desafio.cenario é uma situação real de trabalho.
- blocos_embaralhados: de 4 a 6 peças; ordem_correta usa apenas peças desse banco, com texto idêntico.
- Só uma resposta pode estar certa em cada atividade.`;

  let erros: string[] = [];
  for (let tentativa = 0; tentativa < 2; tentativa++) {
    const resposta = await ia.models.generateContent({
      model: MODELO,
      contents: erros.length ? `${prompt}\nCorrija: ${erros.join("; ")}.` : prompt,
      config: { responseMimeType: "application/json", responseJsonSchema: ESQUEMA },
    });
    const dado = JSON.parse(resposta.text ?? "null");
    erros = problemasDaLicao(dado);
    if (!erros.length) return dado as Licao;
  }
  throw new Error(`Gemini não respeitou o contrato: ${erros.join("; ")}`);
}
