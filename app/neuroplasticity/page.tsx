"use client";

import { useRef, useState } from "react";
import Navbar from "../../components/Navbar";

type Topic =
  | "overview"
  | "neurotransmitters"
  | "cleft"
  | "receptors"
  | "pathway";

const topicData = {
  overview: {
    label: "Overview",
    title: "What is Neuroplasticity?",
    image: "/synapse-hero.png",
    description:
      "Neuroplasticity is the brain’s ability to change its structure and function through learning, repetition, experience, injury, and recovery.",
  },
  neurotransmitters: {
    label: "Neurotransmitters",
    title: "Chemical Messengers",
    image: "/neurotransmitters-zoom.png",
    description:
      "Neurotransmitters carry chemical signals between neurons. They affect learning, movement, attention, mood, sleep, and memory.",
  },
  cleft: {
    label: "Synaptic Cleft",
    title: "The Gap Between Neurons",
    image: "/synaptic-cleft-zoom.png",
    description:
      "The synaptic cleft is the tiny space between two neurons. Neurotransmitters cross this gap to continue the signal.",
  },
  receptors: {
    label: "Receptors",
    title: "How Neurons Receive Messages",
    image: "/synapse-hero.png",
    description:
      "Receptors sit on the receiving neuron. When a neurotransmitter binds to the correct receptor, it can excite or inhibit the neuron.",
  },
  pathway: {
    label: "Strengthened Pathway",
    title: "How Repetition Changes the Brain",
    image: "/synapse-hero.png",
    description:
      "Repeated activation can strengthen a neural pathway. This process helps explain learning, memory, habits, and skill development.",
  },
};

