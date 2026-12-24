import { useEffect, useRef, useState, type RefObject } from "react";
import { Check, RotateCcw } from "lucide-react";
import {
  ACCOUNT_ENDING,
  ARTICLE_URL,
  SCENES,
  SCRIPTURE_URL,
  STORY_URL,
  countMatched,
  grade,
  loadRecord,
  saveRecord,
  type SavedRecord,
} from "@/game/story";

type Phase = "title" | "play" | "end";

export function Game() {
  const [phase, setPhase] = useState<Phase>("title");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [pressed, setPressed] = useState<string | null>(null);
  const [record, setRecord] = useState<SavedRecord | null>(null);
  const [armReset, setArmReset] = useState(false);
  const answersRef = useRef(answers);
  const headingRef = useRef<HTMLHeadingElement>(null);
  answersRef.current = answers;

  useEffect(() => {
    setRecord(loadRecord());
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (phase === "play") headingRef.current?.focus();
  }, [phase, index]);

  useEffect(() => {
    if (phase !== "play" || !pressed) return;
    const scene = SCENES[index];
    const choiceId = pressed;
    const timer = window.setTimeout(() => {
      const next = { ...answersRef.current, [scene.id]: choiceId };
      setAnswers(next);
      setPressed(null);
      setArmReset(false);
      if (index >= SCENES.length - 1) {
        setRecord(saveRecord(countMatched(next)));
        setPhase("end");
      } else {
        setIndex((current) => current + 1);
      }
    }, 160);
    return () => window.clearTimeout(timer);
  }, [pressed, phase, index]);

  useEffect(() => {
    if (phase !== "play") return;
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const scene = SCENES[index];
      const number = Number(event.key);
      if (number >= 1 && number <= scene.choices.length) {
        event.preventDefault();
        setPressed((current) => current ?? scene.choices[number - 1].id);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, index]);

  function begin() {
    setAnswers({});
    setIndex(0);
    setPressed(null);
    setArmReset(false);
    setPhase("play");
  }

  function backToTitle() {
    setAnswers({});
    setIndex(0);
    setPressed(null);
    setArmReset(false);
    setPhase("title");
  }

  return (
    <main className="min-h-dvh bg-night text-parchment">
      {phase === "title" ? (
        <TitleScreen record={record} onBegin={begin} />
      ) : null}
      {phase === "play" ? (
        <PlayScreen
          index={index}
          pressed={pressed}
          armReset={armReset}
          headingRef={headingRef}
          onChoose={(id) => setPressed((current) => current ?? id)}
          onArmReset={() => setArmReset(true)}
          onConfirmReset={backToTitle}
        />
      ) : null}
      {phase === "end" ? (
        <EndScreen answers={answers} record={record} onAgain={begin} onTitle={backToTitle} />
      ) : null}
    </main>
  );
}

function TitleScreen({
  record,
  onBegin,
}: {
  record: SavedRecord | null;
  onBegin: () => void;
}) {
  return (
    <div className="mx-auto flex min-h-dvh max-w-3xl flex-col px-4 py-5 sm:px-6 sm:py-8">
      <p className="text-sm text-parchment/80">1 Samuel 17</p>
      <div className="mt-3 overflow-hidden rounded-2xl bg-night-2">
        <img
          src="/scenes/hills.jpg"
          alt="A young shepherd with his flock on the hills near Bethlehem"
          className="aspect-video w-full object-cover"
        />
      </div>
      <div className="scene-enter mt-5 flex flex-1 flex-col">
        <h1 className="font-display text-4xl text-balance text-parchment sm:text-6xl">
          David & Goliath
        </h1>
        <p className="mt-3 max-w-xl text-pretty text-lg text-parchment/90">
          Walk the account from the lion and the bear to the valley floor.
        </p>
        <div className="mt-6 rounded-2xl bg-parchment p-5 text-ink sm:p-6">
          <p className="text-pretty leading-relaxed">
            You are David. At each moment, choose what he did. Match every step,
            and he prevails in the Valley of Elah. Miss any, and those steps are
            marked at the end. A different path does not get his victory.
          </p>
          <ol className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
            <li className="rounded-xl bg-parchment-deep px-3 py-2">
              <span className="font-semibold text-copper">1 · The flock. </span>
              The lion, then the bear.
            </li>
            <li className="rounded-xl bg-parchment-deep px-3 py-2">
              <span className="font-semibold text-copper">2 · The camp. </span>
              Forty days, Eliab, and Saul.
            </li>
            <li className="rounded-xl bg-parchment-deep px-3 py-2">
              <span className="font-semibold text-copper">3 · Getting ready. </span>
              The armor, and the stones.
            </li>
            <li className="rounded-xl bg-parchment-deep px-3 py-2">
              <span className="font-semibold text-copper">4 · The valley. </span>
              The name, the sling, the sword.
            </li>
          </ol>
          {record ? (
            <p className="mt-4 text-sm text-ink-soft">
              {record.cleared
                ? "On this device, you have already walked the account."
                : `Closest walk on this device: ${record.best} of ${SCENES.length}.`}
            </p>
          ) : null}
          <button
            type="button"
            onClick={onBegin}
            className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-copper px-5 py-3 text-base font-semibold text-parchment transition hover:bg-copper-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper sm:w-auto"
          >
            Begin the account
          </button>
        </div>
        <Sources tone="dark" />
      </div>
    </div>
  );
}

function PlayScreen({
  index,
  pressed,
  armReset,
  headingRef,
  onChoose,
  onArmReset,
  onConfirmReset,
}: {
  index: number;
  pressed: string | null;
  armReset: boolean;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onChoose: (id: string) => void;
  onArmReset: () => void;
  onConfirmReset: () => void;
}) {
  const scene = SCENES[index];
  const progress = ((index + 1) / SCENES.length) * 100;

  return (
    <div className="mx-auto max-w-5xl px-4 py-5 pb-24 sm:px-6 sm:py-8">
      <header className="mb-4 flex items-center justify-between gap-3">
        <p className="font-display text-lg text-parchment">David & Goliath</p>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={armReset ? onConfirmReset : onArmReset}
            className="text-sm text-parchment/75 underline-offset-2 hover:text-parchment hover:underline"
          >
            {armReset ? "Leave this walk?" : "Start over"}
          </button>
          <p className="tabular-nums text-sm text-parchment/80">
            {index + 1} / {SCENES.length}
          </p>
        </div>
      </header>
      <div
        className="mb-5 h-1 overflow-hidden rounded-full bg-night-2"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={SCENES.length}
        aria-valuenow={index + 1}
        aria-label="Progress through the account"
      >
        <div className="h-full bg-copper" style={{ width: `${progress}%` }} />
      </div>
      <div key={scene.id} className="scene-enter grid items-start gap-5 md:grid-cols-2">
        <Plate src={scene.image} alt={scene.alt} />
        <section className="rounded-2xl bg-parchment p-5 text-ink sm:p-7">
          <p className="text-sm font-semibold text-copper">{scene.part}</p>
          <h2
            ref={headingRef}
            tabIndex={-1}
            className="mt-1 font-display text-3xl text-balance text-ink outline-none sm:text-4xl"
          >
            {scene.chapter}
          </h2>
          <p className="mt-1 text-sm text-ink-soft">{scene.place}</p>
          <p className="mt-4 text-pretty text-lg leading-relaxed">{scene.text}</p>
          <p className="mt-4 text-sm font-semibold text-ink-soft">
            What does the account say he did?
          </p>
          <div className="mt-3 grid gap-3">
            {scene.choices.map((choice, choiceIndex) => {
              const selected = pressed === choice.id;
              return (
                <button
                  key={choice.id}
                  type="button"
                  disabled={pressed !== null}
                  onClick={() => onChoose(choice.id)}
                  className={`flex min-h-11 w-full items-start gap-3 rounded-xl border-2 px-3 py-3 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper disabled:cursor-default ${
                    selected
                      ? "border-copper bg-parchment text-ink"
                      : "border-transparent bg-parchment-deep text-ink hover:border-copper"
                  } ${pressed && !selected ? "opacity-60" : ""}`}
                >
                  <span
                    className={`mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full text-sm font-semibold tabular-nums ${
                      selected ? "bg-copper text-parchment" : "bg-parchment text-copper"
                    }`}
                  >
                    {choiceIndex + 1}
                  </span>
                  <span className="text-pretty leading-snug">{choice.label}</span>
                </button>
              );
            })}
          </div>
          <p className="mt-4 hidden text-sm text-ink-soft md:block">Keys 1–4 choose.</p>
        </section>
      </div>
    </div>
  );
}

function EndScreen({
  answers,
  record,
  onAgain,
  onTitle,
}: {
  answers: Record<string, string>;
  record: SavedRecord | null;
  onAgain: () => void;
  onTitle: () => void;
}) {
  const rows = grade(answers);
  const missed = rows.filter((row) => !row.correct);
  const matched = rows.filter((row) => row.correct);
  const perfect = missed.length === 0;
  const hero = perfect ? "/scenes/fallen.jpg" : (missed[0]?.scene.image ?? "/scenes/down.jpg");
  const heroAlt = perfect
    ? "The champion lies facedown in the valley at sunset, and the shepherd stands over him"
    : (missed[0]?.scene.alt ?? "The Valley of Elah");

  return (
    <div className="mx-auto max-w-3xl px-4 py-5 pb-24 sm:px-6 sm:py-8">
      <p className="text-sm text-parchment/80">
        {matched.length} of {SCENES.length} matched the account
      </p>
      <div className="scene-enter mt-3 overflow-hidden rounded-2xl bg-night-2">
        <img src={hero} alt={heroAlt} className="aspect-video w-full object-cover" />
      </div>
      {perfect ? (
        <section className="mt-5 rounded-2xl bg-parchment p-5 text-ink sm:p-7">
          <p className="text-sm font-semibold text-olive">The account holds</p>
          <h1 className="mt-1 font-display text-4xl text-balance text-ink">
            The battle belonged to Jehovah
          </h1>
          <p className="mt-4 text-pretty text-lg leading-relaxed">
            The stone sinks into his forehead. The giant falls facedown. There is
            no sword in your hand, so you take his, and the champion of Gath is
            dead. The Philistines flee. Israel and Judah shout and pursue them
            from the valley to the gates of Ekron.
          </p>
          <p className="mt-3 text-pretty leading-relaxed">
            You did not prevail by Saul’s armor, or in your own name. Jehovah,
            who rescued you from the lion and the bear, is the one who rescued
            you from Goliath.
          </p>
          <blockquote className="mt-6 border-l-4 border-copper pl-4">
            <p className="font-display text-2xl text-balance leading-snug">
              “It is not with the sword or the spear that Jehovah saves, for the
              battle belongs to Jehovah.”
            </p>
            <footer className="mt-2 text-sm text-ink-soft">
              1 Samuel 17:47, New World Translation
            </footer>
          </blockquote>
          <p className="mt-4 text-pretty text-sm leading-relaxed text-ink-soft">{ACCOUNT_ENDING}</p>
          <PathList rows={rows} />
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onAgain}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-copper px-5 py-3 font-semibold text-parchment hover:bg-copper-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper"
            >
              <RotateCcw className="size-4" aria-hidden />
              Walk it again
            </button>
            <button
              type="button"
              onClick={onTitle}
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-parchment-deep px-5 py-3 font-semibold text-ink hover:bg-parchment focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper"
            >
              Back to the start
            </button>
          </div>
        </section>
      ) : (
        <section className="mt-5">
          <div className="rounded-2xl bg-parchment p-5 text-ink sm:p-7">
            <p className="text-sm font-semibold text-clay">
              {missed.length === 1 ? "1 step left the account" : `${missed.length} steps left the account`}
            </p>
            <h1 className="mt-1 font-display text-4xl text-balance text-ink">
              The account reads differently
            </h1>
            <p className="mt-4 text-pretty leading-relaxed">
              David prevails in the Valley of Elah only along the steps the Bible
              records. The steps below left that path. They are marked with what
              1 Samuel 17 actually says.
            </p>
            {record ? (
              <p className="mt-3 text-sm text-ink-soft">
                {record.cleared
                  ? "You have walked it cleanly before on this device."
                  : `Closest walk on this device: ${record.best} of ${SCENES.length}.`}
              </p>
            ) : null}
          </div>
          <div className="mt-4 grid gap-3">
            {missed.map((row) => (
              <article
                key={row.scene.id}
                className="flex overflow-hidden rounded-xl bg-clay-soft text-ink ring-1 ring-clay"
              >
                <div className="w-1.5 shrink-0 bg-clay" aria-hidden />
                <div className="p-4 sm:p-5">
                  <p className="text-sm font-semibold text-clay">
                    Left the account · {row.scene.reference}
                  </p>
                  <h2 className="mt-1 font-display text-2xl text-ink">{row.scene.chapter}</h2>
                  <p className="mt-3 text-sm font-semibold text-ink-soft">You chose</p>
                  <p className="text-pretty">{row.choice?.label ?? "No choice was recorded."}</p>
                  <p className="mt-3 text-sm font-semibold text-ink-soft">The account says</p>
                  <p className="text-pretty">{row.scene.account}</p>
                  {row.scene.note ? (
                    <p className="mt-3 text-pretty text-sm leading-relaxed text-ink-soft">
                      {row.scene.note}
                    </p>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
          {matched.length > 0 ? (
            <details className="mt-4 rounded-2xl bg-parchment p-5 text-ink sm:p-6">
              <summary className="font-semibold text-olive">
                {matched.length === 1
                  ? "1 step that matched"
                  : `${matched.length} steps that matched`}
              </summary>
              <ul className="mt-3">
                {matched.map((row) => (
                  <li
                    key={row.scene.id}
                    className="flex gap-3 border-t border-parchment-deep py-3 first:border-t-0"
                  >
                    <Check className="mt-1 size-4 shrink-0 text-olive" aria-hidden />
                    <div>
                      <p className="font-semibold">{row.scene.chapter}</p>
                      <p className="text-sm text-ink-soft">{row.scene.reference}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </details>
          ) : null}
          <section className="mt-4 rounded-2xl bg-parchment p-5 text-ink sm:p-7">
            <h2 className="font-display text-2xl text-ink">What the account records</h2>
            <p className="mt-3 text-pretty leading-relaxed">{ACCOUNT_ENDING}</p>
            <img
              src="/scenes/fallen.jpg"
              alt="At sunset the shepherd stands beside the fallen champion, sword in hand"
              className="mt-4 aspect-video w-full rounded-xl object-cover"
            />
            <blockquote className="mt-5 border-l-4 border-copper pl-4">
              <p className="font-display text-xl text-balance leading-snug">
                “It is not with the sword or the spear that Jehovah saves, for the
                battle belongs to Jehovah.”
              </p>
              <footer className="mt-2 text-sm text-ink-soft">1 Samuel 17:47</footer>
            </blockquote>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={onAgain}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-copper px-5 py-3 font-semibold text-parchment hover:bg-copper-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper"
              >
                <RotateCcw className="size-4" aria-hidden />
                Try the account again
              </button>
              <button
                type="button"
                onClick={onTitle}
                className="inline-flex min-h-11 items-center justify-center rounded-xl bg-parchment-deep px-5 py-3 font-semibold text-ink"
              >
                Back to the start
              </button>
            </div>
          </section>
        </section>
      )}
      <Sources tone="dark" />
    </div>
  );
}

function PathList({
  rows,
}: {
  rows: ReturnType<typeof grade>;
}) {
  return (
    <details className="mt-6">
      <summary className="text-sm font-semibold text-copper">The path you walked</summary>
      <ol className="mt-3 grid gap-2">
        {rows.map((row) => (
          <li key={row.scene.id} className="flex gap-3 rounded-xl bg-olive-soft px-3 py-2">
            <Check className="mt-0.5 size-4 shrink-0 text-olive" aria-hidden />
            <div>
              <p className="text-sm font-semibold text-olive">
                {row.scene.chapter}
                <span className="font-normal text-ink-soft"> · {row.scene.reference}</span>
              </p>
              <p className="text-sm text-ink">{row.choice?.label}</p>
            </div>
          </li>
        ))}
      </ol>
    </details>
  );
}

function Plate({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="overflow-hidden rounded-2xl bg-night-2 md:sticky md:top-6">
      {failed ? (
        <div className="flex aspect-video items-center justify-center px-6 text-center text-parchment/80">
          {alt}
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          className="aspect-video w-full object-cover"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

function Sources({ tone }: { tone: "dark" | "light" }) {
  const link =
    tone === "dark"
      ? "underline decoration-parchment/40 underline-offset-2 hover:decoration-parchment"
      : "text-copper underline decoration-copper/40 underline-offset-2 hover:decoration-copper";
  return (
    <p className={`mt-6 text-sm leading-relaxed ${tone === "dark" ? "text-parchment/75" : "text-ink-soft"}`}>
      Checked against the New World Translation on jw.org.{" "}
      <a className={link} href={SCRIPTURE_URL} target="_blank" rel="noreferrer">
        1 Samuel 17
      </a>
      {" · "}
      <a className={link} href={STORY_URL} target="_blank" rel="noreferrer">
        Bible story
      </a>
      {" · "}
      <a className={link} href={ARTICLE_URL} target="_blank" rel="noreferrer">
        The battle belongs to God
      </a>
    </p>
  );
}
