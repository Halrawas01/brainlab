export default function NeuronsPage() {
  return (
    <main className="min-h-screen bg-[#0B1120] text-white px-8 py-12">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-5xl font-bold text-cyan-400 mb-4">
          Neurons
        </h1>

        <p className="text-xl text-gray-300 mb-10">
          Neurons are the building blocks of the nervous system. Every thought,
          memory, emotion, movement, and sensation begins with communication
          between billions of neurons working together.
        </p>

        <div className="grid md:grid-cols-2 gap-8">

          <div className="bg-[#111827] rounded-2xl p-6 border border-cyan-500">
            <h2 className="text-2xl font-semibold mb-3">
              🧠 What is a Neuron?
            </h2>

            <p className="text-gray-300">
              A neuron is a specialized cell that receives, processes, and
              transmits information through electrical and chemical signals.
              The human brain contains roughly 86 billion neurons connected by
              trillions of synapses.
            </p>
          </div>

          <div className="bg-[#111827] rounded-2xl p-6 border border-purple-500">
            <h2 className="text-2xl font-semibold mb-3">
              ⚡ How Neurons Communicate
            </h2>

            <p className="text-gray-300">
              Information travels down the axon as an electrical impulse called
              an action potential. At the synapse, neurotransmitters are
              released to communicate with neighboring neurons.
            </p>
          </div>

          <div className="bg-[#111827] rounded-2xl p-6 border border-green-500">
            <h2 className="text-2xl font-semibold mb-3">
              🔬 Main Parts
            </h2>

            <ul className="space-y-2 text-gray-300">
              <li>• Dendrites – receive information</li>
              <li>• Cell Body (Soma) – processes signals</li>
              <li>• Axon – carries electrical impulses</li>
              <li>• Myelin Sheath – speeds communication</li>
              <li>• Axon Terminal – releases neurotransmitters</li>
              <li>• Synapse – communication gap between neurons</li>
            </ul>
          </div>

          <div className="bg-[#111827] rounded-2xl p-6 border border-yellow-500">
            <h2 className="text-2xl font-semibold mb-3">
              💡 Fun Fact
            </h2>

            <p className="text-gray-300">
              A single neuron can form thousands of connections with other
              neurons. Together these massive networks allow us to learn,
              remember, solve problems, and adapt to new experiences through
              neuroplasticity.
            </p>
          </div>

        </div>

        <div className="mt-12 bg-gradient-to-r from-cyan-600 to-blue-700 rounded-3xl p-8 text-center">

          <h2 className="text-3xl font-bold mb-4">
            Explore the Brain
          </h2>

          <p className="text-lg">
            Neurons are only the beginning. Continue exploring memory,
            dopamine, sleep, and neuroplasticity to see how billions of neurons
            work together to create every aspect of human behavior.
          </p>

        </div>

      </div>
    </main>
  );
}