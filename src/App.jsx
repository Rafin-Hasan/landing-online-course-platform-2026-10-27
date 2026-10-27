export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-6">
        <span className="font-bold text-xl">Learnly</span>
        <a href="#cta" className="bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700 transition">
          Enroll
        </a>
      </nav>

      <header className="max-w-4xl mx-auto text-center px-6 py-24">
        <p className="uppercase tracking-wide text-pink-600 font-semibold mb-4">Learn at Your Pace</p>
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-6">Master a new skill in weeks, not years</h1>
        <p className="text-lg text-slate-600 mb-10">Bite-sized video lessons from working professionals, with projects you can put in a portfolio.</p>
        <a href="#cta" className="inline-block bg-pink-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-pink-700 transition">
          Enroll Today
        </a>
      </header>

      <section className="max-w-6xl mx-auto px-6 py-16 grid sm:grid-cols-3 gap-8">
        <div className="p-6 rounded-xl border border-slate-100 shadow-sm">
          <h3 className="font-semibold text-lg mb-2">Project-Based</h3>
          <p className="text-slate-600">Learn by building real, portfolio-ready work.</p>
        </div>

        <div className="p-6 rounded-xl border border-slate-100 shadow-sm">
          <h3 className="font-semibold text-lg mb-2">Lifetime Access</h3>
          <p className="text-slate-600">Revisit lessons any time, no subscription needed.</p>
        </div>

        <div className="p-6 rounded-xl border border-slate-100 shadow-sm">
          <h3 className="font-semibold text-lg mb-2">Community Support</h3>
          <p className="text-slate-600">Get feedback from instructors and peers.</p>
        </div>
      </section>

      <section id="cta" className="bg-pink-600 text-white text-center px-6 py-20">
        <h2 className="text-3xl font-bold mb-4">Your next skill is one course away</h2>
        <p className="mb-8 text-pink-100">7-day money-back guarantee on every course.</p>
        <a href="#" className="inline-block bg-white text-pink-700 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-slate-100 transition">
          Enroll Today
        </a>
      </section>

      <footer className="text-center py-8 text-slate-400 text-sm">
        © 2026 Learnly. All rights reserved.
      </footer>
    </div>
  )
}
