import { useNavigate } from "react-router";
import { CodeViewer, type SourceFile } from "~/components/CodeViewer";

export const withContainer = (
  Component: React.ComponentType,
  sourceFiles: SourceFile[],
) => {
  return (props: React.ComponentProps<typeof Component>) => {
    const navigate = useNavigate();
    const canGoBack =
      typeof window !== "undefined" &&
      typeof window.history.state?.idx === "number" &&
      window.history.state.idx > 0;

    return (
      <div className="flex min-h-0 flex-1 flex-col items-center p-4">
        {canGoBack && (
          <button
            type="button"
            className="mb-4 flex w-full max-w-[1600px] items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-950"
            onClick={() => navigate(-1)}
          >
            <span aria-hidden="true">&larr;</span>
            Back
          </button>
        )}
        <div className="grid w-full max-w-[1600px] gap-4 sm:grid-cols-2">
          <section className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <div className="border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
              <h2 className="text-sm font-semibold text-zinc-600 dark:text-zinc-300">
                Preview
              </h2>
            </div>
            <div className="flex min-h-72 flex-1 justify-center overflow-auto p-8">
              <Component {...props} />
            </div>
          </section>
          <CodeViewer files={sourceFiles} />
        </div>
      </div>
    );
  };
};
