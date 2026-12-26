import { withContainer } from "~/components/withContainer";
import type { Route } from "./+types/home";
import { Counter } from "~/features/counter/Counter";
import counterCode from "~/features/counter/Counter.tsx?raw";
import counterStyles from "~/features/counter/Counter.css?raw";

const title = "React Counter";

export function meta({}: Route.MetaArgs) {
  return [{ title }, { name: "description", content: "React Counter Example" }];
}

export const handle = {
  title,
};

const CounterWithContainer = withContainer(Counter, [
  { name: "Counter.tsx", code: counterCode, language: "tsx" },
  { name: "Counter.css", code: counterStyles, language: "css" },
]);

export default function CounterRoute() {
  return <CounterWithContainer />;
}
