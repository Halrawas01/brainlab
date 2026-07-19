"use client";

import { useState } from "react";
import Navbar from "../../components/Navbar";

type MemoryStage = "encoding" | "storage" | "retrieval";
type MemoryType = "sensory" | "working" | "longTerm";

const memoryStages = {
  encoding: {
    title: "Encoding",
    subtitle: "Taking information in",
    description:
      "Encoding transforms what you see, hear, feel, or think into information the brain can process.",
    example:
      "When someone tells you their name, your brain combines the sound of the name, their face, and the situation.",
    color: "purple",
  },
  storage: {
    title: "Storage",
    subtitle: "Keeping information",
    description:
      "Storage allows information to remain in neural networks over time. Repetition and meaningful connections can strengthen it.",
    example:
      "Reviewing information several times helps stabilize the memory and makes it easier to access later.",
    color: "blue",
  },
  retrieval: {
    title: "Retrieval",
    subtitle: "Bringing information back",
    description:
      "Retrieval is the process of reactivating stored information when you need it.",
    example:
      "Answering an exam question requires your brain to locate and reactivate previously learned information.",
    color: "cyan",
  },
};

const memoryTypes = {
  sensory: {
    title: "Sensory Memory",
    duration: "Milliseconds to a few seconds",
    capacity: "Very large, but extremely brief",
    description:
      "Sensory memory briefly holds incoming sights, sounds, smells, and touch before most of the information disappears.",
    example:
      "The brief visual trace left after a camera flash.",
  },
  working: {
    title: "Working Memory",
    duration: "Several seconds",
    capacity: "Limited",
    description:
      "Working memory temporarily holds and manipulates information while you think, solve problems, or make decisions.",
    example:
      "Holding a phone number in your mind long enough to type it.",
  },
  longTerm: {
    title: "Long-Term Memory",
    duration: "Minutes to a lifetime",
    capacity: "Very large",
    description:
      "Long-term memory stores knowledge, life events, habits, skills, and emotional associations.",
    example:
      "Remembering how to ride a bicycle or recalling your first day of school.",
  },
};

const matchCards = [
  { id: 1, pair: "hippocampus", text: "Hippocampus" },
  { id: 2, pair: "hippocampus", text: "Forms new declarative memories" },
  { id: 3, pair: "working", text: "Working Memory" },
  { id: 4, pair: "working", text: "Temporarily holds information" },
  { id: 5, pair: "sleep", text: "Sleep" },
  { id: 6, pair: "sleep", text: "Supports memory consolidation" },
];

