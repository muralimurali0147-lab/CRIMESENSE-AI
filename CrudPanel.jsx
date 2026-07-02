import { useEffect, useState } from "react";
import { Check, Pencil, Plus, Trash2, X } from "lucide-react";
import { apiDelete, apiGet, apiPost, apiPut } from "../api/api.js";

export default function CrudPanel({ endpoint, fields, title, subtitle, searchQuery = "" }) {
  const blank = Object.fromEntries(fields.map((field) => [field.name, field.defaultValue || ""]));
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(blank);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    apiGet(endpoint).then(setItems).catch(() => setItems([]));
  }, [endpoint]);

  const filtered = items.filter((item) =>
    !searchQuery || Object.values(item).join(" ").toLowerCase().includes(searchQuery.toLowerCase())
  );

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    const saved = editingId ? await apiPut(`${endpoint}/${editingId}`, form) : await apiPost(endpoint, form);
    setItems((current) => editingId ? current.map((item) => item.id === editingId ? saved : item) : [saved, ...current]);
    setEditingId(null);
    setForm(blank);
  }

  function edit(item) {
    setEditingId(item.id);
    setForm(Object.fromEntries(fields.map((field) => [field.name, item[field.name] || ""])));
  }

  async function remove(id) {
    await apiDelete(`${endpoint}/${id}`);
    setItems((current) => current.filter((item) => item.id !== id));
  }

  return (
    <div className="page-flow">
      <article className="panel">
        <div className="panel-heading">
          <h2>{title}</h2>
          <span>{subtitle}</span>
        </div>
        <form className="inline-form" onSubmit={submit}>
          {fields.map((field) => (
            <label key={field.name}>
              <span>{field.label}</span>
              <input name={field.name} onChange={updateField} placeholder={field.label} required={field.required} value={form[field.name]} />
            </label>
          ))}
          <button className="primary-button" type="submit">
            {editingId ? <Check size={18} /> : <Plus size={18} />}
            <span>{editingId ? "Save Changes" : "Add Record"}</span>
          </button>
          {editingId && (
            <button className="secondary-button" onClick={() => { setEditingId(null); setForm(blank); }} type="button">
              <X size={18} />
              <span>Cancel</span>
            </button>
          )}
        </form>
      </article>

      <article className="panel">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                {fields.map((field) => <th key={field.name}>{field.label}</th>)}
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id}>
                  <td>{item.caseId || item.id}</td>
                  {fields.map((field) => <td key={field.name}>{item[field.name]}</td>)}
                  <td><span className="badge info">{item.status || "Active"}</span></td>
                  <td>
                    <div className="row-actions">
                      <button className="icon-button" onClick={() => edit(item)} title="Edit" type="button"><Pencil size={16} /></button>
                      <button className="icon-button danger-outline" onClick={() => remove(item.id)} title="Delete" type="button"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>
    </div>
  );
}
