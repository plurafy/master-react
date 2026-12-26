import { withContainer } from "~/components/withContainer";
import type { Route } from "./+types/home";
import { Timer } from "~/features/timer/Timer";
import timerCode from "~/features/timer/Timer.tsx?raw";
import timerStyles from "~/features/timer/Timer.css?raw";

const title = "React Timer";

export function meta({}: Route.MetaArgs) {
  return [{ title }, { name: "description", content: "React Timer Example" }];
}

export const handle = {
  title,
};

const TimerWithContainer = withContainer(Timer, [
  { name: "Timer.tsx", code: timerCode, language: "tsx" },
  { name: "Timer.css", code: timerStyles, language: "css" },
]);

export default function TimerRoute() {
  return <TimerWithContainer />;
}
