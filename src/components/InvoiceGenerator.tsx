import { useState, useEffect } from "react";

interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  price: number;
}

interface InvoiceData {
  invoiceNumber: string;
  date: string;
  dueDate: string;
  fromName: string;
  fromEmail: string;
  fromAddress: string;
  toName: string;
  toEmail: string;
  toAddress: string;
  items: InvoiceItem[];
  notes: string;
}

const formatRupiah = (num: number) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(num);

export default function InvoiceGenerator() {
  const [invoice, setInvoice] = useState<InvoiceData>({
    invoiceNumber: `INV-${Date.now().toString().slice(-6)}`,
    date: new Date().toISOString().split("T")[0],
    dueDate: new Date(Date.now() + 30 * 86400000).toISOString().split("T")[0],
    fromName: "",
    fromEmail: "",
    fromAddress: "",
    toName: "",
    toEmail: "",
    toAddress: "",
    items: [{ id: "1", description: "", quantity: 1, price: 0 }],
    notes: "Terima kasih atas kepercayaan Anda.",
  });

  const updateField = (field: keyof InvoiceData, value: string) => setInvoice({ ...invoice, [field]: value });
  const updateItem = (id: string, field: keyof InvoiceItem, value: string | number) =>
    setInvoice({ ...invoice, items: invoice.items.map(item => item.id === id ? { ...item, [field]: value } : item) });
  const addItem = () => setInvoice({ ...invoice, items: [...invoice.items, { id: Date.now().toString(), description: "", quantity: 1, price: 0 }] });
  const removeItem = (id: string) => { if (invoice.items.length > 1) setInvoice({ ...invoice, items: invoice.items.filter(i => i.id !== id) }); };

  const subtotal = invoice.items.reduce((sum, item) => sum + item.quantity * item.price, 0);
  const total = subtotal;

  const printInvoice = () => window.print();

  return (
    <div className="max-w-3xl mx-auto p-4 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">🧾 Mesin Invoice</h1>
        <button onClick={printInvoice} className="bg-indigo-600 text-white px-4 py-2 rounded-lg">Cetak / Simpan PDF</button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border">
            <h3 className="font-semibold mb-3">Data Invoice</h3>
            <div className="grid grid-cols-2 gap-3">
              <input value={invoice.invoiceNumber} onChange={e => updateField("invoiceNumber", e.target.value)} placeholder="No. Invoice" className="p-2 border rounded col-span-2" />
              <input type="date" value={invoice.date} onChange={e => updateField("date", e.target.value)} className="p-2 border rounded" />
              <input type="date" value={invoice.dueDate} onChange={e => updateField("dueDate", e.target.value)} className="p-2 border rounded" />
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border">
            <h3 className="font-semibold mb-3">Dari (Pengirim)</h3>
            <input value={invoice.fromName} onChange={e => updateField("fromName", e.target.value)} placeholder="Nama / Perusahaan" className="w-full p-2 border rounded mb-2" />
            <input value={invoice.fromEmail} onChange={e => updateField("fromEmail", e.target.value)} placeholder="Email" className="w-full p-2 border rounded mb-2" />
            <textarea value={invoice.fromAddress} onChange={e => updateField("fromAddress", e.target.value)} placeholder="Alamat" rows={2} className="w-full p-2 border rounded" />
          </div>

          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border">
            <h3 className="font-semibold mb-3">Kepada (Penerima)</h3>
            <input value={invoice.toName} onChange={e => updateField("toName", e.target.value)} placeholder="Nama / Perusahaan" className="w-full p-2 border rounded mb-2" />
            <input value={invoice.toEmail} onChange={e => updateField("toEmail", e.target.value)} placeholder="Email" className="w-full p-2 border rounded mb-2" />
            <textarea value={invoice.toAddress} onChange={e => updateField("toAddress", e.target.value)} placeholder="Alamat" rows={2} className="w-full p-2 border rounded" />
          </div>

          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border">
            <h3 className="font-semibold mb-3">Item</h3>
            {invoice.items.map((item, i) => (
              <div key={item.id} className="grid grid-cols-[1fr_80px_100px_40px] gap-2 mb-2 items-center">
                <input value={item.description} onChange={e => updateItem(item.id, "description", e.target.value)} placeholder="Deskripsi" className="p-2 border rounded" />
                <input type="number" min="1" value={item.quantity} onChange={e => updateItem(item.id, "quantity", parseInt(e.target.value) || 1)} className="p-2 border rounded text-center" />
                <input type="number" min="0" step="1000" value={item.price} onChange={e => updateItem(item.id, "price", parseFloat(e.target.value) || 0)} className="p-2 border rounded text-right" />
                <button onClick={() => removeItem(item.id)} disabled={invoice.items.length === 1} className="text-red-500">🗑️</button>
              </div>
            ))}
            <button onClick={addItem} className="w-full bg-indigo-600 text-white py-2 rounded-lg">+ Tambah Item</button>
          </div>

          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border">
            <h3 className="font-semibold mb-3">Catatan</h3>
            <textarea value={invoice.notes} onChange={e => updateField("notes", e.target.value)} rows={3} className="w-full p-2 border rounded" />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border print:hidden" id="invoice-preview">
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold">INVOICE</h2>
            <p className="text-gray-500">#{invoice.invoiceNumber}</p>
          </div>
          <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
            <div><p className="font-semibold">Dari:</p><p>{invoice.fromName}</p><p>{invoice.fromEmail}</p><p className="whitespace-pre-wrap">{invoice.fromAddress}</p></div>
            <div className="text-right"><p className="font-semibold">Kepada:</p><p>{invoice.toName}</p><p>{invoice.toEmail}</p><p className="whitespace-pre-wrap">{invoice.toAddress}</p></div>
          </div>
          <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
            <div><p className="font-semibold">Tanggal:</p><p>{invoice.date}</p></div>
            <div className="text-right"><p className="font-semibold">Jatuh Tempo:</p><p>{invoice.dueDate}</p></div>
          </div>
          <table className="w-full border-collapse mb-4">
            <thead><tr className="bg-gray-100 dark:bg-gray-700"><th className="p-2 text-left">Deskripsi</th><th className="p-2 text-center">Qty</th><th className="p-2 text-right">Harga</th><th className="p-2 text-right">Total</th></tr></thead>
            <tbody>
              {invoice.items.map(item => (
                <tr key={item.id} className="border-t"><td className="p-2">{item.description}</td><td className="p-2 text-center">{item.quantity}</td><td className="p-2 text-right">{formatRupiah(item.price)}</td><td className="p-2 text-right">{formatRupiah(item.quantity * item.price)}</td></tr>
              ))}
            </tbody>
          </table>
          <div className="text-right text-xl font-bold mb-4">Total: {formatRupiah(total)}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">{invoice.notes}</div>
        </div>
      </div>
    </div>
  );
}
