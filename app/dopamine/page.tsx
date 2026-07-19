"use client";

import { useState } from "react";
import Navbar from "../../components/Navbar";

type DopamineTopic =
  | "motivation"
  | "learning"
  | "movement"
  | "attention";

type PathwayName =
  | "mesolimbic"
  | "mesocortical"
  | "nigrostriatal"
  | "tuberoinfundibular";

const dopamineTopics: Record<
  DopamineTopic,
  {
    title: string;
    label: string;
    description: string;
    example: string;
  }
> = {
  motivation: {
    title: "Motivation",
    label: "Why something feels worth pursuing",
    description:
      "Dopamine helps the brain estimate whether an action, goal, or experience may be worth the effort.",
    example:
      "Seeing progress toward a goal can encourage you to continue working, even before you receive the final reward.",
  },

  learning: {
    title: "Reward-Based Learning",
    label: "Learning from outcomes",
    description:
      "Dopamine activity can change when an outcome is better or worse than expected. This helps the brain update future behavior.",
    example:
      "After discovering that a study technique works well, you become more likely to use it again.",
  },

  movement: {
    title: "Movement",
    label: "Supporting controlled movement",
    description:
      "Dopamine signaling within motor pathways helps the brain initiate and regulate movement.",
    example:
      "Loss of dopamine-producing neurons in the substantia nigra contributes to movement symptoms in Parkinson’s disease.",
  },

  attention: {
    title: "Attention",
    label: "Prioritizing important information",
    description:
      "Dopamine helps influence which goals, signals, and environmental information receive attention.",
    example:
      "An approaching deadline can make a task suddenly feel more important and easier to focus on.",
  },
};

const pathways: Record<
  PathwayName,
  {
    title: string;
    route: string;
    function: string;
    clinical: string;
  }
> = {
  mesolimbic: {
    title: "Mesolimbic Pathway",
    route: "Ventral tegmental area → nucleus accumbens",
    function:
      "Supports motivation, reinforcement, reward prediction, and learning.",
    clinical:
      "Dysregulated signaling in this pathway is associated with addiction and some psychotic symptoms.",
  },

  mesocortical: {
    title: "Mesocortical Pathway",
    route: "Ventral tegmental area → prefrontal cortex",
    function:
      "Supports attention, working memory, planning, and executive function.",
    clinical:
      "Changes in this pathway may affect cognition, motivation, and emotional regulation.",
  },

  nigrostriatal: {
    title: "Nigrostriatal Pathway",
    route: "Substantia nigra → dorsal striatum",
    function:
      "Supports movement initiation, movement control, and habit learning.",
    clinical:
      "Degeneration of dopamine-producing neurons in this pathway is central to Parkinson’s disease.",
  },

  tuberoinfundibular: {
    title: "Tuberoinfundibular Pathway",
    route: "Hypothalamus → pituitary system",
    function:
      "Dopamine in this pathway helps regulate prolactin release.",
    clinical:
      "Blocking dopamine receptors in this pathway can increase prolactin levels.",
  },
};

const healthyRewards = [
  {
    title: "Completing a Goal",
    description:
      "Progress can reinforce actions that move you toward an important result.",
  },
  {
    title: "Exercise",
    description:
      "Movement can influence dopamine and several other signaling systems.",
  },
  {
    title: "Learning Something New",
    description:
      "Curiosity and successful problem-solving can make learning feel rewarding.",
  },
  {
    title: "Social Connection",
    description:
      "Positive social experiences engage several reward and bonding systems.",
  },
];

