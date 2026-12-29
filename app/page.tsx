const deserts = [
  { area: "Remote rural", rate: "~70% of young children" },
  { area: "Alaska / Hawaii / Idaho", rate: "Highest statewide desert rates" },
  { area: "Many suburban / urban pockets", rate: "Long waitlists common" },
];

export default function Home() {
  return (
    <main className="max-w-4xl mx-auto p-6">
      <header className="mb-10">
        <h1 className="text-4xl font-bold mb-2">ChildCareSpot</h1>
        <p className="text-xl text-gray-600">
          Licensed childcare spots are scarce in many places. Find real openings.
        </p>
      </header>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Where the Gap Is Biggest</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {deserts.map((d) => (
            <div key={d.area} className="border rounded-lg p-4 bg-white shadow-sm">
              <h3 className="font-bold">{d.area}</h3>
              <p className="text-sm text-orange-700">{d.rate}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-purple-50 rounded-lg p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-2">Search Openings</h2>
        <p className="mb-4">Enter your location. See providers with current spots.</p>
        <form className="space-y-3">
          <input
            type="text"
            placeholder="Your zip code or city"
            className="w-full border rounded px-3 py-2"
          />
          <input
            type="number"
            placeholder="Child's age"
            className="w-full border rounded px-3 py-2"
          />
          <button
            type="button"
            className="bg-purple-600 text-white px-6 py-2 rounded hover:bg-purple-700"
          >
            Find Spots (Demo)
          </button>
        </form>
      </section>

      <footer className="text-sm text-gray-500">
        Built for parents who need care now. Practical, no fluff.
      </footer>
    </main>
  );
}