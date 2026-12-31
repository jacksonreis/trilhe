"use client";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { juntar, lerProgresso, salvar, VAZIO, VIDAS_MAX } from "./progresso";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const chave = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase: SupabaseClient | null = url && chave ? createClient(url, chave) : null;

/** Une o progresso do aparelho com o da conta e grava nos dois. Sem sessão, não faz nada. */
export async function sincronizar() {
  if (!supabase) return false;
  const { data } = await supabase.auth.getSession();
  const user_id = data.session?.user.id;
  if (!user_id) return false;

  const remoto = await supabase
    .from("progresso_usuarios")
    .select("*")
    .eq("user_id", user_id)
    .maybeSingle();
  if (remoto.error) throw remoto.error;

  let p = lerProgresso();
  if (remoto.data) {
    p = juntar(p, { ...VAZIO, ...remoto.data });
    // vidas perdidas hoje em outro aparelho também contam
    const r = remoto.data;
    if (r.dia_das_vidas && r.dia_das_vidas === p.dia_das_vidas) {
      p.vidas_atuais = Math.min(p.vidas_atuais, r.vidas_atuais ?? VIDAS_MAX);
    }
    salvar(p);
  }
  const { error } = await supabase.from("progresso_usuarios").upsert({ user_id, ...p });
  if (error) throw error;
  return true;
}
