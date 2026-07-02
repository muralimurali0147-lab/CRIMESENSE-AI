import CrudPanel from "../components/CrudPanel.jsx";

const fields = [
  { name: "title", label: "Title", required: true },
  { name: "category", label: "Category", defaultValue: "Operations" },
  { name: "summary", label: "Summary" },
  { name: "status", label: "Status", defaultValue: "Draft" },
];

export default function Reports({ searchQuery }) {
  return <CrudPanel endpoint="/reports" fields={fields} searchQuery={searchQuery} subtitle="Edit intelligence briefs and export-ready reports" title="Reports" />;
}
