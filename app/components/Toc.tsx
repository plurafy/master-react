import { Link } from "react-router";
import { examples } from "~/consts/registry";

export function Toc() {
  return (
    <div className="flex min-h-0 flex-1 flex-col items-center">
      <div className="w-full max-w-3xl space-y-6 p-4">
        <h2 className="text-2xl font-semibold">React examples</h2>
        <p>
          Explore interactive examples with their source code shown alongside
          each preview.
        </p>
        <ul className="grid gap-4 sm:grid-cols-2">
          {examples.map((example) => (
            <li key={example.id}>
              <Link
                to={example.path}
                className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white p-5 font-medium shadow-sm hover:border-zinc-400 hover:bg-zinc-50"
              >
                {example.label}
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
