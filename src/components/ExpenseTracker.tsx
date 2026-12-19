import { useState, useEffect } from "react";

interface Expense {
  id: string;
  name: string;
  amount: number;
  category: string;
  date: string;
}

const CATEGORIES = ["Makanan", "Transport", "Langganan", "Lainnya"];

const formatRupiah = (num: number) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(num);

export default function ExpenseTracker() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: "", amount: "", category: "Makanan", date: new Date().toISOString().split("T")[0] });

  useEffect(() => {
    const saved = localStorage.getItem("ngepet-expenses");
    if (saved) setExpenses(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("ngepet-expenses", JSON.stringify(expenses));
  }, [expenses]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.amount) return;
    const newExpense: Expense = { id: crypto.randomUUID(), ...formData, amount: parseFloat(formData.amount) };
    setExpenses((prev) => [newExpense, ...prev]);
    setFormData({ name: "", amount: "", category: "Makanan", date: new Date().toISOString().split("T")[0] });
    setShowForm(false);
  };

  const handleDelete = (id: string) => {
    if (confirm("Hapus?")) setExpenses((prev) => prev.filter((exp) => exp.id !== id));
  };

  const getTotal = () => expenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">💰 Pencatat Pengeluaran</h1>
        <button onClick={() => setShowForm(true)} className="bg-indigo-600 text-white px-4 py-2 rounded-lg">+ Tambah</button>
      </div>
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
        <p className="text-2xl font-bold">Total: {formatRupiah(getTotal())}</p>
      </div>
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100"><tr><th className="p-3 text-left">Tanggal</th><th className="p-3 text-left">Nama</th><th className="p-3 text-left">Kategori</th><th className="p-3 text-right">Jumlah</th><th className="p-3 text-right">Aksi</th></tr></thead>
          <tbody>
            {expenses.map((exp) => (
              <tr key={exp.id} className="border-t"><td className="p-3">{exp.date}</td><td className="p-3">{exp.name}</td><td className="p-3">{exp.category}</td><td className="p-3 text-right">{formatRupiah(exp.amount)}</td><td className="p-3 text-right"><button onClick={() => handleDelete(exp.id)} className="text-red-600">Hapus</button></td></tr>
            ))}
            {expenses.length === 0 && <tr><td colSpan={5} className="p-8 text-center text-gray-500">Belum ada data</td></tr>}
          </tbody>
        </table>
      </div>
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Tambah Pengeluaran</h2>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} placeholder="Nama" className="w-full p-2 border rounded" required />
              <input type="number" value={formData.amount} onChange={(e) => setFormData({...formData, amount: e.target.value})} placeholder="Jumlah" className="w-full p-2 border rounded" required />
              <select value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} className="w-full p-2 border rounded">{CATEGORIES.map(c => <option key={c}>{c}</option>)}</select>
              <input type="date" value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} className="w-full p-2 border rounded" />
              <div className="flex gap-2"><button type="button" onClick={() => setShowForm(false)} className="flex-1 p-2 border rounded">Batal</button><button type="submit" className="flex-1 p-2 bg-indigo-600 text-white rounded">Simpan</button></div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
