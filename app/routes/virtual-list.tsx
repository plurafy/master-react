import { withContainer } from "~/components/withContainer";
import type { Route } from "./+types/home";
import { VirtualList } from "~/features/virtual-list/VirtualList";
import { data } from "~/consts/list-data";
import virtualListCode from "~/features/virtual-list/VirtualList.tsx?raw";

const title = "React Virtual List";

export function meta({}: Route.MetaArgs) {
  return [
    { title },
    { name: "description", content: "React Virtual List Example" },
  ];
}

export const handle = {
  title,
};

const VirtualListWithContainer = withContainer(
  () => <VirtualList data={data} />,
  [{ name: "VirtualList.tsx", code: virtualListCode, language: "tsx" }],
);

export default function VirtualListRoute() {
  return <VirtualListWithContainer />;
}
