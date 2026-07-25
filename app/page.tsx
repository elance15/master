const workflowSteps = [
  "Create a shopping request",
  "Get matched with an approved shopper",
  "Track shopping and delivery progress",
];

const roleCards = [
  {
    title: "Customers",
    description: "Request groceries, market items, or errands with clear instructions and delivery details.",
  },
  {
    title: "Personal shoppers",
    description: "Accept approved orders, update item progress, upload receipts, and complete deliveries.",
  },
  {
    title: "Admins",
    description: "Approve shoppers, monitor orders, manage disputes, and keep the marketplace safe.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-10 sm:py-16 lg:flex-row lg:items-center lg:px-8">
        <div className="flex-1">
          <p className="mb-4 inline-flex rounded-full bg-teal-100 px-4 py-2 text-sm font-semibold text-teal-800">
            Personal Shopper MVP foundation
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Fast, trusted shopping help for everyday errands.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            Swift Shopper will connect customers with verified personal shoppers who can buy items,
            upload receipts, and deliver orders with transparent status updates.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a className="rounded-xl bg-teal-700 px-5 py-3 text-center font-semibold text-white shadow-sm transition hover:bg-teal-800" href="#phase-one">
              View Phase 1 scope
            </a>
            <a className="rounded-xl border border-slate-300 px-5 py-3 text-center font-semibold text-slate-700 transition hover:bg-white" href="#architecture">
              See architecture plan
            </a>
          </div>
        </div>

        <div className="flex-1 rounded-3xl bg-white p-6 shadow-xl shadow-slate-200/80 ring-1 ring-slate-200">
          <h2 className="text-xl font-bold text-slate-950">MVP order flow</h2>
          <ol className="mt-6 space-y-4">
            {workflowSteps.map((step, index) => (
              <li className="flex gap-4" key={step}>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-100 font-bold text-orange-700">
                  {index + 1}
                </span>
                <span className="pt-1 text-slate-700">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-16 lg:px-8" id="phase-one">
        <div className="rounded-3xl bg-teal-900 p-6 text-white sm:p-8">
          <h2 className="text-2xl font-bold">Phase 1 is intentionally small</h2>
          <p className="mt-3 max-w-3xl text-teal-50">
            This foundation sets up Next.js, TypeScript, Tailwind CSS, Supabase client placeholders,
            environment configuration, and documentation. The real customer, shopper, and admin workflows
            will be added in later phases so each part can be tested safely.
          </p>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-4 px-6 pb-20 sm:grid-cols-3 lg:px-8" id="architecture">
        {roleCards.map((card) => (
          <article className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200" key={card.title}>
            <h3 className="text-lg font-bold text-slate-950">{card.title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">{card.description}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