export default function MemoryPage() {
  const [activeStage, setActiveStage] =
    useState<MemoryStage>("encoding");

  const [activeType, setActiveType] =
    useState<MemoryType>("sensory");

  const [quizAnswer, setQuizAnswer] = useState<string | null>(null);

  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
  const [gameMessage, setGameMessage] = useState(
    "Select two cards that belong together."
  );

  const activeStageData = memoryStages[activeStage];
  const activeTypeData = memoryTypes[activeType];

  function handleCardClick(id: number, pair: string) {
    if (
      flippedCards.includes(id) ||
      matchedPairs.includes(pair) ||
      flippedCards.length === 2
    ) {
      return;
    }

    const nextFlipped = [...flippedCards, id];
    setFlippedCards(nextFlipped);

    if (nextFlipped.length === 2) {
      const firstCard = matchCards.find(
        (card) => card.id === nextFlipped[0]
      );

      const secondCard = matchCards.find(
        (card) => card.id === nextFlipped[1]
      );

      if (firstCard?.pair === secondCard?.pair) {
        setMatchedPairs((current) => [
          ...current,
          firstCard!.pair,
        ]);

        setGameMessage("Correct match!");

        window.setTimeout(() => {
          setFlippedCards([]);
        }, 700);
      } else {
        setGameMessage("Not a match. Try again.");

        window.setTimeout(() => {
          setFlippedCards([]);
        }, 1000);
      }
    }
  }

  function resetGame() {
    setFlippedCards([]);
    setMatchedPairs([]);
    setGameMessage("Select two cards that belong together.");
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#050816] text-white">
        <section className="relative overflow-hidden px-8 md:px-16 pt-20 pb-24">
          <div className="absolute top-20 right-10 w-80 h-80 rounded-full bg-purple-500/20 blur-[130px]" />
          <div className="absolute bottom-0 left-20 w-72 h-72 rounded-full bg-blue-500/10 blur-[120px]" />

          <div className="relative z-10 max-w-6xl mx-auto">
            <a
              href="/"
              className="text-purple-400 hover:text-purple-300 transition"
            >
              ← Back to modules
            </a>

            <div className="grid lg:grid-cols-2 gap-14 items-center mt-12">
              <div>
                <p className="text-purple-400 font-semibold mb-4">
                  Interactive Module 02
                </p>

                <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
                  How does your brain
                  <span className="text-purple-400">
                    {" "}
                    remember?
                  </span>
                </h1>

                <p className="text-gray-400 text-lg md:text-xl leading-8 max-w-2xl mb-9">
                  Explore how memories are encoded, stored,
                  strengthened, and retrieved through interactive
                  diagrams, examples, and games.
                </p>

                <button
                  onClick={() =>
                    document
                      .getElementById("memory-process")
                      ?.scrollIntoView({
                        behavior: "smooth",
                      })
                  }
                  className="bg-purple-600 hover:bg-purple-500 px-8 py-4 rounded-xl font-semibold transition"
                >
                  Start Exploring →
                </button>
              </div>

              <MemoryBrainVisual />
            </div>
          </div>
        </section>

        <section
          id="memory-process"
          className="scroll-mt-24 px-8 md:px-16 py-24 bg-[#080d1b] border-y border-gray-800"
        >
          <div className="max-w-6xl mx-auto">
            <p className="text-purple-400 font-semibold mb-3">
              The Memory Process
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mb-5">
              A memory moves through three main stages
            </h2>

            <p className="text-gray-400 text-lg leading-8 max-w-3xl mb-12">
              Click each stage to see what happens inside the brain.
            </p>

            <div className="grid lg:grid-cols-[1fr_0.8fr] gap-10">
              <div className="rounded-3xl border border-gray-800 bg-[#0B1120] p-8 md:p-12">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                  <StageButton
                    number="1"
                    title="Encoding"
                    active={activeStage === "encoding"}
                    onClick={() => setActiveStage("encoding")}
                  />

                  <ProcessArrow />

                  <StageButton
                    number="2"
                    title="Storage"
                    active={activeStage === "storage"}
                    onClick={() => setActiveStage("storage")}
                  />

                  <ProcessArrow />

                  <StageButton
                    number="3"
                    title="Retrieval"
                    active={activeStage === "retrieval"}
                    onClick={() => setActiveStage("retrieval")}
                  />
                </div>

                <div className="mt-12 h-3 rounded-full bg-gray-800 overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400 transition-all duration-500 ${
                      activeStage === "encoding"
                        ? "w-1/3"
                        : activeStage === "storage"
                        ? "w-2/3"
                        : "w-full"
                    }`}
                  />
                </div>
              </div>

              <div className="rounded-3xl border border-purple-500/40 bg-purple-500/10 p-8">
                <p className="text-purple-300 text-sm font-semibold mb-3">
                  CURRENT STAGE
                </p>

                <h3 className="text-3xl font-bold mb-2">
                  {activeStageData.title}
                </h3>

                <p className="text-purple-200 mb-5">
                  {activeStageData.subtitle}
                </p>

                <p className="text-gray-300 leading-7 mb-6">
                  {activeStageData.description}
                </p>

                <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
                  <p className="font-semibold mb-2">
                    Real-life example
                  </p>

                  <p className="text-gray-400 leading-7">
                    {activeStageData.example}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-8 md:px-16 py-24">
          <div className="max-w-6xl mx-auto">
            <p className="text-blue-400 font-semibold mb-3">
              Important Brain Region
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mb-12">
              Meet the hippocampus
            </h2>

            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <HippocampusVisual />

              <div>
                <h3 className="text-3xl font-bold mb-5">
                  The brain’s memory organizer
                </h3>

                <p className="text-gray-400 text-lg leading-8 mb-8">
                  The hippocampus is especially important for forming
                  new declarative memories, including facts and personal
                  experiences. It helps organize information before it
                  becomes distributed across wider brain networks.
                </p>

                <div className="space-y-4">
                  <FactRow
                    number="01"
                    text="Helps form new declarative memories"
                  />

                  <FactRow
                    number="02"
                    text="Supports spatial navigation"
                  />

                  <FactRow
                    number="03"
                    text="Works with the cortex during consolidation"
                  />

                  <FactRow
                    number="04"
                    text="Does not store every memory permanently by itself"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-8 md:px-16 py-24 bg-[#080d1b] border-y border-gray-800">
          <div className="max-w-6xl mx-auto">
            <p className="text-cyan-400 font-semibold mb-3">
              Memory Systems
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mb-5">
              Memory is not one single system
            </h2>

            <p className="text-gray-400 text-lg leading-8 mb-12 max-w-3xl">
              Click each type to compare its duration, capacity, and
              purpose.
            </p>

            <div className="grid lg:grid-cols-[0.7fr_1.3fr] gap-10">
              <div className="space-y-4">
                <TypeButton
                  title="Sensory Memory"
                  active={activeType === "sensory"}
                  onClick={() => setActiveType("sensory")}
                />

                <TypeButton
                  title="Working Memory"
                  active={activeType === "working"}
                  onClick={() => setActiveType("working")}
                />

                <TypeButton
                  title="Long-Term Memory"
                  active={activeType === "longTerm"}
                  onClick={() => setActiveType("longTerm")}
                />
              </div>

              <div className="rounded-3xl border border-cyan-500/30 bg-[#0B1120] p-8 md:p-10">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-8">
                  <div>
                    <p className="text-cyan-400 text-sm mb-3">
                      SELECTED SYSTEM
                    </p>

                    <h3 className="text-3xl font-bold">
                      {activeTypeData.title}
                    </h3>
                  </div>

                  <div className="rounded-2xl bg-cyan-500/10 border border-cyan-500/20 px-5 py-3">
                    <p className="text-sm text-gray-500">
                      Duration
                    </p>

                    <p className="font-semibold">
                      {activeTypeData.duration}
                    </p>
                  </div>
                </div>

                <p className="text-gray-300 leading-8 mb-7">
                  {activeTypeData.description}
                </p>

                <div className="grid md:grid-cols-2 gap-5">
                  <DetailBox
                    label="Capacity"
                    value={activeTypeData.capacity}
                  />

                  <DetailBox
                    label="Example"
                    value={activeTypeData.example}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-8 md:px-16 py-24">
          <div className="max-w-6xl mx-auto">
            <p className="text-purple-400 font-semibold mb-3">
              Strengthening Memory
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mb-12">
              What helps memories last?
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <LearningCard
                icon="↻"
                title="Spaced repetition"
                text="Review information across several days instead of cramming everything at once."
              />

              <LearningCard
                icon="☾"
                title="Sleep"
                text="Sleep supports the stabilization and reorganization of recently learned information."
              />

              <LearningCard
                icon="◎"
                title="Attention"
                text="Focused attention improves the quality of encoding."
              />

              <LearningCard
                icon="✦"
                title="Meaning"
                text="Information becomes easier to remember when it connects to something you already understand."
              />
            </div>
          </div>
        </section>

        <section className="px-8 md:px-16 py-24 bg-[#080d1b] border-y border-gray-800">
          <div className="max-w-5xl mx-auto">
            <p className="text-pink-400 font-semibold mb-3">
              Memory Match
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mb-5">
              Match the related concepts
            </h2>

            <p className="text-gray-400 mb-4">
              {gameMessage}
            </p>

            <p className="text-sm text-gray-500 mb-10">
              Matches completed: {matchedPairs.length} / 3
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
              {matchCards.map((card) => {
                const visible =
                  flippedCards.includes(card.id) ||
                  matchedPairs.includes(card.pair);

                return (
                  <button
                    key={card.id}
                    onClick={() =>
                      handleCardClick(card.id, card.pair)
                    }
                    className={`min-h-36 rounded-2xl border p-5 transition duration-300 ${
                      matchedPairs.includes(card.pair)
                        ? "border-green-500 bg-green-500/10"
                        : visible
                        ? "border-pink-500 bg-pink-500/10"
                        : "border-gray-700 bg-[#0B1120] hover:border-pink-500"
                    }`}
                  >
                    {visible ? (
                      <span className="font-semibold leading-6">
                        {card.text}
                      </span>
                    ) : (
                      <span className="text-3xl text-pink-400">
                        ?
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <button
              onClick={resetGame}
              className="mt-8 border border-gray-700 hover:border-gray-500 px-6 py-3 rounded-xl transition"
            >
              Reset Game
            </button>

            {matchedPairs.length === 3 && (
              <div className="mt-8 rounded-2xl border border-green-500 bg-green-500/10 p-6">
                <h3 className="text-2xl font-bold mb-2">
                  You completed the memory game!
                </h3>

                <p className="text-gray-300">
                  You correctly matched the hippocampus, working
                  memory, and sleep with their functions.
                </p>
              </div>
            )}
          </div>
        </section>

        <section className="px-8 md:px-16 py-24">
          <div className="max-w-5xl mx-auto">
            <p className="text-purple-400 font-semibold mb-3">
              Quick Check
            </p>

            <h2 className="text-4xl font-bold mb-5">
              Which structure is especially important for forming new
              declarative memories?
            </h2>

            <div className="grid md:grid-cols-2 gap-5 mt-10">
              <QuizChoice
                text="Hippocampus"
                selected={quizAnswer === "correct"}
                onClick={() => setQuizAnswer("correct")}
              />

              <QuizChoice
                text="Medulla"
                selected={quizAnswer === "medulla"}
                onClick={() => setQuizAnswer("medulla")}
              />

              <QuizChoice
                text="Spinal cord"
                selected={quizAnswer === "spinal"}
                onClick={() => setQuizAnswer("spinal")}
              />

              <QuizChoice
                text="Pituitary gland"
                selected={quizAnswer === "pituitary"}
                onClick={() => setQuizAnswer("pituitary")}
              />
            </div>

            {quizAnswer && (
              <div
                className={`mt-7 rounded-2xl border p-6 ${
                  quizAnswer === "correct"
                    ? "border-green-500 bg-green-500/10"
                    : "border-red-500 bg-red-500/10"
                }`}
              >
                <h3 className="text-xl font-bold mb-2">
                  {quizAnswer === "correct"
                    ? "Correct"
                    : "Not quite"}
                </h3>

                <p className="text-gray-300">
                  The hippocampus is especially important for forming
                  new declarative memories, such as facts and personal
                  experiences.
                </p>
              </div>
            )}
          </div>
        </section>

        <section className="px-8 md:px-16 py-20 bg-[#080d1b] border-t border-gray-800">
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <p className="text-cyan-400 font-semibold mb-3">
                Next Module
              </p>

              <h2 className="text-3xl font-bold mb-3">
                Explore Dopamine
              </h2>

              <p className="text-gray-400">
                Learn how dopamine supports motivation, reward
                prediction, movement, and learning.
              </p>
            </div>

            <a
              href="/dopamine"
              className="bg-cyan-600 hover:bg-cyan-500 px-7 py-4 rounded-xl font-semibold transition"
            >
              Open Dopamine Module →
            </a>
          </div>
        </section>
      </main>
    </>
  );
}

function MemoryBrainVisual() {
  return (
    <div className="relative min-h-[470px] rounded-3xl border border-gray-800 bg-[#0B1120] overflow-hidden flex items-center justify-center">
      <div className="absolute w-80 h-80 rounded-full bg-purple-500/20 blur-[100px]" />

      <div className="relative w-[330px] h-[260px]">
        <div className="absolute inset-0 rounded-[45%_55%_48%_52%] border-4 border-purple-400 shadow-[0_0_45px_rgba(192,132,252,0.35)]" />

        <div className="absolute top-12 left-12 w-20 h-20 rounded-full border-2 border-blue-400 animate-pulse" />

        <div className="absolute top-24 right-14 w-16 h-16 rounded-full border-2 border-cyan-400 animate-pulse" />

        <div className="absolute bottom-12 left-28 w-24 h-10 rounded-full border-4 border-pink-400 rotate-12 shadow-[0_0_30px_rgba(244,114,182,0.7)]" />

        <div className="absolute top-20 left-28 w-3 h-3 bg-purple-300 rounded-full shadow-[0_0_20px_white]" />
        <div className="absolute top-32 left-20 w-3 h-3 bg-blue-300 rounded-full shadow-[0_0_20px_white]" />
        <div className="absolute top-16 right-28 w-3 h-3 bg-cyan-300 rounded-full shadow-[0_0_20px_white]" />

        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 330 260"
        >
          <path
            d="M90 90 C140 40, 200 50, 240 100"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-purple-400/50"
          />

          <path
            d="M80 150 C130 190, 190 190, 245 135"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-blue-400/50"
          />
        </svg>
      </div>

      <div className="absolute bottom-7 left-7">
        <p className="text-purple-400 font-semibold">
          Interactive brain network
        </p>

        <p className="text-gray-500 text-sm mt-1">
          Visual placeholder — we can replace this later.
        </p>
      </div>
    </div>
  );
}

function HippocampusVisual() {
  return (
    <div className="relative min-h-[480px] rounded-3xl border border-gray-800 bg-[#0B1120] overflow-hidden flex items-center justify-center">
      <div className="absolute w-72 h-72 rounded-full bg-pink-500/20 blur-[100px]" />

      <div className="relative">
        <div className="w-80 h-60 rounded-[48%_52%_42%_58%] border-4 border-purple-400 shadow-[0_0_50px_rgba(192,132,252,0.35)] rotate-[-7deg]" />

        <button
          className="absolute left-24 top-28 w-32 h-14 rounded-full border-4 border-pink-400 bg-pink-500/10 rotate-12 shadow-[0_0_35px_rgba(244,114,182,0.7)] hover:scale-110 transition"
          title="Hippocampus"
        >
          <span className="text-sm font-semibold">
            Hippocampus
          </span>
        </button>
      </div>

      <p className="absolute bottom-8 text-gray-500 text-sm">
        Hover over the highlighted structure.
      </p>
    </div>
  );
}

function StageButton({
  number,
  title,
  active,
  onClick,
}: {
  number: string;
  title: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-36 h-36 rounded-full border flex flex-col items-center justify-center transition duration-300 ${
        active
          ? "border-purple-400 bg-purple-500/20 scale-110 shadow-[0_0_35px_rgba(192,132,252,0.45)]"
          : "border-gray-700 bg-black/20 hover:border-purple-400"
      }`}
    >
      <span className="text-purple-400 font-bold mb-2">
        {number}
      </span>

      <span className="font-semibold">{title}</span>
    </button>
  );
}

