import { useState, useEffect } from "react";

interface MeetingNote {
  id: string;
  title: string;
  date: string;
  attendees: string;
  agenda: string;
  notes: string;
  actionItems: string;
}

const formatDate = (dateStr: string) => new Date(dateStr).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

export default function MeetingNotes() {
  const [notes, setNotes] = useState<MeetingNote[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    date: new Date().toISOString().split("T")[0],
    attendees: "",
    agenda: "",
    notes: "",
    actionItems: "",
  });

  useEffect(() => {
    const saved = localStorage.getItem("ngepet-meeting-notes");
    if (saved) setNotes(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("ngepet-meeting-notes", JSON.stringify(notes));
  }, [notes]);

  const resetForm = () => {
    setFormData({ title: "", date: new Date().toISOString().split("T")[0], attendees: "", agenda: "", notes: "", actionItems: "" });
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title) return;
    if (editingId) {
      setNotes(prev => prev.map(n => n.id === editingId ? { ...n, ...formData } : n));
    } else {
      setNotes(prev => [{ id: crypto.randomUUID(), ...formData }, ...prev]);
    }
    resetForm();
  };

  const handleEdit = (note: MeetingNote) => {
    setFormData({ title: note.title, date: note.date, attendees: note.attendees, agenda: note.agenda, notes: note.notes, actionItems: note.actionItems });
    setEditingId(note.id);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Hapus catatan ini?")) setNotes(prev => prev.filter(n => n.id !== id));
  };

  const exportMarkdown = (note: MeetingNote) => {
    const md = `# ${note.title}\n\n**Tanggal:** ${formatDate(note.date)}\n\n**Hadir:**\n${note.attendees}\n\n**Agenda:**\n${note.agenda}\n\n**Catatan:**\n${note.notes}\n\n**Action Items:**\n${note.actionItems}\n\n---\n*Dibuat dengan Ngepet Tools*`;
    const blob = new Blob([md], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${note.title.replace(/\s+/g, "-")}-${note.date}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-3xl mx-auto p-4 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">📝 Notulen Meeting</h1>
        <button onClick={() => setShowForm(true)} className="bg-indigo-600 text-white px-4 py-2 rounded-lg">+ Buat Notulen</button>
      </div>

      {notes.length === 0 ? (
        <div className="bg-white dark:bg-gray-800 p-12 rounded-xl text-center border border-dashed border-gray-300 dark:border-gray-600">
          <p className="text-gray-500 dark:text-gray-400 text-lg">Belum ada catatan meeting</p>
          <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">Klik "Buat Notulen" untuk memulai</p>
        </div>
      ) : (
        <div className="space-y-4">
          {notes.map(note => (
            <div key={note.id} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-lg">{note.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{formatDate(note.date)}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => exportMarkdown(note)} className="px-3 py-1 text-sm border rounded hover:bg-gray-100 dark:hover:bg-gray-700">Ekspor MD</button>
                  <button onClick={() => handleEdit(note)} className="px-3 py-1 text-sm border rounded hover:bg-gray-100 dark:hover:bg-gray-700">Edit</button>
                  <button onClick={() => handleDelete(note.id)} className="px-3 py-1 text-sm text-red-600 border border-red-200 rounded hover:bg-red-50">Hapus</button>
                </div>
              </div>
              <div className="p-4 space-y-3 text-sm">
                {note.attendees && <div><span className="font-semibold">Hadir:</span> <p className="whitespace-pre-wrap mt-1">{note.attendees}</p></div>}
                {note.agenda && <div><span className="font-semibold">Agenda:</span> <p className="whitespace-pre-wrap mt-1">{note.agenda}</p></div>}
                {note.notes && <div><span className="font-semibold">Catatan:</span> <p className="whitespace-pre-wrap mt-1">{note.notes}</p></div>}
                {note.actionItems && <div><span className="font-semibold text-green-700 dark:text-green-400">Action Items:</span> <p className="whitespace-pre-wrap mt-1">{note.actionItems}</p></div>}
              </div>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">{editingId ? "Edit" : "Buat"} Notulen</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} placeholder="Judul Meeting" className="w-full p-2 border rounded" required />
              <input type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} className="w-full p-2 border rounded" />
              <textarea value={formData.attendees} onChange={e => setFormData({...formData, attendees: e.target.value})} placeholder="Peserta (satu per baris)" rows={3} className="w-full p-2 border rounded" />
              <textarea value={formData.agenda} onChange={e => setFormData({...formData, agenda: e.target.value})} placeholder="Agenda" rows={3} className="w-full p-2 border rounded" />
              <textarea value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} placeholder="Catatan" rows={4} className="w-full p-2 border rounded" />
              <textarea value={formData.actionItems} onChange={e => setFormData({...formData, actionItems: e.target.value})} placeholder="Action Items (satu per baris)" rows={3} className="w-full p-2 border rounded" />
              <div className="flex gap-2">
                <button type="button" onClick={resetForm} className="flex-1 p-2 border rounded">Batal</button>
                <button type="submit" className="flex-1 p-2 bg-indigo-600 text-white rounded">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
