import { useEffect, useRef, useState, type RefObject } from "react";
import { Check, RotateCcw } from "lucide-react";
import {
  ACCOUNT_ENDING,
  SCENES,
  countMatched,
  grade,
  loadRecord,
  orderedChoices,
  saveRecord,
  shuffleChoiceIds,
  sourceLinks,
  verseUrl,
  type SavedRecord,
} from "@/game/story";
import { T, translateLine, useLanguage, usePhrase } from "@/game/i18n";
import { speak, stopSpeak, useA11y } from "@/game/a11y";
import { InfoScreen } from "@/game/Info";
import { applyTypeStep, readTypeStep } from "@/game/type-size";
import { sceneSrc } from "@/game/asset";

type Phase = "title" | "info" | "play" | "end";

export function Game() {
  const [phase, setPhase] = useState<Phase>("title");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [pressed, setPressed] = useState<string | null>(null);
  const [miss, setMiss] = useState<{ sceneId: string; choiceId: string } | null>(null);
  const [firstAnswers, setFirstAnswers] = useState<Record<string, string>>({});
  const [record, setRecord] = useState<SavedRecord | null>(null);
  const [armReset, setArmReset] = useState(false);
  const [typeStep, setTypeStep] = useState(0);
  const [orders, setOrders] = useState<Record<string, string[]>>({});
  const answersRef = useRef(answers);
  const firstRef = useRef(firstAnswers);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const returnPhase = useRef<Phase>("title");
  answersRef.current = answers;
  firstRef.current = firstAnswers;

  useEffect(() => {
    setRecord(loadRecord());
    const step = readTypeStep();
    setTypeStep(step);
    applyTypeStep(step);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (phase === "play") headingRef.current?.focus();
  }, [phase, index]);

  useEffect(() => {
    if (phase !== "play" || !pressed || miss) return;
    const scene = SCENES[index];
    const choiceId = pressed;
    const wrong = choiceId !== scene.correctId;
    const timer = window.setTimeout(() => {
      const next = { ...answersRef.current, [scene.id]: choiceId };
      setAnswers(next);
      if (!firstRef.current[scene.id]) {
        setFirstAnswers((prev) => ({ ...prev, [scene.id]: choiceId }));
      }
      if (wrong) {
        setMiss({ sceneId: scene.id, choiceId });
        return;
      }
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
  }, [pressed, phase, index, miss]);

  function modifyAnswer() {
    if (!miss) return;
    const next = { ...answersRef.current };
    delete next[miss.sceneId];
    setAnswers(next);
    setMiss(null);
    setPressed(null);
    setArmReset(false);
  }

  function dismissMiss() {
    setMiss(null);
    setPressed(null);
    setArmReset(false);
    if (index >= SCENES.length - 1) {
      setRecord(saveRecord(countMatched(answersRef.current)));
      setPhase("end");
    } else {
      setIndex((current) => current + 1);
    }
  }

  function begin() {
    const next: Record<string, string[]> = {};
    for (const scene of SCENES) {
      next[scene.id] = shuffleChoiceIds(scene.choices.map((choice) => choice.id));
    }
    setOrders(next);
    setAnswers({});
    setIndex(0);
    setPressed(null);
    setMiss(null);
    setFirstAnswers({});
    setArmReset(false);
    setPhase("play");
  }

  function backToTitle() {
    setAnswers({});
    setIndex(0);
    setPressed(null);
    setMiss(null);
    setFirstAnswers({});
    setArmReset(false);
    stopSpeak();
    setPhase("title");
  }

  function openInfo() {
    returnPhase.current = phase === "play" || phase === "end" ? phase : "title";
    stopSpeak();
    setPhase("info");
  }

  function closeInfo() {
    setPhase(returnPhase.current === "info" ? "title" : returnPhase.current);
  }

  function changeType(next: number) {
    const step = Math.min(4, Math.max(-2, next));
    setTypeStep(step);
    applyTypeStep(step);
  }

  return (
    <main className="min-h-dvh bg-night text-parchment">
      {phase === "title" ? (
        <TitleScreen record={record} onBegin={begin} onInfo={openInfo} />
      ) : null}
      {phase === "info" ? (
        <InfoScreen typeStep={typeStep} onType={changeType} onBack={closeInfo} />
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
          onInfo={openInfo}
          order={orders[SCENES[index].id]}
          miss={miss}
          onContinue={dismissMiss}
          onModify={modifyAnswer}
        />
      ) : null}
      {phase === "end" ? (
        <EndScreen answers={answers} firstAnswers={firstAnswers} record={record} onAgain={begin} onTitle={backToTitle} onInfo={openInfo} />
      ) : null}
    </main>
  );
}

function TitleScreen({
  record,
  onBegin,
  onInfo,
}: {
  record: SavedRecord | null;
  onBegin: () => void;
  onInfo: () => void;
}) {
  const a11y = useA11y();
  const lang = useLanguage();

  useEffect(() => {
    if (!a11y.read) return;
    let stop = false;
    const pieces = [
      "David & Goliath",
      "A shepherd takes food to his brothers. For forty days a Philistine champion has challenged Israel’s army. David, who has guarded his father’s flock, steps forward.",
    ];
    void Promise.all(pieces.map((piece) => translateLine(piece, lang))).then((lines) => {
      if (!stop) speak(lines.join(". "), lang);
    });
    return () => {
      stop = true;
      stopSpeak();
    };
  }, [a11y.read, lang]);

  return (
    <div className="mx-auto flex min-h-dvh max-w-3xl flex-col px-4 py-5 sm:px-6 sm:py-8">
      <div className="flex items-center justify-end">
        <button
          type="button"
          onClick={onInfo}
          className="inline-flex min-h-11 items-center justify-center rounded-xl border border-parchment/40 px-4 py-2 text-sm font-semibold text-parchment hover:bg-night-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-parchment"
        >
          <T>Info/Language</T>
        </button>
      </div>
      <p className="mt-3 text-sm text-parchment/80">1 Samuel 17</p>
      <div className="mt-3 overflow-hidden rounded-2xl bg-night-2">
        <img
          src={sceneSrc("/scenes/hills.jpg")}
          alt="A young shepherd with his flock on the hills near Bethlehem"
          className="aspect-video w-full object-cover"
        />
      </div>
      <div className="scene-enter mt-5 flex flex-1 flex-col">
        <h1 className="font-display text-4xl text-balance text-parchment sm:text-6xl">
          David & Goliath
        </h1>
        <p className="mt-3 max-w-xl text-pretty text-lg leading-relaxed text-parchment/90">
          <T>
            A shepherd takes food to his brothers. For forty days a Philistine
            champion has challenged Israel’s army. David, who has guarded his
            father’s flock, steps forward.
          </T>
        </p>
        <div className="mt-6">
          <button
            type="button"
            onClick={onBegin}
            className="inline-flex min-h-11 items-center justify-center rounded-xl bg-copper px-5 py-3 text-base font-semibold text-parchment transition hover:bg-copper-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper"
          >
            <T>Begin the account</T>
          </button>
        </div>
        {record ? (
          <p className="mt-4 text-sm text-parchment/75">
            <T
              text={
                record.cleared
                  ? "On this device, you have already walked the account."
                  : `Closest walk on this device: ${record.best} of ${SCENES.length}.`
              }
            />
          </p>
        ) : null}
        <Sources />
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
  onInfo,
  order,
  miss,
  onContinue,
  onModify,
}: {
  index: number;
  pressed: string | null;
  armReset: boolean;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onChoose: (id: string) => void;
  onArmReset: () => void;
  onConfirmReset: () => void;
  onInfo: () => void;
  order: string[] | undefined;
  miss: { sceneId: string; choiceId: string } | null;
  onContinue: () => void;
  onModify: () => void;
}) {
  const scene = SCENES[index];
  const choices = orderedChoices(scene, order);
  const progress = ((index + 1) / SCENES.length) * 100;
  const a11y = useA11y();
  const lang = useLanguage();
  const choiceKey = choices.map((choice) => choice.id).join(",");

  useEffect(() => {
    if (!a11y.read) {
      stopSpeak();
      return;
    }
    let stop = false;
    const pieces = [
      scene.chapter,
      scene.text,
      ...choices.map((choice, choiceIndex) => `${choiceIndex + 1}. ${choice.label}`),
    ];
    void Promise.all(pieces.map((piece) => translateLine(piece, lang))).then((lines) => {
      if (!stop) speak(lines.join(". "), lang);
    });
    return () => {
      stop = true;
      stopSpeak();
    };
  }, [a11y.read, scene.id, scene.chapter, scene.text, lang, choiceKey]);

  useEffect(() => {
    if (miss) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const number = Number(event.key);
      if (number >= 1 && number <= choices.length) {
        event.preventDefault();
        onChoose(choices[number - 1].id);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [choices, onChoose, miss]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-5 pb-24 sm:px-6 sm:py-8">
      <header className="mb-4 flex items-center justify-between gap-3">
        <p className="font-display text-lg text-parchment">David & Goliath</p>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onInfo}
            className="text-sm text-parchment/75 underline-offset-2 hover:text-parchment hover:underline"
          >
            <T>Info/Language</T>
          </button>
          <button
            type="button"
            onClick={armReset ? onConfirmReset : onArmReset}
            className="text-sm text-parchment/75 underline-offset-2 hover:text-parchment hover:underline"
          >
            <T text={armReset ? "Leave this walk?" : "Start over"} />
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
          <p className="text-sm font-semibold text-copper">
            <T text={scene.part} />
          </p>
          <h2
            ref={headingRef}
            tabIndex={-1}
            className="mt-1 font-display text-3xl text-balance text-ink outline-none sm:text-4xl"
          >
            <T text={scene.chapter} />
          </h2>
          <p className="mt-1 text-sm text-ink-soft">
            <T text={scene.place} />
          </p>
          <p className="mt-4 text-pretty text-lg leading-relaxed">
            <T text={scene.text} />
          </p>
          <p className="mt-4 text-sm font-semibold text-ink-soft">
            <T>What does the account say he did?</T>
          </p>
          <div className="mt-3 grid gap-3">
            {choices.map((choice, choiceIndex) => {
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
                  <span className="text-pretty leading-snug">
                    <T text={choice.label} />
                  </span>
                </button>
              );
            })}
          </div>
          <p className="mt-4 hidden text-sm text-ink-soft md:block">
            <T>Keys 1–4 choose.</T>
          </p>
        </section>
      </div>
      {miss && miss.sceneId === scene.id ? (
        <VerseOverlay
          scene={scene}
          choiceId={miss.choiceId}
          onContinue={onContinue}
          onModify={onModify}
        />
      ) : null}
    </div>
  );
}

function VerseOverlay({
  scene,
  choiceId,
  onContinue,
  onModify,
}: {
  scene: (typeof SCENES)[number];
  choiceId: string;
  onContinue: () => void;
  onModify: () => void;
}) {
  const lang = useLanguage();
  const a11y = useA11y();
  const chosen = scene.choices.find((choice) => choice.id === choiceId);
  const href = verseUrl(lang, scene.anchor);

  useEffect(() => {
    if (!a11y.read) return;
    let stop = false;
    const pieces = [scene.reference, scene.verse];
    void Promise.all(pieces.map((piece) => translateLine(piece, lang))).then((lines) => {
      if (!stop) speak(lines.join(". "), lang);
    });
    return () => {
      stop = true;
      stopSpeak();
    };
  }, [a11y.read, scene.reference, scene.verse, lang]);

  return (
    <div
      className="fixed inset-0 z-40 flex items-end justify-center bg-night/80 p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="verse-title"
    >
      <div className="max-h-[85dvh] w-full max-w-lg overflow-y-auto rounded-2xl bg-parchment p-5 text-ink shadow-xl sm:p-7">
        <p className="text-sm font-semibold tracking-wide text-clay uppercase">
          <T>The account reads as…</T>
        </p>
        <h2 id="verse-title" className="mt-1 font-display text-3xl text-balance">
          <T text={scene.reference} />
        </h2>
        <p className="mt-1 text-sm text-ink-soft">
          <T>New World Translation, Study Edition</T>
        </p>
        {chosen ? (
          <p className="mt-4 text-sm text-ink-soft">
            <T>You chose</T>
            {": "}
            <T text={chosen.label} />
          </p>
        ) : null}
        <blockquote className="mt-4 border-l-4 border-copper pl-4 text-pretty text-lg leading-relaxed">
          <T text={scene.verse} />
        </blockquote>
        {scene.note ? (
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            <T text={scene.note} />
          </p>
        ) : null}
        <a
          className="mt-4 inline-block font-semibold text-copper underline underline-offset-2"
          href={href}
          target="_blank"
          rel="noreferrer"
        >
          <T>Read this verse on jw.org</T>
        </a>
        <button
          type="button"
          onClick={onContinue}
          className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-copper px-5 py-3 font-semibold text-parchment hover:bg-copper-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper"
        >
          <T>Continue the walk</T>
        </button>
        <button
          type="button"
          onClick={onModify}
          className="mt-2 inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-copper bg-parchment px-5 py-3 font-semibold text-copper hover:bg-parchment-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper"
        >
          <T>Modify the answer</T>
        </button>
      </div>
    </div>
  );
}

function EndScreen({
  answers,
  firstAnswers,
  record,
  onAgain,
  onTitle,
  onInfo,
}: {
  answers: Record<string, string>;
  firstAnswers: Record<string, string>;
  record: SavedRecord | null;
  onAgain: () => void;
  onTitle: () => void;
  onInfo: () => void;
}) {
  const rows = grade(answers);
  const missed = rows.filter((row) => !row.correct);
  const matched = rows.filter((row) => row.correct);
  const changed = rows.filter((row) => firstAnswers[row.scene.id] && firstAnswers[row.scene.id] !== answers[row.scene.id]);
  const perfect = missed.length === 0;
  const hero = perfect ? "/scenes/fallen.jpg" : (missed[0]?.scene.image ?? "/scenes/down.jpg");
  const heroAlt = perfect
    ? "The champion lies facedown in the valley at sunset, and the shepherd stands over him"
    : (missed[0]?.scene.alt ?? "The Valley of Elah");

  return (
    <div className="mx-auto max-w-3xl px-4 py-5 pb-24 sm:px-6 sm:py-8">
      <p className="text-sm text-parchment/80">
        <T text={`${matched.length} of ${SCENES.length} matched the account`} />
      </p>
      {changed.length > 0 ? (
        <p className="mt-1 text-sm text-copper">
          <T
            text={
              changed.length === 1
                ? "You changed 1 answer."
                : `You changed ${changed.length} answers.`
            }
          />
        </p>
      ) : null}
      <div className="scene-enter mt-3 overflow-hidden rounded-2xl bg-night-2">
        <img src={sceneSrc(hero)} alt={heroAlt} className="aspect-video w-full object-cover" />
      </div>
      {perfect ? (
        <section className="mt-5 rounded-2xl bg-parchment p-5 text-ink sm:p-7">
          <p className="good text-sm font-semibold text-olive">
            <T>The account holds</T>
          </p>
          <h1 className="mt-1 font-display text-4xl text-balance text-ink">
            <T>The battle belonged to Jehovah</T>
          </h1>
          <p className="mt-4 text-pretty text-lg leading-relaxed">
            <T>
              The stone sinks into his forehead. The giant falls facedown. There is
              no sword in your hand, so you take his, and the champion of Gath is
              dead. The Philistines flee. Israel and Judah shout and pursue them
              from the valley to the gates of Ekron.
            </T>
          </p>
          <p className="mt-3 text-pretty leading-relaxed">
            <T>
              You did not prevail by Saul’s armor, or in your own name. Jehovah,
              who rescued you from the lion and the bear, is the one who rescued
              you from Goliath.
            </T>
          </p>
          <blockquote className="mt-6 border-l-4 border-copper pl-4">
            <p className="font-display text-2xl text-balance leading-snug">
              <T>
                “It is not with the sword or the spear that Jehovah saves, for the
                battle belongs to Jehovah.”
              </T>
            </p>
            <footer className="mt-2 text-sm text-ink-soft">
              <T>1 Samuel 17:47, New World Translation</T>
            </footer>
          </blockquote>
          <p className="mt-4 text-pretty text-sm leading-relaxed text-ink-soft">
            <T text={ACCOUNT_ENDING} />
          </p>
          <PathList rows={rows} firstAnswers={firstAnswers} answers={answers} />
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onAgain}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-copper px-5 py-3 font-semibold text-parchment hover:bg-copper-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper"
            >
              <RotateCcw className="size-4" aria-hidden />
              <T>Walk it again</T>
            </button>
            <button
              type="button"
              onClick={onTitle}
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-parchment-deep px-5 py-3 font-semibold text-ink hover:bg-parchment focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper"
            >
              <T>Back to the start</T>
            </button>
          </div>
          <button
            type="button"
            onClick={onInfo}
            className="mt-4 text-sm text-ink-soft underline-offset-2 hover:underline"
          >
            <T>Info/Language</T>
          </button>
        </section>
      ) : (
        <section className="mt-5">
          <div className="rounded-2xl bg-parchment p-5 text-ink sm:p-7">
            <p className="bad text-sm font-semibold text-clay">
              <T
                text={
                  missed.length === 1
                    ? "1 step where the account reads differently"
                    : `${missed.length} steps where the account reads differently`
                }
              />
            </p>
            <h1 className="mt-1 font-display text-4xl text-balance text-ink">
              <T>The account reads differently</T>
            </h1>
            <p className="mt-4 text-pretty leading-relaxed">
              <T>
                David prevails in the Valley of Elah only along the steps the Bible
                records. The steps below left that path. They are marked with what
                1 Samuel 17 actually says.
              </T>
            </p>
            {record ? (
              <p className="mt-3 text-sm text-ink-soft">
                <T
                  text={
                    record.cleared
                      ? "You have walked it cleanly before on this device."
                      : `Closest walk on this device: ${record.best} of ${SCENES.length}.`
                  }
                />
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
                  <p className="bad text-sm font-semibold text-clay">
                    <T>The account reads as…</T>
                    {" · "}
                    <VerseLink scene={row.scene} className="underline underline-offset-2" />
                  </p>
                  <h2 className="mt-1 font-display text-2xl text-ink">
                    <T text={row.scene.chapter} />
                  </h2>
                  {firstAnswers[row.scene.id] && firstAnswers[row.scene.id] !== answers[row.scene.id] ? (
                    <p className="mt-2 text-sm font-semibold text-copper">
                      <T>Answer changed</T>
                    </p>
                  ) : null}
                  {firstAnswers[row.scene.id] && firstAnswers[row.scene.id] !== answers[row.scene.id] ? (
                    <>
                      <p className="mt-3 text-sm font-semibold text-ink-soft">
                        <T>First choice</T>
                      </p>
                      <p className="text-pretty">
                        <T text={row.scene.choices.find((choice) => choice.id === firstAnswers[row.scene.id])?.label ?? ""} />
                      </p>
                    </>
                  ) : null}
                  <p className="mt-3 text-sm font-semibold text-ink-soft">
                    <T>You chose</T>
                  </p>
                  <p className="text-pretty">
                    <T text={row.choice?.label ?? "No choice was recorded."} />
                  </p>
                  <p className="mt-3 text-sm font-semibold text-ink-soft">
                    <T>The account says</T>
                  </p>
                  <p className="text-pretty">
                    <T text={row.scene.account} />
                  </p>
                  {row.scene.note ? (
                    <p className="mt-3 text-pretty text-sm leading-relaxed text-ink-soft">
                      <T text={row.scene.note} />
                    </p>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
          {matched.length > 0 ? (
            <details className="mt-4 rounded-2xl bg-parchment p-5 text-ink sm:p-6">
              <summary className="good font-semibold text-olive">
                <T
                  text={
                    matched.length === 1
                      ? "1 step that matched"
                      : `${matched.length} steps that matched`
                  }
                />
              </summary>
              <ul className="mt-3">
                {matched.map((row) => (
                  <li
                    key={row.scene.id}
                    className="flex gap-3 border-t border-parchment-deep py-3 first:border-t-0"
                  >
                    <Check className="mt-1 size-4 shrink-0 text-olive" aria-hidden />
                    <div>
                      <p className="font-semibold">
                        <T text={row.scene.chapter} />
                      </p>
                      {firstAnswers[row.scene.id] && firstAnswers[row.scene.id] !== answers[row.scene.id] ? (
                        <p className="text-sm font-semibold text-copper">
                          <T>Answer changed</T>
                        </p>
                      ) : null}
                      <p className="text-sm text-ink-soft">
                        <VerseLink scene={row.scene} className="underline underline-offset-2" />
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </details>
          ) : null}
          <section className="mt-4 rounded-2xl bg-parchment p-5 text-ink sm:p-7">
            <h2 className="font-display text-2xl text-ink">
              <T>What the account records</T>
            </h2>
            <p className="mt-3 text-pretty leading-relaxed">
              <T text={ACCOUNT_ENDING} />
            </p>
            <img
              src={sceneSrc("/scenes/fallen.jpg")}
              alt="At sunset the shepherd stands beside the fallen champion, sword in hand"
              className="mt-4 aspect-video w-full rounded-xl object-cover"
            />
            <blockquote className="mt-5 border-l-4 border-copper pl-4">
              <p className="font-display text-xl text-balance leading-snug">
                <T>
                  “It is not with the sword or the spear that Jehovah saves, for the
                  battle belongs to Jehovah.”
                </T>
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
                <T>Try the account again</T>
              </button>
              <button
                type="button"
                onClick={onTitle}
                className="inline-flex min-h-11 items-center justify-center rounded-xl bg-parchment-deep px-5 py-3 font-semibold text-ink"
              >
                <T>Back to the start</T>
              </button>
            </div>
          </section>
        </section>
      )}
      <Sources />
    </div>
  );
}

function PathList({
  rows,
  firstAnswers,
  answers,
}: {
  rows: ReturnType<typeof grade>;
  firstAnswers: Record<string, string>;
  answers: Record<string, string>;
}) {
  return (
    <details className="mt-6">
      <summary className="good text-sm font-semibold text-copper">
        <T>The path you walked</T>
      </summary>
      <ol className="mt-3 grid gap-2">
        {rows.map((row) => (
          <li key={row.scene.id} className="flex gap-3 rounded-xl bg-olive-soft px-3 py-2">
            <Check className="mt-0.5 size-4 shrink-0 text-olive" aria-hidden />
            <div>
              <p className="good text-sm font-semibold text-olive">
                <T text={row.scene.chapter} />
                <span className="font-normal text-ink-soft">
                  {" · "}
                  <VerseLink scene={row.scene} className="underline underline-offset-2" />
                </span>
              </p>
              <p className="text-sm text-ink">
                <T text={row.choice?.label ?? ""} />
              </p>
              {firstAnswers[row.scene.id] && firstAnswers[row.scene.id] !== answers[row.scene.id] ? (
                <p className="text-sm font-semibold text-copper">
                  <T>Answer changed</T>
                </p>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </details>
  );
}

function Plate({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);
  const shown = usePhrase(alt);
  return (
    <div className="overflow-hidden rounded-2xl bg-night-2 md:sticky md:top-6">
      {failed ? (
        <div className="flex aspect-video items-center justify-center px-6 text-center text-parchment/80">
          {shown}
        </div>
      ) : (
        <img
          src={sceneSrc(src)}
          alt={shown}
          className="aspect-video w-full object-cover"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

function Sources() {
  const lang = useLanguage();
  const links = sourceLinks(lang);
  const link = "underline decoration-parchment/40 underline-offset-2 hover:decoration-parchment";
  return (
    <p className="mt-6 text-sm leading-relaxed text-parchment/75">
      <T>Checked against the New World Translation on jw.org.</T>{" "}
      <a className={link} href={links.scripture} target="_blank" rel="noreferrer">
        <T>1 Samuel 17</T>
      </a>
      {" · "}
      <a className={link} href={links.story} target="_blank" rel="noreferrer">
        <T>Bible story</T>
      </a>
      {" · "}
      <a className={link} href={links.article} target="_blank" rel="noreferrer">
        <T>The battle belongs to God</T>
      </a>
    </p>
  );
}

function VerseLink({ scene, className }: { scene: { anchor: string; reference: string }; className: string }) {
  const lang = useLanguage();
  return (
    <a className={className} href={verseUrl(lang, scene.anchor)} target="_blank" rel="noreferrer">
      <T text={scene.reference} />
    </a>
  );
}
