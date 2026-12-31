"use client";
import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import lapis from "@/assets/lapis.json";
import s from "./Arena.module.css";

const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

/** Etapa 2: avança sozinha em 2,5 s ou no toque. */
export default function Lembrete({ aoTerminar }: { aoTerminar: () => void }) {
  const terminar = useRef(aoTerminar);
  useEffect(() => {
    terminar.current = aoTerminar;
  });
  useEffect(() => {
    const t = setTimeout(() => terminar.current(), 2500);
    return () => clearTimeout(t);
  }, []);

  return (
    <button className={s.lembrete} onClick={aoTerminar} autoFocus>
      <span className={s.lapis} aria-hidden>
        <Lottie animationData={lapis} loop />
      </span>
      <span>Não esqueça de ir anotando tudo.</span>
      <small>Toque para continuar</small>
    </button>
  );
}