function ProcessArrow() {
  return (
    <span className="text-purple-400 text-3xl rotate-90 md:rotate-0">
      →
    </span>
  );
}

function TypeButton({
  title,
  active,
  onClick,
}: {
  title: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left rounded-2xl border px-6 py-5 transition ${
        active
          ? "border-cyan-500 bg-cyan-500/10"
          : "border-gray-800 bg-[#0B1120] hover:border-gray-600"
      }`}
    >
      <span className="font-semibold">{title}</span>
    </button>
  );
}

function DetailBox({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-gray-800 bg-black/20 p-5">
      <p className="text-gray-500 text-sm mb-2">{label}</p>
      <p className="text-gray-300 leading-7">{value}</p>
    </div>
  );
}

function FactRow({
  number,
  text,
}: {
  number: string;
  text: string;
}) {
  return (
    <div className="flex gap-5 rounded-2xl border border-gray-800 bg-[#0B1120] p-5">
      <span className="text-purple-400 font-bold">
        {number}
      </span>

      <p className="text-gray-300">{text}</p>
    </div>
  );
}

function LearningCard({
  icon,
  title,
  text,
}: {
  icon: string;
  title: string;
  text: string;
}) {
  return (
    <article className="rounded-3xl border border-gray-800 bg-[#0B1120] p-7 hover:border-purple-500 hover:-translate-y-1 transition">
      <div className="w-14 h-14 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-2xl text-purple-400 mb-6">
        {icon}
      </div>

      <h3 className="text-xl font-bold mb-3">{title}</h3>

      <p className="text-gray-400 leading-7">{text}</p>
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
      className={`text-left rounded-2xl border p-6 transition ${
        selected
          ? "border-purple-500 bg-purple-500/10"
          : "border-gray-800 bg-[#0B1120] hover:border-gray-600"
      }`}
    >
      {text}
    </button>
  );
}