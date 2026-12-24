import { useEffect, useState } from "react";
import { sourceLinks } from "@/game/story";
import { LANGUAGES, T, chooseLanguage, translateLine, useLanguage } from "@/game/i18n";
import { speak, stopSpeak, toggleA11y, useA11y, type A11y } from "@/game/a11y";
import { TYPE_MAX, TYPE_MIN } from "@/game/type-size";

const PAGE_READ =
  "Info and language. Accessibility is at the top of this page. High contrast, bigger targets, a check beside color, and read each page. Then choose a language and a text size.";

export function InfoScreen({
  typeStep,
  onType,
  onBack,
}: {
  typeStep: number;
  onType: (step: number) => void;
  onBack: () => void;
}) {
  const lang = useLanguage();
  const a11y = useA11y();
  const links = sourceLinks(lang);

  useEffect(() => {
    if (!a11y.read) {
      stopSpeak();
      return;
    }
    let stop = false;
    void translateLine(PAGE_READ, lang).then((line) => {
      if (!stop) speak(line, lang);
    });
    return () => {
      stop = true;
      stopSpeak();
    };
  }, [a11y.read, lang]);

  return (
    <div className="mx-auto flex min-h-dvh max-w-3xl flex-col px-4 py-5 sm:px-6 sm:py-8">
      <button
        type="button"
        onClick={onBack}
        className="self-start text-sm text-parchment/80 underline-offset-2 hover:text-parchment hover:underline"
      >
        <T>Back</T>
      </button>
      <h1 className="mt-3 font-display text-4xl text-parchment">
        <T>Info/Language</T>
      </h1>

      <div className="mt-5 flex flex-col gap-5 rounded-2xl bg-parchment p-5 text-ink sm:p-6">
        <h2 className="font-display text-2xl">
          <T>Accessibility</T>
        </h2>
        <A11yRow label="High contrast" on={a11y.contrast} setting="contrast" />
        <A11yRow label="Bigger targets" on={a11y.targets} setting="targets" />
        <A11yRow
          label="Don’t use color alone"
          note="Add a check"
          on={a11y.checks}
          setting="checks"
        />
        <A11yRow
          label="Read each page"
          note="Speaks the page you are on"
          on={a11y.read}
          setting="read"
        />
        {a11y.read ? (
          <button
            type="button"
            className="inline-flex min-h-11 items-center justify-center self-start rounded-xl border border-copper px-4 py-2 text-base font-semibold text-copper"
            onClick={() => {
              void translateLine(PAGE_READ, lang).then((line) => speak(line, lang));
            }}
          >
            <T>Read this page</T>
          </button>
        ) : null}

        <label className="flex flex-col gap-2">
          <span className="text-sm font-semibold tracking-wide text-copper uppercase">
            <T>Language</T>
          </span>
          <select
            className="lang-select"
            value={lang}
            aria-label="Language"
            onChange={(event) => chooseLanguage(event.target.value)}
          >
            {LANGUAGES.map(([code, name]) => (
              <option key={code} value={code}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <p className="text-sm leading-relaxed text-ink-soft">
          <T>
            Spanish and French follow the New World Translation on jw.org. Other
            languages are sent to Google to translate.
          </T>
        </p>

        <h2 className="font-display text-2xl">
          <T>Text size</T>
        </h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="type-btn"
            aria-label="Smaller text"
            disabled={typeStep <= TYPE_MIN}
            onClick={() => onType(typeStep - 1)}
          >
            -A
          </button>
          <button
            type="button"
            className="type-btn"
            aria-label="Larger text"
            disabled={typeStep >= TYPE_MAX}
            onClick={() => onType(typeStep + 1)}
          >
            +A
          </button>
        </div>
        <p className="font-display text-3xl text-balance">
          <T>David & Goliath</T>
        </p>

        <HomeScreen />

        <h2 className="font-display text-2xl">
          <T>How to play</T>
        </h2>
        <p className="leading-relaxed">
          <T>
            You are David. At each moment, choose what the account says he did.
            Match every step and he prevails in the Valley of Elah. Miss any, and
            those steps are marked at the end.
          </T>
        </p>

        <h2 className="font-display text-2xl">
          <T>For more information</T>
        </h2>
        <p className="flex flex-col gap-2">
          <a className="font-semibold text-copper underline underline-offset-2" href={links.scripture} target="_blank" rel="noreferrer">
            <T>1 Samuel 17</T>
          </a>
          <a className="font-semibold text-copper underline underline-offset-2" href={links.story} target="_blank" rel="noreferrer">
            <T>Bible story</T>
          </a>
          <a className="font-semibold text-copper underline underline-offset-2" href={links.article} target="_blank" rel="noreferrer">
            <T>The battle belongs to God</T>
          </a>
        </p>
        <p className="text-sm text-ink-soft">
          <T>— not an official publication of Jehovah’s Witnesses.</T>
        </p>
      </div>
    </div>
  );
}

type InstallPrompt = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

function HomeScreen() {
  const [promptEv, setPromptEv] = useState<InstallPrompt | null>(null);
  const [hidden, setHidden] = useState(false);
  const [note, setNote] = useState<string | null>(null);

  useEffect(() => {
    const nav = navigator as Navigator & { standalone?: boolean };
    if (window.matchMedia("(display-mode: standalone)").matches || nav.standalone) {
      setHidden(true);
      return;
    }
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setPromptEv(event as InstallPrompt);
    };
    const onInstalled = () => setHidden(true);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (hidden) return null;

  async function install() {
    if (promptEv) {
      await promptEv.prompt();
      const choice = await promptEv.userChoice;
      setPromptEv(null);
      if (choice.outcome === "accepted") setHidden(true);
      return;
    }
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    setNote(
      ios
        ? "On iPhone, tap Share, then Add to Home Screen."
        : "Open the browser menu and choose Install or Add to Home Screen.",
    );
  }

  return (
    <div>
      <h2 className="font-display text-2xl">
        <T>Add to home screen</T>
      </h2>
      <button
        type="button"
        className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-copper px-4 py-3 text-base font-semibold text-ink"
        onClick={() => void install()}
      >
        <T>Add to home screen</T>
      </button>
      {note ? (
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          <T>{note}</T>
        </p>
      ) : null}
    </div>
  );
}

function A11yRow({
  label,
  note,
  on,
  setting,
}: {
  label: string;
  note?: string;
  on: boolean;
  setting: keyof A11y;
}) {
  return (
    <button
      type="button"
      className="a11y-row"
      role="switch"
      aria-checked={on}
      onClick={() => toggleA11y(setting)}
    >
      <span className="min-w-0 text-left">
        <span className="block font-medium">
          <T>{label}</T>
        </span>
        {note ? (
          <span className="block text-sm text-ink-soft">
            <T>{note}</T>
          </span>
        ) : null}
      </span>
      <span className={on ? "a11y-pill on" : "a11y-pill"}>
        <T>{on ? "On" : "Off"}</T>
      </span>
    </button>
  );
}