export default function NeuroplasticityPage() {
  const [activeTopic, setActiveTopic] = useState<Topic>("overview");
  const [quizAnswer, setQuizAnswer] = useState<string | null>(null);
  const lessonRef = useRef<HTMLElement | null>(null);

  function selectTopic(topic: Topic) {
    setActiveTopic(topic);

    window.setTimeout(() => {
      lessonRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  }

  const active = topicData[activeTopic];

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#050816] text-white">
        <section className="px-8 md:px-16 pt-20 pb-12">
          <a
            href="/"
            className="text-blue-400 hover:text-blue-300 transition"
          >
            ← Back to modules
          </a>

          <div className="max-w-4xl mt-10">
            <p className="text-blue-400 font-semibold mb-4">
              Interactive Module 01
            </p>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              Neuroplasticity
            </h1>

            <p className="text-gray-400 text-lg md:text-xl leading-8">
              Explore how neurons communicate, how connections become stronger,
              and how experience can physically change the brain.
            </p>
          </div>
        </section>

        <section className="px-8 md:px-16 pb-24">
          <div className="grid lg:grid-cols-[1.4fr_0.6fr] gap-10 items-start">
            <div className="relative min-h-[620px] rounded-3xl overflow-hidden border border-gray-800 bg-[#0B1120]">
              <div className="absolute inset-0 bg-blue-500/10" />

              <img
                src={active.image}
                alt={active.title}
                className="absolute inset-0 w-full h-full object-cover opacity-90 transition duration-500"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-transparent to-transparent" />

              <Hotspot
                label="Neurotransmitters"
                className="top-[31%] left-[27%]"
                color="bg-orange-400"
                onClick={() => selectTopic("neurotransmitters")}
              />

              <Hotspot
                label="Synaptic Cleft"
                className="top-[46%] left-[49%]"
                color="bg-purple-400"
                onClick={() => selectTopic("cleft")}
              />

              <Hotspot
                label="Receptors"
                className="top-[54%] right-[20%]"
                color="bg-cyan-400"
                onClick={() => selectTopic("receptors")}
              />

              <Hotspot
                label="Strengthened Pathway"
                className="bottom-[22%] left-[41%]"
                color="bg-green-400"
                onClick={() => selectTopic("pathway")}
              />

              <div className="absolute left-8 right-8 bottom-8">
                <p className="text-blue-300 font-semibold mb-2">
                  Click a glowing point
                </p>

                <h2 className="text-3xl md:text-4xl font-bold mb-3">
                  Explore the synapse
                </h2>

                <p className="text-gray-300 max-w-xl">
                  Each hotspot reveals a different part of neural communication.
                </p>
              </div>
            </div>

            <aside className="rounded-3xl border border-gray-800 bg-[#0B1120] p-7 lg:sticky lg:top-24">
              <p className="text-gray-500 text-sm mb-4">CURRENT VIEW</p>

              <h2 className="text-3xl font-bold mb-4">{active.title}</h2>

              <p className="text-gray-400 leading-7 mb-7">
                {active.description}
              </p>

              <div className="space-y-3">
                {(Object.keys(topicData) as Topic[]).map((topic) => {
                  const selected = activeTopic === topic;

                  return (
                    <button
                      key={topic}
                      onClick={() => selectTopic(topic)}
                      className={`w-full text-left px-4 py-3 rounded-xl border transition ${
                        selected
                          ? "border-blue-500 bg-blue-500/10"
                          : "border-gray-800 hover:border-gray-600"
                      }`}
                    >
                      {topicData[topic].label}
                    </button>
                  );
                })}
              </div>
            </aside>
          </div>
        </section>

        <section
          ref={lessonRef}
          className="scroll-mt-24 px-8 md:px-16 py-24 border-t border-gray-800 bg-[#080d1b]"
        >
          <div className="max-w-6xl mx-auto">
            <p className="text-blue-400 font-semibold mb-3">
              {active.label}
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mb-5">
              {active.title}
            </h2>

            <p className="text-gray-400 text-lg leading-8 max-w-3xl mb-14">
              {active.description}
            </p>

            {activeTopic === "overview" && <OverviewLesson />}
            {activeTopic === "neurotransmitters" && (
              <NeurotransmitterLesson />
            )}
            {activeTopic === "cleft" && <CleftLesson />}
            {activeTopic === "receptors" && <ReceptorLesson />}
            {activeTopic === "pathway" && <PathwayLesson />}
          </div>
        </section>

        <section className="px-8 md:px-16 py-24">
          <div className="max-w-5xl mx-auto">
            <p className="text-purple-400 font-semibold mb-3">
              Quick Check
            </p>

            <h2 className="text-4xl font-bold mb-5">
              What makes a neural pathway stronger?
            </h2>

            <p className="text-gray-400 mb-8">
              Choose the best answer.
            </p>

            <div className="grid md:grid-cols-2 gap-5">
              <QuizButton
                text="Repeated activation of the same pathway"
                selected={quizAnswer === "correct"}
                onClick={() => setQuizAnswer("correct")}
              />

              <QuizButton
                text="The brain stopping all chemical signals"
                selected={quizAnswer === "wrong1"}
                onClick={() => setQuizAnswer("wrong1")}
              />

              <QuizButton
                text="A neuron becoming physically larger every time"
                selected={quizAnswer === "wrong2"}
                onClick={() => setQuizAnswer("wrong2")}
              />

              <QuizButton
                text="Removing every receptor from the neuron"
                selected={quizAnswer === "wrong3"}
                onClick={() => setQuizAnswer("wrong3")}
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
                  {quizAnswer === "correct"
                    ? "Repeated activation can strengthen synaptic connections. This supports learning, memory, habits, and long-term potentiation."
                    : "The strongest answer is repeated activation of the same pathway. Repetition helps make communication between neurons more efficient."}
                </p>
              </div>
            )}
          </div>
        </section>

        <section className="px-8 md:px-16 py-20 bg-[#080d1b] border-t border-gray-800">
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <p className="text-blue-400 font-semibold mb-3">
                Next Module
              </p>

              <h2 className="text-3xl font-bold mb-3">
                Explore Memory
              </h2>

              <p className="text-gray-400">
                Learn how the brain forms, stores, and retrieves information.
              </p>
            </div>

            <a
              href="/memory"
              className="bg-blue-600 hover:bg-blue-500 px-7 py-4 rounded-xl font-semibold transition"
            >
              Open Memory Module →
            </a>
          </div>
        </section>
      </main>
    </>
  );
}

function Hotspot({
  label,
  className,
  color,
  onClick,
}: {
  label: string;
  className: string;
  color: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`absolute ${className} group z-20`}
      aria-label={label}
    >
      <span
        className={`block w-7 h-7 rounded-full ${color} animate-pulse shadow-[0_0_28px_rgba(255,255,255,0.9)] group-hover:scale-150 transition`}
      />

      <span className="absolute left-10 top-[-5px] whitespace-nowrap bg-[#050816]/95 border border-white/20 px-3 py-2 rounded-lg text-sm opacity-0 group-hover:opacity-100 transition">
        {label}
      </span>
    </button>
  );
}