export default function DopaminePage() {
  const [activeTopic, setActiveTopic] =
    useState<DopamineTopic>("motivation");

  const [activePathway, setActivePathway] =
    useState<PathwayName>("mesolimbic");

  const [predictionStep, setPredictionStep] = useState(0);

  const [quizAnswer, setQuizAnswer] = useState<string | null>(null);

  const [challengeScore, setChallengeScore] = useState(0);
  const [challengeMessage, setChallengeMessage] = useState(
    "Choose the response that best supports a healthy learning loop."
  );

  const topic = dopamineTopics[activeTopic];
  const pathway = pathways[activePathway];

  function answerChallenge(correct: boolean) {
    if (correct) {
      setChallengeScore((current) => current + 1);
      setChallengeMessage(
        "Good choice. Small, repeatable progress can reinforce a useful behavior."
      );
    } else {
      setChallengeMessage(
        "That may create a short-term reward, but it does not build the strongest long-term learning loop."
      );
    }
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen overflow-hidden bg-[#050816] text-white">
        <section className="relative px-8 pb-24 pt-20 md:px-16">
          <div className="absolute right-0 top-10 h-96 w-96 rounded-full bg-cyan-500/15 blur-[140px]" />

          <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-blue-500/10 blur-[130px]" />

          <div className="relative z-10 mx-auto max-w-6xl">
            <a
              href="/"
              className="text-cyan-400 transition hover:text-cyan-300"
            >
              ← Back to modules
            </a>

            <div className="mt-12 grid items-center gap-14 lg:grid-cols-2">
              <div>
                <p className="mb-4 font-semibold text-cyan-400">
                  Interactive Module 03
                </p>

                <h1 className="mb-6 text-5xl font-bold leading-tight md:text-7xl">
                  Dopamine is more than a{" "}
                  <span className="text-cyan-400">
                    pleasure chemical.
                  </span>
                </h1>

                <p className="mb-9 max-w-2xl text-lg leading-8 text-gray-400 md:text-xl">
                  Explore how dopamine influences motivation, learning,
                  movement, attention, and reward prediction.
                </p>

                <button
                  onClick={() =>
                    document
                      .getElementById("dopamine-jobs")
                      ?.scrollIntoView({
                        behavior: "smooth",
                      })
                  }
                  className="rounded-xl bg-cyan-600 px-8 py-4 font-semibold transition hover:bg-cyan-500"
                >
                  Start Exploring →
                </button>
              </div>

              <DopamineHeroVisual />
            </div>
          </div>
        </section>

        <section
          id="dopamine-jobs"
          className="scroll-mt-24 border-y border-gray-800 bg-[#080d1b] px-8 py-24 md:px-16"
        >
          <div className="mx-auto max-w-6xl">
            <p className="mb-3 font-semibold text-cyan-400">
              What Dopamine Does
            </p>

            <h2 className="mb-5 text-4xl font-bold md:text-5xl">
              Click a function to explore it
            </h2>

            <p className="mb-12 max-w-3xl text-lg leading-8 text-gray-400">
              Dopamine participates in several brain systems. Its role
              depends on where it is released and which pathway is active.
            </p>

            <div className="grid gap-10 lg:grid-cols-[0.65fr_1.35fr]">
              <div className="space-y-4">
                {(Object.keys(dopamineTopics) as DopamineTopic[]).map(
                  (topicName) => (
                    <TopicButton
                      key={topicName}
                      title={dopamineTopics[topicName].title}
                      active={activeTopic === topicName}
                      onClick={() => setActiveTopic(topicName)}
                    />
                  )
                )}
              </div>

              <div className="relative overflow-hidden rounded-3xl border border-cyan-500/30 bg-[#0B1120] p-8 md:p-10">
                <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-cyan-500/10 blur-[80px]" />

                <div className="relative z-10">
                  <p className="mb-3 text-sm font-semibold text-cyan-400">
                    SELECTED FUNCTION
                  </p>

                  <h3 className="mb-2 text-3xl font-bold">
                    {topic.title}
                  </h3>

                  <p className="mb-7 text-cyan-200">
                    {topic.label}
                  </p>

                  <p className="mb-8 text-lg leading-8 text-gray-300">
                    {topic.description}
                  </p>

                  <div className="rounded-2xl border border-white/10 bg-black/20 p-6">
                    <p className="mb-2 font-semibold">
                      Real-life example
                    </p>

                    <p className="leading-7 text-gray-400">
                      {topic.example}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-8 py-24 md:px-16">
          <div className="mx-auto max-w-6xl">
            <p className="mb-3 font-semibold text-blue-400">
              Reward Prediction
            </p>

            <h2 className="mb-5 text-4xl font-bold md:text-5xl">
              The brain compares expectations with outcomes
            </h2>

            <p className="mb-12 max-w-3xl text-lg leading-8 text-gray-400">
              Dopamine signals are involved in reward prediction errors:
              the difference between what the brain expected and what
              actually happened.
            </p>

            <div className="grid items-start gap-10 lg:grid-cols-[1.2fr_0.8fr]">
              <RewardPredictionVisual step={predictionStep} />

              <div className="rounded-3xl border border-gray-800 bg-[#0B1120] p-8">
                <p className="mb-5 text-sm text-gray-500">
                  SELECT AN OUTCOME
                </p>

                <div className="space-y-4">
                  <PredictionButton
                    title="Better than expected"
                    subtitle="Positive prediction error"
                    active={predictionStep === 1}
                    onClick={() => setPredictionStep(1)}
                  />

                  <PredictionButton
                    title="Exactly as expected"
                    subtitle="Little or no prediction error"
                    active={predictionStep === 2}
                    onClick={() => setPredictionStep(2)}
                  />

                  <PredictionButton
                    title="Worse than expected"
                    subtitle="Negative prediction error"
                    active={predictionStep === 3}
                    onClick={() => setPredictionStep(3)}
                  />
                </div>

                <div className="mt-7 rounded-2xl bg-cyan-500/10 p-5">
                  <p className="leading-7 text-gray-300">
                    {predictionStep === 0 &&
                      "Choose an outcome to see how the learning signal changes."}

                    {predictionStep === 1 &&
                      "The outcome was better than predicted. The brain may strengthen the behaviors and cues connected to it."}

                    {predictionStep === 2 &&
                      "The outcome matched the prediction. There is less new information for the brain to learn from."}

                    {predictionStep === 3 &&
                      "The outcome was worse than predicted. The brain may reduce its expectation or change future behavior."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-gray-800 bg-[#080d1b] px-8 py-24 md:px-16">
          <div className="mx-auto max-w-6xl">
            <p className="mb-3 font-semibold text-purple-400">
              Dopamine Pathways
            </p>

            <h2 className="mb-5 text-4xl font-bold md:text-5xl">
              One chemical, different circuits
            </h2>

            <p className="mb-12 max-w-3xl text-lg leading-8 text-gray-400">
              Click each pathway to see where it travels and what it
              helps control.
            </p>

            <div className="grid gap-10 lg:grid-cols-2">
              <DopaminePathwayVisual
                activePathway={activePathway}
                onSelect={setActivePathway}
              />

              <div className="rounded-3xl border border-purple-500/30 bg-[#0B1120] p-8">
                <p className="mb-3 text-sm font-semibold text-purple-400">
                  ACTIVE PATHWAY
                </p>

                <h3 className="mb-4 text-3xl font-bold">
                  {pathway.title}
                </h3>

                <div className="mb-6 rounded-2xl border border-purple-500/20 bg-purple-500/10 p-5">
                  <p className="mb-2 text-sm text-purple-300">
                    Route
                  </p>

                  <p className="font-semibold">{pathway.route}</p>
                </div>

                <h4 className="mb-2 text-lg font-bold">
                  Main function
                </h4>

                <p className="mb-7 leading-7 text-gray-400">
                  {pathway.function}
                </p>

                <h4 className="mb-2 text-lg font-bold">
                  Clinical connection
                </h4>

                <p className="leading-7 text-gray-400">
                  {pathway.clinical}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="px-8 py-24 md:px-16">
          <div className="mx-auto max-w-6xl">
            <p className="mb-3 font-semibold text-green-400">
              Healthy Reward Loops
            </p>

            <h2 className="mb-5 text-4xl font-bold md:text-5xl">
              Motivation grows through progress
            </h2>

            <p className="mb-12 max-w-3xl text-lg leading-8 text-gray-400">
              Dopamine does not simply appear after a reward. Cues,
              expectations, effort, learning, and progress can all influence
              dopamine-related circuits.
            </p>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {healthyRewards.map((reward, index) => (
                <RewardCard
                  key={reward.title}
                  number={String(index + 1).padStart(2, "0")}
                  title={reward.title}
                  description={reward.description}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-gray-800 bg-[#080d1b] px-8 py-24 md:px-16">
          <div className="mx-auto max-w-5xl">
            <p className="mb-3 font-semibold text-orange-400">
              Build a Better Reward Loop
            </p>

            <h2 className="mb-5 text-4xl font-bold md:text-5xl">
              You need to study a difficult chapter
            </h2>

            <p className="mb-3 text-gray-400">
              {challengeMessage}
            </p>

            <p className="mb-10 text-sm text-gray-500">
              Helpful choices selected: {challengeScore}
            </p>

            <div className="grid gap-5 md:grid-cols-2">
              <ChallengeButton
                title="Study for 25 focused minutes"
                text="Then take a short planned break."
                onClick={() => answerChallenge(true)}
              />

              <ChallengeButton
                title="Wait until motivation feels perfect"
                text="Do nothing until studying feels easy."
                onClick={() => answerChallenge(false)}
              />

              <ChallengeButton
                title="Break the chapter into smaller goals"
                text="Track each completed section."
                onClick={() => answerChallenge(true)}
              />

              <ChallengeButton
                title="Use constant distractions as rewards"
                text="Check social media every few minutes."
                onClick={() => answerChallenge(false)}
              />
            </div>

            <button
              onClick={() => {
                setChallengeScore(0);
                setChallengeMessage(
                  "Choose the response that best supports a healthy learning loop."
                );
              }}
              className="mt-8 rounded-xl border border-gray-700 px-6 py-3 transition hover:border-gray-500"
            >
              Reset Challenge
            </button>
          </div>
        </section>

        <section className="px-8 py-24 md:px-16">
          <div className="mx-auto max-w-5xl">
            <p className="mb-3 font-semibold text-cyan-400">
              Quick Check
            </p>

            <h2 className="mb-5 text-4xl font-bold">
              What does a dopamine reward prediction error help the
              brain do?
            </h2>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              <QuizChoice
                text="Compare expected and actual outcomes"
                selected={quizAnswer === "correct"}
                onClick={() => setQuizAnswer("correct")}
              />

              <QuizChoice
                text="Store every memory permanently"
                selected={quizAnswer === "memory"}
                onClick={() => setQuizAnswer("memory")}
              />

              <QuizChoice
                text="Stop all inhibitory signals"
                selected={quizAnswer === "inhibitory"}
                onClick={() => setQuizAnswer("inhibitory")}
              />

              <QuizChoice
                text="Control the entire brain by itself"
                selected={quizAnswer === "entire"}
                onClick={() => setQuizAnswer("entire")}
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
                <h3 className="mb-2 text-xl font-bold">
                  {quizAnswer === "correct"
                    ? "Correct"
                    : "Not quite"}
                </h3>

                <p className="text-gray-300">
                  Reward prediction errors help the brain compare what
                  it expected with what actually occurred. This supports
                  learning and updates future behavior.
                </p>
              </div>
            )}
          </div>
        </section>

        <section className="border-t border-gray-800 bg-[#080d1b] px-8 py-20 md:px-16">
          <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div>
              <p className="mb-3 font-semibold text-indigo-400">
                Next Module
              </p>

              <h2 className="mb-3 text-3xl font-bold">
                Explore Sleep
              </h2>

              <p className="text-gray-400">
                Learn how sleep stages support memory, restoration, and
                brain function.
              </p>
            </div>

            <a
              href="/sleep"
              className="rounded-xl bg-indigo-600 px-7 py-4 font-semibold transition hover:bg-indigo-500"
            >
              Open Sleep Module →
            </a>
          </div>
        </section>
      </main>
    </>
  );
}

function DopamineHeroVisual() {
  const particles = [
    { left: "18%", top: "25%", delay: "0s" },
    { left: "32%", top: "48%", delay: "0.4s" },
    { left: "48%", top: "32%", delay: "0.8s" },
    { left: "62%", top: "55%", delay: "1.2s" },
    { left: "76%", top: "35%", delay: "1.6s" },
    { left: "55%", top: "72%", delay: "2s" },
  ];

  return (
    <div className="relative flex min-h-[490px] items-center justify-center overflow-hidden rounded-3xl border border-gray-800 bg-[#0B1120]">
      <div className="absolute h-80 w-80 rounded-full bg-cyan-500/15 blur-[100px]" />

      <svg
        viewBox="0 0 600 440"
        className="relative z-10 h-full w-full"
        aria-label="Animated dopamine neuron illustration"
      >
        <circle
          cx="150"
          cy="220"
          r="64"
          fill="rgba(34,211,238,0.12)"
          stroke="rgb(34,211,238)"
          strokeWidth="5"
        />

        <circle
          cx="150"
          cy="220"
          r="25"
          fill="rgba(59,130,246,0.25)"
          stroke="rgb(96,165,250)"
          strokeWidth="3"
        />

        <path
          d="M210 220 C290 180, 330 250, 405 210 S500 175, 565 205"
          fill="none"
          stroke="rgb(34,211,238)"
          strokeWidth="9"
          strokeLinecap="round"
        />

        <path
          d="M95 175 C45 130, 25 100, 20 60"
          fill="none"
          stroke="rgb(96,165,250)"
          strokeWidth="5"
          strokeLinecap="round"
        />

        <path
          d="M95 255 C45 300, 30 345, 45 395"
          fill="none"
          stroke="rgb(96,165,250)"
          strokeWidth="5"
          strokeLinecap="round"
        />

        <path
          d="M135 155 C125 95, 145 55, 180 20"
          fill="none"
          stroke="rgb(96,165,250)"
          strokeWidth="5"
          strokeLinecap="round"
        />

        <path
          d="M140 285 C140 340, 170 385, 210 420"
          fill="none"
          stroke="rgb(96,165,250)"
          strokeWidth="5"
          strokeLinecap="round"
        />

        <circle
          cx="565"
          cy="205"
          r="24"
          fill="rgba(244,114,182,0.2)"
          stroke="rgb(244,114,182)"
          strokeWidth="4"
        />

        <circle cx="535" cy="175" r="7" fill="rgb(250,204,21)" />
        <circle cx="550" cy="225" r="7" fill="rgb(250,204,21)" />
        <circle cx="580" cy="170" r="7" fill="rgb(250,204,21)" />
        <circle cx="590" cy="230" r="7" fill="rgb(250,204,21)" />
      </svg>

      {particles.map((particle, index) => (
        <span
          key={index}
          className="absolute h-3 w-3 animate-pulse rounded-full bg-yellow-300 shadow-[0_0_20px_rgba(253,224,71,1)]"
          style={{
            left: particle.left,
            top: particle.top,
            animationDelay: particle.delay,
          }}
        />
      ))}

      <div className="absolute bottom-7 left-7">
        <p className="font-semibold text-cyan-400">
          Dopamine neuron network
        </p>

        <p className="mt-1 text-sm text-gray-500">
          Animated visual placeholder
        </p>
      </div>
    </div>
  );
}

function RewardPredictionVisual({ step }: { step: number }) {
  const barHeight =
    step === 1 ? "85%" : step === 2 ? "50%" : step === 3 ? "20%" : "40%";

  return (
    <div className="rounded-3xl border border-gray-800 bg-[#0B1120] p-8 md:p-10">
      <div className="mb-10 flex items-center justify-between">
        <div>
          <p className="mb-2 text-sm text-gray-500">
            DOPAMINE LEARNING SIGNAL
          </p>

          <h3 className="text-3xl font-bold">
            Expected vs. actual outcome
          </h3>
        </div>

        <div className="h-4 w-4 animate-pulse rounded-full bg-cyan-400 shadow-[0_0_25px_rgba(34,211,238,1)]" />
      </div>

      <div className="grid min-h-[310px] grid-cols-3 items-end gap-7 border-b border-l border-gray-700 px-6 pb-4">
        <SignalBar
          title="Expected"
          height="50%"
          label="Prediction"
        />

        <SignalBar
          title="Actual"
          height={barHeight}
          label={
            step === 1
              ? "Better"
              : step === 2
              ? "Equal"
              : step === 3
              ? "Worse"
              : "Choose"
          }
        />

        <SignalBar
          title="Learning"
          height={
            step === 1
              ? "75%"
              : step === 2
              ? "15%"
              : step === 3
              ? "55%"
              : "25%"
          }
          label="Update"
        />
      </div>

      <p className="mt-6 text-center text-sm text-gray-500">
        Simplified conceptual visualization
      </p>
    </div>
  );
}

function SignalBar({
  title,
  height,
  label,
}: {
  title: string;
  height: string;
  label: string;
}) {
  return (
    <div className="flex h-64 flex-col items-center justify-end">
      <p className="mb-3 text-sm text-gray-400">{label}</p>

      <div
        className="w-full max-w-24 rounded-t-2xl bg-gradient-to-t from-blue-600 to-cyan-300 shadow-[0_0_30px_rgba(34,211,238,0.25)] transition-all duration-500"
        style={{ height }}
      />

      <p className="mt-4 font-semibold">{title}</p>
    </div>
  );
}

function DopaminePathwayVisual({
  activePathway,
  onSelect,
}: {
  activePathway: PathwayName;
  onSelect: (pathway: PathwayName) => void;
}) {
  return (
    <div className="relative min-h-[570px] overflow-hidden rounded-3xl border border-gray-800 bg-[#0B1120] p-8">
      <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/10 blur-[100px]" />

      <svg
        viewBox="0 0 600 520"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <path
          d="M280 300 C240 220, 200 175, 135 115"
          fill="none"
          stroke={
            activePathway === "mesolimbic"
              ? "rgb(34,211,238)"
              : "rgba(107,114,128,0.35)"
          }
          strokeWidth="7"
          strokeLinecap="round"
        />

        <path
          d="M290 285 C330 205, 395 150, 470 105"
          fill="none"
          stroke={
            activePathway === "mesocortical"
              ? "rgb(168,85,247)"
              : "rgba(107,114,128,0.35)"
          }
          strokeWidth="7"
          strokeLinecap="round"
        />

        <path
          d="M300 310 C390 315, 445 335, 505 385"
          fill="none"
          stroke={
            activePathway === "nigrostriatal"
              ? "rgb(74,222,128)"
              : "rgba(107,114,128,0.35)"
          }
          strokeWidth="7"
          strokeLinecap="round"
        />

        <path
          d="M275 325 C230 365, 195 410, 155 460"
          fill="none"
          stroke={
            activePathway === "tuberoinfundibular"
              ? "rgb(251,146,60)"
              : "rgba(107,114,128,0.35)"
          }
          strokeWidth="7"
          strokeLinecap="round"
        />
      </svg>

      <div className="absolute left-[43%] top-[49%] flex h-24 w-24 items-center justify-center rounded-full border-4 border-yellow-300 bg-yellow-300/10 text-center text-xs font-bold shadow-[0_0_35px_rgba(253,224,71,0.4)]">
        Dopamine
        <br />
        Origins
      </div>

      <PathwayNode
        title="Mesolimbic"
        position="left-[7%] top-[10%]"
        color="border-cyan-400"
        active={activePathway === "mesolimbic"}
        onClick={() => onSelect("mesolimbic")}
      />

      <PathwayNode
        title="Mesocortical"
        position="right-[5%] top-[8%]"
        color="border-purple-400"
        active={activePathway === "mesocortical"}
        onClick={() => onSelect("mesocortical")}
      />

      <PathwayNode
        title="Nigrostriatal"
        position="right-[2%] bottom-[10%]"
        color="border-green-400"
        active={activePathway === "nigrostriatal"}
        onClick={() => onSelect("nigrostriatal")}
      />

      <PathwayNode
        title="Tuberoinfundibular"
        position="left-[4%] bottom-[6%]"
        color="border-orange-400"
        active={activePathway === "tuberoinfundibular"}
        onClick={() => onSelect("tuberoinfundibular")}
      />
    </div>
  );
}

function PathwayNode({
  title,
  position,
  color,
  active,
  onClick,
}: {
  title: string;
  position: string;
  color: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`absolute ${position} z-10 rounded-2xl border-2 ${color} px-4 py-4 text-sm font-semibold transition ${
        active
          ? "scale-110 bg-white/10 shadow-[0_0_30px_rgba(255,255,255,0.2)]"
          : "bg-[#050816] hover:scale-105"
      }`}
    >
      {title}
    </button>
  );
}

function TopicButton({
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
      className={`w-full rounded-2xl border px-6 py-5 text-left transition ${
        active
          ? "border-cyan-500 bg-cyan-500/10"
          : "border-gray-800 bg-[#0B1120] hover:border-gray-600"
      }`}
    >
      <span className="font-semibold">{title}</span>
    </button>
  );
}

function PredictionButton({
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
      className={`w-full rounded-2xl border p-5 text-left transition ${
        active
          ? "border-cyan-500 bg-cyan-500/10"
          : "border-gray-800 hover:border-gray-600"
      }`}
    >
      <p className="mb-1 font-semibold">{title}</p>
      <p className="text-sm text-gray-500">{subtitle}</p>
    </button>
  );
}

function RewardCard({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <article className="rounded-3xl border border-gray-800 bg-[#0B1120] p-7 transition hover:-translate-y-1 hover:border-green-500">
      <p className="mb-5 font-bold text-green-400">{number}</p>

      <h3 className="mb-3 text-xl font-bold">{title}</h3>

      <p className="leading-7 text-gray-400">{description}</p>
    </article>
  );
}

function ChallengeButton({
  title,
  text,
  onClick,
}: {
  title: string;
  text: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="rounded-2xl border border-gray-800 bg-[#0B1120] p-6 text-left transition hover:border-orange-400 hover:bg-orange-500/5"
    >
      <h3 className="mb-2 text-lg font-bold">{title}</h3>
      <p className="leading-6 text-gray-400">{text}</p>
    </button>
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
          ? "border-cyan-500 bg-cyan-500/10"
          : "border-gray-800 bg-[#0B1120] hover:border-gray-600"
      }`}
    >
      {text}
    </button>
  );
}