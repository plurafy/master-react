import { withContainer } from "~/components/withContainer";
import type { Route } from "./+types/home";
import { FilterSelect } from "~/features/filter-select/FilterSelect";
import { selectOptions } from "~/consts/select-options";
import filterSelectCode from "~/features/filter-select/FilterSelect.tsx?raw";
import filterSelectStyles from "~/features/filter-select/FilterSelect.css?raw";

const title = "React Filter Select";

export function meta({}: Route.MetaArgs) {
  return [
    { title },
    { name: "description", content: "React Filter Select Example" },
  ];
}

export const handle = {
  title,
};

const FilterSelectWithContainer = withContainer(
  () => (
    <div>
      <FilterSelect options={selectOptions} />
      <br />
      <br />
      <FilterSelect options={selectOptions} multiple />
    </div>
  ),
  [
    {
      name: "FilterSelect.tsx",
      code: filterSelectCode,
      language: "tsx",
    },
    { name: "FilterSelect.css", code: filterSelectStyles, language: "css" },
  ],
);

export default FilterSelectWithContainer;
