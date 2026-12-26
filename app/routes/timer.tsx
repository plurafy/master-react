import { withContainer } from "~/components/withContainer";
import type { Route } from "./+types/home";
import { Timer } from "~/features/timer/Timer";

const title = "React Timer";

export function meta({}: Route.MetaArgs) {
  return [{ title }, { name: "description", content: "React Timer Example" }];
}

export const handle = {
  title,
};

const TimerWithContainer = withContainer(Timer);

export default function TimerRoute() {
  return <TimerWithContainer />;
}
