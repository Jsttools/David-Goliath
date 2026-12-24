import { useEffect, useState, type ReactNode } from "react";
import { ES } from "@/game/es";
import { FR } from "@/game/fr";

export const LANGUAGES: ReadonlyArray<readonly [string, string]> = [
  ["en", "English"],
  ["es", "Español"],
  ["fr", "Français"],
  ["pt", "Português"],
  ["de", "Deutsch"],
  ["it", "Italiano"],
  ["nl", "Nederlands"],
  ["pl", "Polski"],
  ["ru", "Русский"],
  ["uk", "Українська"],
  ["ar", "العربية"],
  ["hi", "हिन्दी"],
  ["zh-CN", "中文"],
  ["ja", "日本語"],
  ["ko", "한국어"],
  ["sw", "Kiswahili"],
  ["id", "Bahasa Indonesia"],
];

const KEY = "david-goliath-lang";
const listeners = new Set<() => void>();

export function currentLanguage() {
  if (typeof localStorage === "undefined") return "en";
  return localStorage.getItem(KEY) || "en";
}

function emit() {
  for (const listener of listeners) listener();
}

export function chooseLanguage(code: string) {
  try {
    localStorage.setItem(KEY, code);
  } catch {
    /* private mode */
  }
  if (typeof document !== "undefined") {
    document.documentElement.lang = code;
    document.documentElement.dir = code === "ar" ? "rtl" : "ltr";
  }
  emit();
}

export function useLanguage() {
  const [lang, setLang] = useState(currentLanguage);
  useEffect(() => {
    const pull = () => setLang(currentLanguage());
    listeners.add(pull);
    if (typeof document !== "undefined") {
      const code = currentLanguage();
      document.documentElement.lang = code;
      document.documentElement.dir = code === "ar" ? "rtl" : "ltr";
    }
    return () => {
      listeners.delete(pull);
    };
  }, []);
  return lang;
}

const memory = new Map<string, string>();
const inflight = new Map<string, Promise<string>>();

function fold(text: string) {
  return text.replace(/[\u2018\u2019\u201B]/g, "'").replace(/\s+/g, " ").trim();
}

const curated = new Map<string, Map<string, string>>();

function curatedMap(lang: string) {
  const known = curated.get(lang);
  if (known) return known;
  const source = lang === "es" ? ES : lang === "fr" ? FR : null;
  const next = new Map<string, string>();
  if (source) {
    for (const [key, value] of Object.entries(source)) next.set(fold(key), value);
  }
  curated.set(lang, next);
  return next;
}

/** Spanish and French use the NWT wording. Other languages go to Google Translate. */
export async function translateLine(text: string, lang = currentLanguage()) {
  if (!text || lang === "en") return text;
  if (lang === "es" || lang === "fr") {
    const hit = curatedMap(lang).get(fold(text));
    if (hit) return hit;
  }
  const key = `${lang}\n${text}`;
  const known = memory.get(key);
  if (known) return known;
  const pending = inflight.get(key);
  if (pending) return pending;
  const job = (async () => {
    try {
      const stored = sessionStorage.getItem(`dg:${key}`);
      if (stored) {
        memory.set(key, stored);
        return stored;
      }
    } catch {
      /* private mode */
    }
    try {
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(lang)}&dt=t&q=${encodeURIComponent(text)}`;
      const response = await fetch(url);
      if (!response.ok) return text;
      const data = (await response.json()) as [[string, string][]];
      const line = (data[0] ?? []).map((part) => part[0] ?? "").join("");
      if (!line) return text;
      memory.set(key, line);
      try {
        sessionStorage.setItem(`dg:${key}`, line);
      } catch {
        /* ignore quota */
      }
      return line;
    } catch {
      return text;
    } finally {
      inflight.delete(key);
    }
  })();
  inflight.set(key, job);
  return job;
}

export function usePhrase(text: string) {
  const lang = useLanguage();
  const [shown, setShown] = useState(text);
  useEffect(() => {
    let stop = false;
    if (lang === "en") {
      setShown(text);
      return;
    }
    void translateLine(text, lang).then((line) => {
      if (!stop) setShown(line);
    });
    return () => {
      stop = true;
    };
  }, [text, lang]);
  return shown;
}

export function T({ text, children }: { text?: string; children?: ReactNode }) {
  const source = text ?? (typeof children === "string" ? children : "");
  const shown = usePhrase(source);
  return <>{shown}</>;
}
