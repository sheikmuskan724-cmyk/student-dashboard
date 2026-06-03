export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white p-8">
      <h1 className="text-4xl font-bold mb-6">
        Student Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <div className="bg-zinc-900 p-6 rounded-xl">
          <h2 className="text-xl font-semibold">
            Welcome Back
          </h2>
          <p>Sheik Muskan 👋</p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-xl">
          <h2 className="text-xl font-semibold">
            FLUTTER APP
          </h2>
          <p>Progress: 80%</p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-xl">
          <h2 className="text-xl font-semibold">
            Assignment Status
          </h2>
          <p>Completed: 90%</p>
        </div>

      </div>
    </main>
  );
}