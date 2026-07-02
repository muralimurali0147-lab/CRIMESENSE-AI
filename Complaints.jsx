import { useEffect, useState } from "react";
import { Check, Pencil, Send, Trash2, X } from "lucide-react";
import { apiDelete, apiGet, apiPost, apiPut } from "../api/api.js";

const emptyForm = {
  name: "",
  phone: "",
  type: "Suspicious Activity",
  location: "",
  description: "",
};

export default function Complaints() {
  const [form, setForm] = useState(emptyForm);
  const [complaints, setComplaints] = useState([]);
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    apiGet("/complaints").then(setComplaints).catch(() => setComplaints([]));
  }, []);

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submitComplaint(event) {
    event.preventDefault();
    setMessage("");
    const saved = editingId ? await apiPut(`/complaints/${editingId}`, form) : await apiPost("/complaints", form);
    setComplaints((current) => editingId ? current.map((item) => item.id === editingId ? saved : item) : [saved, ...current]);
    setForm(emptyForm);
    setEditingId(null);
    setMessage(`Complaint ${saved.caseId || saved.id} saved`);
  }

  function editComplaint(complaint) {
    setEditingId(complaint.id);
    setForm({
      name: complaint.name || "",
      phone: complaint.phone || "",
      type: complaint.type || "Suspicious Activity",
      location: complaint.location || "",
      description: complaint.description || "",
    });
  }

  async function deleteComplaint(id) {
    await apiDelete(`/complaints/${id}`);
    setComplaints((current) => current.filter((item) => item.id !== id));
  }

  return (
    <div className="page-flow">
      <section className="complaint-layout">
        <article className="panel">
          <div className="panel-heading">
            <h2>People Complaint</h2>
            <span>Public report intake</span>
          </div>
          <form className="complaint-form" onSubmit={submitComplaint}>
            <label>
              <span>Name</span>
              <input name="name" onChange={updateField} placeholder="Optional" value={form.name} />
            </label>
            <label>
              <span>Phone</span>
              <input name="phone" onChange={updateField} placeholder="Optional" value={form.phone} />
            </label>
            <label>
              <span>Complaint Type</span>
              <select name="type" onChange={updateField} value={form.type}>
                <option>Suspicious Activity</option>
                <option>Theft</option>
                <option>Harassment</option>
                <option>Traffic Issue</option>
                <option>Cyber Crime</option>
                <option>Other</option>
              </select>
            </label>
            <label>
              <span>Location</span>
              <input name="location" onChange={updateField} placeholder="Area / street" value={form.location} />
            </label>
            <label className="wide-field">
              <span>Description</span>
              <textarea
                name="description"
                onChange={updateField}
                placeholder="Write the complaint details"
                required
                rows="5"
                value={form.description}
              />
            </label>
            <button className="primary-button" type="submit">
              {editingId ? <Check size={18} /> : <Send size={18} />}
              <span>{editingId ? "Save Complaint" : "Submit Complaint"}</span>
            </button>
            {editingId && (
              <button className="secondary-button" onClick={() => { setEditingId(null); setForm(emptyForm); }} type="button">
                <X size={18} />
                <span>Cancel Edit</span>
              </button>
            )}
            {message && <strong className="success-message">{message}</strong>}
          </form>
        </article>

        <article className="panel">
          <div className="panel-heading">
            <h2>Complaint Queue</h2>
            <span>{complaints.length} reports</span>
          </div>
          <div className="complaint-list">
            {complaints.map((complaint) => (
              <div className="complaint-item" key={complaint.id}>
                <div>
                  <strong>{complaint.caseId || `#${complaint.id}`} {complaint.type}</strong>
                  <span>{complaint.location} | {complaint.createdAt}</span>
                  <p>{complaint.description}</p>
                </div>
                <div className="stack-actions">
                  <span className="badge info">{complaint.status}</span>
                  <button className="icon-button" onClick={() => editComplaint(complaint)} type="button" title="Edit"><Pencil size={16} /></button>
                  <button className="icon-button danger-outline" onClick={() => deleteComplaint(complaint.id)} type="button" title="Delete"><Trash2 size={16} /></button>
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}
