"use client";

import { createContext, useContext, useMemo } from "react";
import {
  type ContentMap,
  type Lang,
  type Messages,
  DEFAULT_LANG,
  resolveHref,
  translate,
  translateDeep,
} from "./config";

type Value = { lang: Lang; messages: Messages; content: ContentMap };

const LangContext = createContext<Value>({
  lang: DEFAULT_LANG,
  messages: {},
  content: {},
});

export function LangProvider({
  lang,
  messages,
  content,
  children,
}: Value & { children: React.ReactNode }) {
  const value = useMemo(() => ({ lang, messages, content }), [lang, messages, content]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useI18n() {
  const { lang, messages, content } = useContext(LangContext);
  return {
    lang,
    t: (text: string, ...values: unknown[]) => translate(messages, text, values),
    L: <T,>(value: T): T => translateDeep(messages, value),
    href: (path: string) => resolveHref(path, lang, content),
  };
}
