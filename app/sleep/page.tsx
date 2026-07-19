"use client";

import { useState } from "react";
import Navbar from "../../components/Navbar";

type SleepStage = "n1" | "n2" | "n3" | "rem";

const sleepStages = {
  n1: {
    title: "N1 Sleep",
    label: "Light sleep",
    duration: "About 1–7 minutes",
    percentage: "Around 5% of sleep",
    description:
      "N1 is the transition between wakefulness and sleep. Your muscles begin to relax, your heartbeat slows, and your brain activity starts changing.",
    brainActivity:
      "Alpha waves decrease and slower theta waves begin to appear.",
    bodyActivity:
      "You may experience small muscle twitches or the feeling that you are falling.",
    color: "border-cyan-400 bg-cyan-500/10",
  },
  n2: {
    title: "N2 Sleep",
    label: "Stable sleep",
    duration: "About 10–25 minutes per early cycle",
    percentage: "Around 45–55% of sleep",
    description:
      "N2 is a deeper stage of sleep where the body temperature drops, the heart rate slows, and awareness of the environment decreases.",
    brainActivity:
      "Sleep spindles and K-complexes appear and may support learning and memory.",
    bodyActivity:
      "Muscles relax further, eye movement stops, and the body becomes harder to wake.",
    color: "border-blue-400 bg-blue-500/10",
  },
  n3: {
    title: "N3 Sleep",
    label: "Deep sleep",
    duration: "Usually strongest early in the night",
    percentage: "Around 15–25% of sleep",
    description:
      "N3 is the deepest stage of non-REM sleep. It is especially important for physical restoration, immune support, and recovery.",
    brainActivity:
      "Slow delta waves dominate brain activity.",
    bodyActivity:
      "Breathing and heart rate are at their slowest, and waking up can be difficult.",
    color: "border-purple-400 bg-purple-500/10",
  },
  rem: {
    title: "REM Sleep",
    label: "Dream-rich sleep",
    duration: "Longer during later sleep cycles",
    percentage: "Around 20–25% of sleep",
    description:
      "REM sleep is associated with vivid dreaming, emotional processing, learning, and memory integration.",
    brainActivity:
      "Brain activity becomes more similar to wakefulness.",
    bodyActivity:
      "The eyes move rapidly while most skeletal muscles become temporarily inactive.",
    color: "border-pink-400 bg-pink-500/10",
  },
};

const sleepCycle = [
  { name: "Awake", level: 10, color: "bg-yellow-400" },
  { name: "N1", level: 25, color: "bg-cyan-400" },
  { name: "N2", level: 45, color: "bg-blue-400" },
  { name: "N3", level: 80, color: "bg-purple-500" },
  { name: "N2", level: 45, color: "bg-blue-400" },
  { name: "REM", level: 30, color: "bg-pink-400" },
];

const myths = [
  {
    statement: "You can completely catch up on weeks of lost sleep in one night.",
    answer: false,
    explanation:
      "One long night may help temporarily, but it does not fully reverse repeated sleep loss.",
  },
  {
    statement: "Sleep helps the brain strengthen and reorganize memories.",
    answer: true,
    explanation:
      "Sleep supports memory consolidation and helps newly learned information become more stable.",
  },
  {
    statement: "REM is the only sleep stage that matters.",
    answer: false,
    explanation:
      "All sleep stages contribute to different functions, including restoration, learning, and emotional regulation.",
  },
  {
    statement: "Light exposure can influence your circadian rhythm.",
    answer: true,
    explanation:
      "Light is one of the strongest environmental signals controlling the body’s internal clock.",
  },
];

