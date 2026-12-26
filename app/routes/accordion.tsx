import { withContainer } from "~/components/withContainer";
import type { Route } from "./+types/home";
import { Accordion } from "~/features/accordion/Accordion";
import accordionCode from "~/features/accordion/Accordion.tsx?raw";
import accordionStyles from "~/features/accordion/Accordion.css?raw";

const title = "React Accordion";

export function meta({}: Route.MetaArgs) {
  return [
    { title },
    { name: "description", content: "React Accordion Example" },
  ];
}

export const handle = {
  title,
};

const AccordionWithContainer = withContainer(Accordion, [
  { name: "Accordion.tsx", code: accordionCode, language: "tsx" },
  { name: "Accordion.css", code: accordionStyles, language: "css" },
]);
export default AccordionWithContainer;
