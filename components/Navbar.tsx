export default function Navbar() {
  return (
    <nav className="w-full flex justify-between items-center px-10 py-6 bg-[#050816] border-b border-gray-800">
      <h1 className="text-white text-2xl font-bold">🧠 NeuroLab</h1>

      <div className="flex gap-8 text-gray-300">
        <a href="#modules">Modules</a>
        <a href="#">Research</a>
        <a href="#">About</a>
      </div>
    </nav>
  );
}