export default function SleepPage() {
  const [activeStage, setActiveStage] = useState<SleepStage>("n1");
  const [hour, setHour] = useState(22);
  const [cycleRunning, setCycleRunning] = useState(false);
  const [activeCycleStep, setActiveCycleStep] = useState(0);
  const [quizAnswer, setQuizAnswer] = useState<string | null>(null);
  const [mythIndex, setMythIndex] = useState(0);
  const [mythResult, setMythResult] = useState<string | null>(null);
  const [mythScore, setMythScore] = useState(0);

  const currentStage = sleepStages[activeStage];
  const currentMyth = myths[mythIndex];

  function startSleepCycle() {
    if (cycleRunning) return;

    setCycleRunning(true);
    setActiveCycleStep(0);

    let step = 0;

    const interval = window.setInterval(() => {
      step += 1;

      if (step >= sleepCycle.length) {
        window.clearInterval(interval);
        setCycleRunning(false);
        setActiveCycleStep(sleepCycle.length - 1);
        return;
      }

      setActiveCycleStep(step);
    }, 900);
  }

  function answerMyth(answer: boolean) {
    if (mythResult) return;

    if (answer === currentMyth.answer) {
      setMythResult("correct");
      setMythScore((score) => score + 1);
    } else {
      setMythResult("incorrect");
    }
  }

  function nextMyth() {
    if (mythIndex === myths.length - 1) {
      setMythIndex(0);
      setMythResult(null);
      setMythScore(0);
      return;
    }

    setMythIndex((index) => index + 1);
    setMythResult(null);
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#050816] text-white">
        <section className="relative overflow-hidden px-8 pb-24 pt-20 md:px-16">
          <div className="absolute right-10 top-12 h-80 w-80 rounded-full bg-indigo-500/20 blur-[130px]" />
          <div className="absolute bottom-0 left-10 h-72 w-72 rounded-full bg-pink-500/10 blur-[120px]" />

          <div className="relative z-10 mx-auto max-w-6xl">
            <a
              href="/"
              className="text-indigo-300 transition hover:text-indigo-200"
            >
              ← Back to modules
            </a>

            <div className="mt-12 grid items-center gap-14 lg:grid-cols-2">
              <div>
                <p className="mb-4 font-semibold text-indigo-300">
                  Interactive Module 04
                </p>

                <h1 className="mb-6 text-5xl font-bold leading-tight md:text-7xl">
                  What happens to your brain
                  <span className="text-indigo-300"> while you sleep?</span>
                </h1>

                <p className="mb-9 max-w-2xl text-lg leading-8 text-gray-400 md:text-xl">
                  Explore sleep stages, circadian rhythm, memory consolidation,
                  dreaming, and the effects of sleep loss.
                </p>

                <button
                  onClick={() =>
                    document.getElementById("sleep-stages")?.scrollIntoView({
                      behavior: "smooth",
                    })
                  }
                  className="rounded-xl bg-indigo-600 px-8 py-4 font-semibold transition hover:bg-indigo-500"
                >
                  Begin the Sleep Cycle →
                </button>
              </div>

              <SleepHeroVisual />
            </div>
          </div>
        </section>

        <section
          id="sleep-stages"
          className="scroll-mt-24 border-y border-gray-800 bg-[#080d1b] px-8 py-24 md:px-16"
        >
          <div className="mx-auto max-w-6xl">
            <p className="mb-3 font-semibold text-cyan-300">
              The Architecture of Sleep
            </p>

            <h2 className="mb-5 text-4xl font-bold md:text-5xl">
              Sleep moves through different stages
            </h2>

            <p className="mb-12 max-w-3xl text-lg leading-8 text-gray-400">
              Click each stage to see how brain activity and body function
              change throughout the night.
            </p>

            <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
              <div className="space-y-4">
                <StageButton
                  title="N1"
                  subtitle="Light sleep"
                  active={activeStage === "n1"}
                  onClick={() => setActiveStage("n1")}
                />

                <StageButton
                  title="N2"
                  subtitle="Stable sleep"
                  active={activeStage === "n2"}
                  onClick={() => setActiveStage("n2")}
                />

                <StageButton
                  title="N3"
                  subtitle="Deep sleep"
                  active={activeStage === "n3"}
                  onClick={() => setActiveStage("n3")}
                />

                <StageButton
                  title="REM"
                  subtitle="Dream-rich sleep"
                  active={activeStage === "rem"}
                  onClick={() => setActiveStage("rem")}
                />
              </div>

              <div
                className={`rounded-3xl border p-8 transition md:p-10 ${currentStage.color}`}
              >
                <p className="mb-3 text-sm font-semibold text-gray-300">
                  SELECTED STAGE
                </p>

                <h3 className="mb-2 text-3xl font-bold">
                  {currentStage.title}
                </h3>

                <p className="mb-7 text-lg text-gray-300">
                  {currentStage.label}
                </p>

                <p className="mb-8 leading-8 text-gray-300">
                  {currentStage.description}
                </p>

                <div className="mb-7 grid gap-5 md:grid-cols-2">
                  <InfoBox
                    label="Typical timing"
                    value={currentStage.duration}
                  />

                  <InfoBox
                    label="Approximate amount"
                    value={currentStage.percentage}
                  />
                </div>

                <div className="space-y-4">
                  <DetailRow
                    title="Brain activity"
                    text={currentStage.brainActivity}
                  />

                  <DetailRow
                    title="Body activity"
                    text={currentStage.bodyActivity}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-8 py-24 md:px-16">
          <div className="mx-auto max-w-6xl">
            <p className="mb-3 font-semibold text-pink-300">
              Interactive Sleep Cycle
            </p>

            <h2 className="mb-5 text-4xl font-bold md:text-5xl">
              Watch one sleep cycle unfold
            </h2>

            <p className="mb-12 max-w-3xl text-lg leading-8 text-gray-400">
              A full night normally includes several cycles. Each cycle moves
              through non-REM sleep and usually ends with REM sleep.
            </p>

            <div className="rounded-3xl border border-gray-800 bg-[#0B1120] p-7 md:p-10">
              <div className="flex min-h-[350px] items-end justify-between gap-3 overflow-x-auto">
                {sleepCycle.map((stage, index) => {
                  const active = index === activeCycleStep;

                  return (
                    <div
                      key={`${stage.name}-${index}`}
                      className="flex min-w-[70px] flex-1 flex-col items-center"
                    >
                      <div className="flex h-[260px] w-full items-end">
                        <div
                          className={`w-full rounded-t-2xl transition-all duration-700 ${stage.color} ${
                            active
                              ? "opacity-100 shadow-[0_0_35px_rgba(255,255,255,0.25)]"
                              : "opacity-30"
                          }`}
                          style={{ height: `${stage.level * 2.7}px` }}
                        />
                      </div>

                      <p
                        className={`mt-4 font-semibold ${
                          active ? "text-white" : "text-gray-500"
                        }`}
                      >
                        {stage.name}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-10 flex flex-col items-start justify-between gap-5 border-t border-gray-800 pt-7 md:flex-row md:items-center">
                <div>
                  <p className="text-sm text-gray-500">Current stage</p>
                  <p className="text-2xl font-bold text-pink-300">
                    {sleepCycle[activeCycleStep].name}
                  </p>
                </div>

                <button
                  onClick={startSleepCycle}
                  disabled={cycleRunning}
                  className="rounded-xl bg-pink-600 px-7 py-4 font-semibold transition hover:bg-pink-500 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {cycleRunning ? "Cycle Running..." : "Play Sleep Cycle"}
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-gray-800 bg-[#080d1b] px-8 py-24 md:px-16">
          <div className="mx-auto max-w-6xl">
            <p className="mb-3 font-semibold text-yellow-300">
              Circadian Rhythm
            </p>

            <h2 className="mb-5 text-4xl font-bold md:text-5xl">
              Your brain follows an internal clock
            </h2>

            <p className="mb-12 max-w-3xl text-lg leading-8 text-gray-400">
              Move the slider to explore how alertness and melatonin may change
              throughout a typical day.
            </p>

            <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr]">
              <div className="rounded-3xl border border-gray-800 bg-[#0B1120] p-8 md:p-10">
                <label className="mb-5 block text-lg font-semibold">
                  Time of day: {formatHour(hour)}
                </label>

                <input
                  type="range"
                  min="0"
                  max="23"
                  value={hour}
                  onChange={(event) => setHour(Number(event.target.value))}
                  className="w-full cursor-pointer"
                />

                <div className="mt-4 flex justify-between text-sm text-gray-500">
                  <span>12 AM</span>
                  <span>6 AM</span>
                  <span>12 PM</span>
                  <span>6 PM</span>
                  <span>11 PM</span>
                </div>

                <div className="relative mt-10 h-24 overflow-hidden rounded-2xl border border-gray-800 bg-gradient-to-r from-indigo-950 via-blue-500 to-indigo-950">
                  <div
                    className="absolute top-1/2 h-14 w-14 -translate-y-1/2 rounded-full bg-yellow-200 shadow-[0_0_35px_rgba(254,240,138,0.9)] transition-all duration-300"
                    style={{
                      left: `calc(${(hour / 23) * 100}% - 28px)`,
                    }}
                  />
                </div>
              </div>

              <CircadianInfo hour={hour} />
            </div>
          </div>
        </section>

        <section className="px-8 py-24 md:px-16">
          <div className="mx-auto max-w-6xl">
            <p className="mb-3 font-semibold text-purple-300">
              Sleep and Memory
            </p>

            <h2 className="mb-12 text-4xl font-bold md:text-5xl">
              Sleep helps learning become more stable
            </h2>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <BenefitCard
                icon="01"
                title="Encoding"
                text="Adequate sleep supports attention, making it easier to take in new information."
              />

              <BenefitCard
                icon="02"
                title="Consolidation"
                text="New memories are strengthened and reorganized during sleep."
              />

              <BenefitCard
                icon="03"
                title="Integration"
                text="The brain connects new information with older knowledge."
              />

              <BenefitCard
                icon="04"
                title="Emotion"
                text="Sleep helps regulate emotional responses connected to memories."
              />
            </div>
          </div>
        </section>

        <section className="border-y border-gray-800 bg-[#080d1b] px-8 py-24 md:px-16">
          <div className="mx-auto max-w-6xl">
            <p className="mb-3 font-semibold text-red-300">
              Sleep Deprivation
            </p>

            <h2 className="mb-12 text-4xl font-bold md:text-5xl">
              What happens when the brain does not get enough sleep?
            </h2>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <EffectCard
                title="Attention decreases"
                text="It becomes harder to focus, notice details, and maintain concentration."
              />

              <EffectCard
                title="Reaction time slows"
                text="The brain may respond more slowly to changes and unexpected events."
              />

              <EffectCard
                title="Memory weakens"
                text="Both learning new information and recalling it later may become harder."
              />

              <EffectCard
                title="Emotions intensify"
                text="Emotional responses may become stronger and more difficult to regulate."
              />

              <EffectCard
                title="Decision-making changes"
                text="The brain may become more impulsive and less accurate when evaluating risk."
              />

              <EffectCard
                title="Physical recovery suffers"
                text="Repeated sleep loss can interfere with immune function and restoration."
              />
            </div>
          </div>
        </section>

        <section className="px-8 py-24 md:px-16">
          <div className="mx-auto max-w-5xl">
            <p className="mb-3 font-semibold text-cyan-300">
              Myth or Fact
            </p>

            <h2 className="mb-5 text-4xl font-bold md:text-5xl">
              Test your sleep knowledge
            </h2>

            <p className="mb-10 text-gray-400">
              Question {mythIndex + 1} of {myths.length}
            </p>

            <div className="rounded-3xl border border-gray-800 bg-[#0B1120] p-8 md:p-12">
              <p className="mb-10 text-2xl font-semibold leading-10">
                “{currentMyth.statement}”
              </p>

              <div className="grid gap-5 md:grid-cols-2">
                <button
                  onClick={() => answerMyth(true)}
                  className="rounded-2xl border border-green-500/40 bg-green-500/10 p-6 text-lg font-semibold transition hover:bg-green-500/20"
                >
                  Fact
                </button>

                <button
                  onClick={() => answerMyth(false)}
                  className="rounded-2xl border border-red-500/40 bg-red-500/10 p-6 text-lg font-semibold transition hover:bg-red-500/20"
                >
                  Myth
                </button>
              </div>

              {mythResult && (
                <div
                  className={`mt-7 rounded-2xl border p-6 ${
                    mythResult === "correct"
                      ? "border-green-500 bg-green-500/10"
                      : "border-red-500 bg-red-500/10"
                  }`}
                >
                  <h3 className="mb-2 text-xl font-bold">
                    {mythResult === "correct" ? "Correct" : "Not quite"}
                  </h3>

                  <p className="leading-7 text-gray-300">
                    {currentMyth.explanation}
                  </p>

                  <button
                    onClick={nextMyth}
                    className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-semibold transition hover:bg-blue-500"
                  >
                    {mythIndex === myths.length - 1
                      ? "Restart Game"
                      : "Next Question"}
                  </button>
                </div>
              )}
            </div>

            <p className="mt-6 text-gray-400">
              Score: {mythScore} / {myths.length}
            </p>
          </div>
        </section>

        <section className="border-y border-gray-800 bg-[#080d1b] px-8 py-24 md:px-16">
          <div className="mx-auto max-w-5xl">
            <p className="mb-3 font-semibold text-purple-300">
              Quick Check
            </p>

            <h2 className="mb-8 text-4xl font-bold">
              Which sleep stage is most strongly associated with slow delta
              waves?
            </h2>

            <div className="grid gap-5 md:grid-cols-2">
              <QuizChoice
                text="N1"
                selected={quizAnswer === "n1"}
                onClick={() => setQuizAnswer("n1")}
              />

              <QuizChoice
                text="N2"
                selected={quizAnswer === "n2"}
                onClick={() => setQuizAnswer("n2")}
              />

              <QuizChoice
                text="N3"
                selected={quizAnswer === "n3"}
                onClick={() => setQuizAnswer("n3")}
              />

              <QuizChoice
                text="REM"
                selected={quizAnswer === "rem"}
                onClick={() => setQuizAnswer("rem")}
              />
            </div>

            {quizAnswer && (
              <div
                className={`mt-7 rounded-2xl border p-6 ${
                  quizAnswer === "n3"
                    ? "border-green-500 bg-green-500/10"
                    : "border-red-500 bg-red-500/10"
                }`}
              >
                <h3 className="mb-2 text-xl font-bold">
                  {quizAnswer === "n3" ? "Correct" : "Not quite"}
                </h3>

                <p className="leading-7 text-gray-300">
                  N3 is deep slow-wave sleep. It is characterized by strong
                  delta-wave activity and is important for physical
                  restoration.
                </p>
              </div>
            )}
          </div>
        </section>

        <section className="px-8 py-20 md:px-16">
          <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div>
              <p className="mb-3 font-semibold text-pink-300">
                Continue Exploring
              </p>

              <h2 className="mb-3 text-3xl font-bold">
                Return to all modules
              </h2>

              <p className="max-w-2xl text-gray-400">
                Explore memory, dopamine, and neuroplasticity to see how sleep
                connects to learning and behavior.
              </p>
            </div>

            <a
              href="/"
              className="rounded-xl bg-indigo-600 px-7 py-4 font-semibold transition hover:bg-indigo-500"
            >
              View All Modules →
            </a>
          </div>
        </section>
      </main>
    </>
  );
}

function SleepHeroVisual() {
  return (
    <div className="relative flex min-h-[500px] items-center justify-center overflow-hidden rounded-3xl border border-gray-800 bg-[#0B1120]">
      <div className="absolute h-80 w-80 rounded-full bg-indigo-500/20 blur-[110px]" />

      <div className="relative h-[360px] w-[360px]">
        <div className="absolute inset-8 rounded-full border border-indigo-400/30" />
        <div className="absolute inset-16 rounded-full border border-purple-400/30" />
        <div className="absolute inset-24 rounded-full border border-pink-400/30" />

        <div className="absolute left-1/2 top-1/2 h-44 w-56 -translate-x-1/2 -translate-y-1/2 rounded-[50%_50%_45%_55%] border-4 border-indigo-300 shadow-[0_0_45px_rgba(165,180,252,0.45)]">
          <div className="absolute left-8 top-10 h-3 w-3 animate-pulse rounded-full bg-cyan-300 shadow-[0_0_20px_white]" />
          <div className="absolute right-10 top-16 h-3 w-3 animate-pulse rounded-full bg-pink-300 shadow-[0_0_20px_white]" />
          <div className="absolute bottom-10 left-24 h-3 w-3 animate-pulse rounded-full bg-purple-300 shadow-[0_0_20px_white]" />
        </div>

        <div className="absolute right-6 top-6 text-7xl">☾</div>

        <div className="absolute bottom-4 left-4 flex gap-3">
          <span className="h-3 w-3 animate-pulse rounded-full bg-cyan-400" />
          <span className="h-3 w-3 animate-pulse rounded-full bg-purple-400 [animation-delay:200ms]" />
          <span className="h-3 w-3 animate-pulse rounded-full bg-pink-400 [animation-delay:400ms]" />
        </div>
      </div>

      <div className="absolute bottom-7 left-7">
        <p className="font-semibold text-indigo-300">
          Sleeping brain visualization
        </p>
        <p className="mt-1 text-sm text-gray-500">
          Visual placeholder — we can improve it later.
        </p>
      </div>
    </div>
  );
}

function StageButton({
  title,
  subtitle,
  active,
  onClick,
}: {
  title: string;
  subtitle: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full rounded-2xl border p-6 text-left transition ${
        active
          ? "border-indigo-400 bg-indigo-500/10 shadow-[0_0_30px_rgba(129,140,248,0.2)]"
          : "border-gray-800 bg-[#0B1120] hover:border-gray-600"
      }`}
    >
      <p className="text-2xl font-bold">{title}</p>
      <p className="mt-1 text-gray-400">{subtitle}</p>
    </button>
  );
}

function InfoBox({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
      <p className="mb-2 text-sm text-gray-500">{label}</p>
      <p className="font-semibold leading-7 text-gray-200">{value}</p>
    </div>
  );
}

function DetailRow({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
      <p className="mb-2 font-semibold">{title}</p>
      <p className="leading-7 text-gray-400">{text}</p>
    </div>
  );
}

function CircadianInfo({ hour }: { hour: number }) {
  let title = "";
  let description = "";
  let alertness = "";
  let melatonin = "";

  if (hour >= 6 && hour < 10) {
    title = "Morning activation";
    description =
      "Light helps signal the brain that the day has started. Alertness generally begins increasing.";
    alertness = "Rising";
    melatonin = "Falling";
  } else if (hour >= 10 && hour < 16) {
    title = "Daytime alertness";
    description =
      "The circadian system supports wakefulness, attention, and daytime activity.";
    alertness = "High";
    melatonin = "Low";
  } else if (hour >= 16 && hour < 20) {
    title = "Evening transition";
    description =
      "Alertness may remain fairly strong, but the body gradually begins preparing for night.";
    alertness = "Moderate";
    melatonin = "Beginning to rise";
  } else if (hour >= 20 || hour < 1) {
    title = "Night preparation";
    description =
      "Dim light supports melatonin production and helps the brain prepare for sleep.";
    alertness = "Falling";
    melatonin = "Rising";
  } else {
    title = "Biological night";
    description =
      "The circadian system strongly supports sleep, and body temperature is generally lower.";
    alertness = "Low";
    melatonin = "High";
  }

  return (
    <div className="rounded-3xl border border-yellow-500/30 bg-yellow-500/10 p-8">
      <p className="mb-3 text-sm font-semibold text-yellow-200">
        CURRENT BODY CLOCK STATE
      </p>

      <h3 className="mb-5 text-3xl font-bold">{title}</h3>

      <p className="mb-8 leading-8 text-gray-300">{description}</p>

      <div className="space-y-4">
        <InfoBox label="Alertness" value={alertness} />
        <InfoBox label="Melatonin signal" value={melatonin} />
      </div>
    </div>
  );
}

function BenefitCard({
  icon,
  title,
  text,
}: {
  icon: string;
  title: string;
  text: string;
}) {
  return (
    <article className="rounded-3xl border border-gray-800 bg-[#0B1120] p-7 transition hover:-translate-y-1 hover:border-purple-500">
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-purple-500/30 bg-purple-500/10 font-bold text-purple-300">
        {icon}
      </div>

      <h3 className="mb-3 text-xl font-bold">{title}</h3>

      <p className="leading-7 text-gray-400">{text}</p>
    </article>
  );
}

function EffectCard({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  return (
    <article className="rounded-3xl border border-red-500/20 bg-[#0B1120] p-7 transition hover:border-red-400">
      <div className="mb-5 h-3 w-3 rounded-full bg-red-400 shadow-[0_0_18px_rgba(248,113,113,0.8)]" />
      <h3 className="mb-3 text-xl font-bold">{title}</h3>
      <p className="leading-7 text-gray-400">{text}</p>
    </article>
  );
}

function QuizChoice({
  text,
  selected,
  onClick,
}: {
  text: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-2xl border p-6 text-left transition ${
        selected
          ? "border-purple-500 bg-purple-500/10"
          : "border-gray-800 bg-[#0B1120] hover:border-gray-600"
      }`}
    >
      {text}
    </button>
  );
}

function formatHour(hour: number) {
  if (hour === 0) return "12:00 AM";
  if (hour === 12) return "12:00 PM";
  if (hour > 12) return `${hour - 12}:00 PM`;
  return `${hour}:00 AM`;
}