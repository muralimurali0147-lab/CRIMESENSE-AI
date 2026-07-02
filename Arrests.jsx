import CrudPanel from "../components/CrudPanel.jsx";

const fields = [
  { name: "caseId", label: "Case ID", required: true },
  { name: "suspect", label: "Suspect", required: true },
  { name: "officer", label: "Officer" },
  { name: "location", label: "Location" },
  { name: "status", label: "Status", defaultValue: "Under Review" },
];

export default function Arrests({ searchQuery }) {
  return <CrudPanel endpoint="/arrests" fields={fields} searchQuery={searchQuery} subtitle="Add, edit, delete custody and warrant records" title="Arrest Records" />;
}
