export default function SynapsesPage() {
  return (
    <main className="min-h-screen bg-[#0B1120] px-6 py-12 text-white">
      <div className="mx-auto max-w-5xl">
        <header className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-purple-300">
            BrainLab
          </p>

          <h1 className="mb-5 text-5xl font-bold text-purple-400">
            Synapses
          </h1>

          <p className="mx-auto max-w-3xl text-lg leading-8 text-gray-300">
            A synapse is the tiny communication point where one neuron passes
            information to another cell. Synapses allow the brain to process
            sensations, create memories, control movement, and adapt through
            learning.
          </p>
        </header>

        <section className="grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-purple-500/60 bg-[#111827] p-6">
            <h2 className="mb-3 text-2xl font-semibold">
              What happens at a synapse?
            </h2>

            <p className="leading-7 text-gray-300">
              When an electrical signal reaches the end of a neuron, it causes
              chemical messengers called neurotransmitters to be released.
              These chemicals cross the synaptic cleft and bind to receptors on
              the next cell.
            </p>
          </article>

          <article className="rounded-2xl border border-cyan-500/60 bg-[#111827] p-6">
            <h2 className="mb-3 text-2xl font-semibold">
              Electrical to chemical signaling
            </h2>

            <p className="leading-7 text-gray-300">
              Neurons usually carry signals electrically along their axons, but
              communication between neurons is often chemical. The synapse
              converts the electrical signal into a chemical message and then
              back into an electrical response.
            </p>
          </article>

          <article className="rounded-2xl border border-blue-500/60 bg-[#111827] p-6">
            <h2 className="mb-4 text-2xl font-semibold">
              The process step by step
            </h2>

            <ol className="space-y-3 text-gray-300">
              <li>
                <span className="font-semibold text-white">1.</span> An action
                potential reaches the axon terminal.
              </li>
              <li>
                <span className="font-semibold text-white">2.</span> Calcium
                channels open.
              </li>
              <li>
                <span className="font-semibold text-white">3.</span>{" "}
                Neurotransmitter vesicles fuse with the membrane.
              </li>
              <li>
                <span className="font-semibold text-white">4.</span>{" "}
                Neurotransmitters enter the synaptic cleft.
              </li>
              <li>
                <span className="font-semibold text-white">5.</span> They bind
                to receptors on the next cell.
              </li>
              <li>
                <span className="font-semibold text-white">6.</span> The next
                neuron becomes more or less likely to fire.
              </li>
            </ol>
          </article>

          <article className="rounded-2xl border border-pink-500/60 bg-[#111827] p-6">
            <h2 className="mb-4 text-2xl font-semibold">
              Important structures
            </h2>

            <ul className="space-y-3 text-gray-300">
              <li>
                <span className="font-semibold text-white">
                  Axon terminal:
                </span>{" "}
                The sending end of the neuron.
              </li>
              <li>
                <span className="font-semibold text-white">
                  Synaptic vesicles:
                </span>{" "}
                Small sacs that store neurotransmitters.
              </li>
              <li>
                <span className="font-semibold text-white">
                  Synaptic cleft:
                </span>{" "}
                The tiny space between cells.
              </li>
              <li>
                <span className="font-semibold text-white">Receptors:</span>{" "}
                Proteins that receive the chemical message.
              </li>
            </ul>
          </article>
        </section>

        <section className="mt-8 rounded-3xl border border-emerald-500/50 bg-[#111827] p-8">
          <h2 className="mb-4 text-3xl font-bold text-emerald-400">
            Synapses and learning
          </h2>

          <p className="leading-8 text-gray-300">
            Learning can strengthen or weaken communication between neurons.
            When certain neural pathways are activated repeatedly, their
            synapses may become more effective. This ability to change is an
            important part of neuroplasticity, memory, and skill development.
          </p>
        </section>

        <section className="mt-8 rounded-3xl bg-gradient-to-r from-purple-700 to-blue-700 p-8 text-center">
          <h2 className="mb-3 text-3xl font-bold">
            One brain, trillions of connections
          </h2>

          <p className="mx-auto max-w-3xl text-lg leading-8 text-purple-50">
            A single neuron can connect with thousands of other cells. Together,
            these connections form large networks that make thought, emotion,
            memory, and behavior possible.
          </p>
        </section>
      </div>
    </main>
  );
}