function OverviewLesson() {
  return (
    <div className="grid md:grid-cols-2 gap-7">
      <InfoCard
        number="01"
        title="The brain can change"
        text="Neural connections can become stronger, weaker, or reorganized based on experience."
      />

      <InfoCard
        number="02"
        title="Repetition matters"
        text="Repeated use of a pathway can make signaling faster and more efficient."
      />

      <InfoCard
        number="03"
        title="Learning changes networks"
        text="Learning a skill activates groups of neurons and gradually improves communication between them."
      />

      <InfoCard
        number="04"
        title="Recovery is possible"
        text="After injury, the brain may reorganize functions by recruiting nearby or connected regions."
      />
    </div>
  );
}

function NeurotransmitterLesson() {
  return (
    <div className="space-y-8">
      <div className="grid md:grid-cols-2 gap-7">
        <InfoCard
          number="01"
          title="Stored in vesicles"
          text="Neurotransmitters are stored in small sacs called synaptic vesicles inside the axon terminal."
        />

        <InfoCard
          number="02"
          title="Released by an action potential"
          text="When an electrical signal reaches the axon terminal, vesicles release neurotransmitters into the synaptic cleft."
        />

        <InfoCard
          number="03"
          title="Different chemicals, different roles"
          text="Dopamine, serotonin, glutamate, and GABA each influence different brain functions."
        />

        <InfoCard
          number="04"
          title="Signals must be cleared"
          text="After release, neurotransmitters may be broken down, diffuse away, or return through reuptake."
        />
      </div>

      <ConceptRow
        title="Dopamine"
        text="Supports motivation, reward prediction, learning, and movement."
      />

      <ConceptRow
        title="Glutamate"
        text="The main excitatory neurotransmitter and an important contributor to learning and memory."
      />

      <ConceptRow
        title="GABA"
        text="The main inhibitory neurotransmitter. It helps reduce excessive neural activity."
      />
    </div>
  );
}

function CleftLesson() {
  return (
    <div className="grid md:grid-cols-3 gap-7">
      <InfoCard
        number="01"
        title="A microscopic gap"
        text="The synaptic cleft separates the sending neuron from the receiving neuron."
      />

      <InfoCard
        number="02"
        title="Chemicals cross it"
        text="Neurotransmitters diffuse through the cleft after being released."
      />

      <InfoCard
        number="03"
        title="There is a small delay"
        text="Chemical synapses are slower than direct electrical transmission because several steps must occur."
      />
    </div>
  );
}

function ReceptorLesson() {
  return (
    <div className="space-y-7">
      <ConceptRow
        title="Ionotropic receptors"
        text="These receptors open ion channels directly and create a fast response."
      />

      <ConceptRow
        title="Metabotropic receptors"
        text="These receptors activate internal signaling pathways and usually create slower, longer-lasting effects."
      />

      <ConceptRow
        title="Excitation and inhibition"
        text="Some receptors make the receiving neuron more likely to fire, while others make it less likely."
      />
    </div>
  );
}

function PathwayLesson() {
  return (
    <div className="space-y-7">
      <ConceptRow
        title="Long-term potentiation"
        text="Long-term potentiation, or LTP, is a lasting increase in synaptic strength after repeated activity."
      />

      <ConceptRow
        title="Long-term depression"
        text="Long-term depression, or LTD, is a lasting decrease in synaptic strength."
      />

      <ConceptRow
        title="Hebbian learning"
        text="Neurons that repeatedly activate together may strengthen their connection."
      />

      <ConceptRow
        title="Memory formation"
        text="Changes in synaptic strength help networks store information over time."
      />
    </div>
  );
}

function InfoCard({
  number,
  title,
  text,
}: {
  number: string;
  title: string;
  text: string;
}) {
  return (
    <article className="rounded-3xl border border-gray-800 bg-[#0B1120] p-7">
      <p className="text-blue-400 font-bold mb-4">{number}</p>

      <h3 className="text-2xl font-bold mb-3">{title}</h3>

      <p className="text-gray-400 leading-7">{text}</p>
    </article>
  );
}

function ConceptRow({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-2xl border border-gray-800 bg-[#0B1120] p-6">
      <h3 className="text-2xl font-bold mb-3">{title}</h3>

      <p className="text-gray-400 leading-7">{text}</p>
    </div>
  );
}

function QuizButton({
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
          ? "border-blue-500 bg-blue-500/10"
          : "border-gray-800 bg-[#0B1120] hover:border-gray-600"
      }`}
    >
      {text}
    </button>
  );
}