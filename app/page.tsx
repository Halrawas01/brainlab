"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";

const modules = [
  {
    title: "Neuroplasticity",
    description:
      "Explore how learning, repetition, and experience physically change the brain.",
    href: "/neuroplasticity",
    dotColor: "bg-blue-400",
    borderColor: "border-blue-500",
    position: "top-[95px] left-[145px]",
  },
  {
    title: "Memory",
    description:
      "Learn how the brain forms, stores, strengthens, and retrieves memories.",
    href: "/memory",
    dotColor: "bg-purple-400",
    borderColor: "border-purple-500",
    position: "top-[215px] left-[315px]",
  },
  {
    title: "Dopamine",
    description:
      "Understand dopamine’s role in motivation, reward, movement, and learning.",
    href: "/dopamine",
    dotColor: "bg-cyan-400",
    borderColor: "border-cyan-500",
    position: "top-[320px] left-[205px]",
  },
  {
    title: "Sleep",
    description:
      "Explore how sleep supports memory, learning, emotional balance, and brain recovery.",
    href: "/sleep",
    dotColor: "bg-pink-400",
    borderColor: "border-pink-500",
    position: "top-[145px] left-[385px]",
  },
];

export default function Home() {
  const [showDots, setShowDots] = useState(false);
  const [selectedModule, setSelectedModule] = useState("Neuroplasticity");

  function selectModule(title: string) {
    setSelectedModule(title);

    window.setTimeout(() => {
      document.getElementById("modules")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#050816] text-white">
        <section className="min-h-[85vh] px-8 py-16 flex flex-col items-center md:px-16 lg:flex-row">
          <div className="flex-1">
            <p className="mb-4 font-semibold text-blue-400">
              Interactive Neuroscience
            </p>

            <h1 className="mb-7 text-5xl font-bold leading-tight md:text-7xl">
              Click the brain.
              <br />
              Explore how it works.
            </h1>

            <p className="mb-9 max-w-xl text-lg leading-8 text-gray-400 md:text-xl">
              Learn neuroscience through interactive visuals, simple
              explanations, deeper lessons, and research-based modules.
            </p>

            <button
              onClick={() => {
                setShowDots(true);
                selectModule("Neuroplasticity");
              }}
              className="rounded-xl bg-blue-600 px-8 py-4 text-lg font-semibold transition hover:bg-blue-500"
            >
              Explore Modules →
            </button>
          </div>

          <div className="mt-12 flex flex-1 justify-center lg:mt-0">
            <div className="relative flex h-[500px] w-[600px] max-w-full items-center justify-center">
              <div className="absolute h-72 w-72 rounded-full bg-blue-500/30 blur-[110px]" />

              <button
                onClick={() => setShowDots((current) => !current)}
                className="relative"
                aria-label="Show neuroscience modules"
              >
                <img
                  src="/brain.png"
                  alt="Interactive brain"
                  className="w-[560px] max-w-full drop-shadow-[0_0_70px_rgba(59,130,246,0.65)] transition duration-300 hover:scale-105"
                />
              </button>

              {showDots &&
                modules.map((module) => (
                  <button
                    key={module.title}
                    onClick={() => selectModule(module.title)}
                    title={module.title}
                    className={`group absolute ${module.position}`}
                  >
                    <span
                      className={`block h-8 w-8 rounded-full ${module.dotColor}
                      shadow-[0_0_28px_rgba(96,165,250,1)]
                      transition duration-200 hover:scale-150`}
                    />

                    <span className="absolute left-10 top-0 whitespace-nowrap rounded-lg border border-white/20 bg-[#0B1120]/95 px-3 py-2 text-sm opacity-0 transition group-hover:opacity-100">
                      {module.title}
                    </span>
                  </button>
                ))}
            </div>
          </div>
        </section>

        <section
          id="modules"
          className="scroll-mt-24 border-t border-gray-800 px-8 py-24 md:px-16"
        >
          <p className="mb-3 font-semibold text-blue-400">Choose a topic</p>

          <h2 className="mb-4 text-4xl font-bold md:text-5xl">
            Neuroscience Modules
          </h2>

          <p className="mb-12 max-w-2xl text-lg text-gray-400">
            Click a dot on the brain or choose a module directly below.
          </p>

          <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-4">
            {modules.map((module, index) => {
              const selected = selectedModule === module.title;

              return (
                <article
                  key={module.title}
                  className={`rounded-3xl border bg-[#0B1120] p-8 transition duration-300 ${
                    selected
                      ? `${module.borderColor} ring-2 ring-blue-500/30 shadow-[0_0_45px_rgba(59,130,246,0.2)]`
                      : "border-gray-800 hover:border-gray-600"
                  }`}
                >
                  <div
                    className={`mb-6 h-12 w-12 rounded-full ${module.dotColor} shadow-[0_0_25px_rgba(96,165,250,0.8)]`}
                  />

                  <p className="mb-2 text-sm text-gray-500">
                    MODULE {String(index + 1).padStart(2, "0")}
                  </p>

                  <h3 className="mb-4 text-3xl font-bold">{module.title}</h3>

                  <p className="mb-7 leading-7 text-gray-400">
                    {module.description}
                  </p>

                  <a
                    href={module.href}
                    className="inline-block rounded-xl bg-blue-600 px-6 py-3 font-semibold transition hover:bg-blue-500"
                  >
                    Open Module →
                  </a>
                </article>
              );
            })}
          </div>
        </section>

        <section className="bg-[#080d1b] px-8 py-24 md:px-16">
          <div className="max-w-5xl">
            <p className="mb-3 font-semibold text-purple-400">
              How to use NeuroLab
            </p>

            <h2 className="mb-10 text-4xl font-bold">
              Learn by exploring, not only reading.
            </h2>

            <div className="grid gap-8 md:grid-cols-3">
              <LearningStep
                number="01"
                title="Explore"
                text="Click the brain and select a glowing neuroscience topic."
              />

              <LearningStep
                number="02"
                title="Zoom In"
                text="Click parts of neurons and synapses to see detailed visual explanations."
              />

              <LearningStep
                number="03"
                title="Learn Deeper"
                text="Scroll below each visual for detailed explanations, examples, and research."
              />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

function LearningStep({
  number,
  title,
  text,
}: {
  number: string;
  title: string;
  text: string;
}) {
  return (
    <div className="border-l border-blue-500 pl-6">
      <p className="mb-3 font-bold text-blue-400">{number}</p>
      <h3 className="mb-3 text-2xl font-bold">{title}</h3>
      <p className="leading-7 text-gray-400">{text}</p>
    </div>
  );
}