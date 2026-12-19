import { useState } from "react";
import ExpenseTracker from "./components/ExpenseTracker";
import CarouselMaker from "./components/CarouselMaker";
import InvoiceGenerator from "./components/InvoiceGenerator";
import MeetingNotes from "./components/MeetingNotes";

type Tool = "expense" | "carousel" | "invoice" | "meeting" | "home";

const tools: { id: Tool; name: string; icon: string; desc: string; color: string }[] = [
  { id: "expense", name: "Pencatat Pengeluaran", icon: "💰", desc: "Kelola keuangan pribadi, kategori, ekspor/impor JSON", color: "bg-green-500" },
  { id: "carousel", name: "Pabrik Carousel", icon: "🎠", desc: "Buat carousel multi-slide, preview real-time, ekspor PNG", color: "bg-purple-500" },
  { id: "invoice", name: "Mesin Invoice", icon: "🧾", desc: "Generator invoice profesional, cetak ke PDF", color: "bg-blue-500" },
  { id: "meeting", name: "Notulen Meeting", icon: "📝", desc: "Catat meeting, action items, ekspor Markdown", color: "bg-orange-500" },
];

export default function App() {
  const [activeTool, setActiveTool] = useState<Tool>("home");

  const renderTool = () => {
    switch (activeTool) {
      case "expense": return <ExpenseTracker />;
      case "carousel": return <CarouselMaker />;
      case "invoice": return <InvoiceGenerator />;
      case "meeting": return <MeetingNotes />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      {/* Navbar */}
      <nav className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🛠️</span>
              <span className="text-xl font-bold text-gray-900 dark:text-white">Ngepet Tools</span>
            </div>
            <div className="hidden md:flex items-center gap-1">
              {tools.map(t => (
                <button
                  key={t.id}
                  onClick={() => setActiveTool(t.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeTool === t.id
                      ? `${t.color} text-white`
                      : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  }`}
                >
                  {t.icon} {t.name}
                </button>
              ))}
            </div>
            <select
              value={activeTool}
              onChange={e => setActiveTool(e.target.value as Tool)}
              className="md:hidden w-full max-w-xs p-2 border rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            >
              <option value="home">🏠 Beranda</option>
              {tools.map(t => <option key={t.id} value={t.id}>{t.icon} {t.name}</option>)}
            </select>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTool === "home" ? (
          <div className="space-y-8">
            {/* Hero */}
            <div className="text-center py-12">
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                4 Aplikasi Produktivitas <span className="text-indigo-600 dark:text-indigo-400">Siap Pakai</span>
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                Tool-tool praktis untuk keuangan, konten sosial media, invoice, dan notulen meeting.
                Semua data tersimpan di browser (localStorage) — privasi terjaga, tidak perlu database.
              </p>
            </div>

            {/* Tool Cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {tools.map(t => (
                <button
                  key={t.id}
                  onClick={() => setActiveTool(t.id)}
                  className="group bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-700 transition-all hover:shadow-lg"
                >
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-3xl mb-4 ${t.color}/10 group-hover:${t.color}/20 transition-colors`}>
                    {t.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{t.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{t.desc}</p>
                </button>
              ))}
            </div>

            {/* Features */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">✨ Fitur Utama</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
                <div className="p-4">
                  <div className="w-12 h-12 mx-auto mb-3 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center text-2xl">💾</div>
                  <h4 className="font-semibold">Offline First</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Data di localStorage, bisa dipakai offline</p>
                </div>
                <div className="p-4">
                  <div className="w-12 h-12 mx-auto mb-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-2xl">📤</div>
                  <h4 className="font-semibold">Ekspor Data</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">JSON, PNG, PDF, Markdown</p>
                </div>
                <div className="p-4">
                  <div className="w-12 h-12 mx-auto mb-3 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center text-2xl">🌙</div>
                  <h4 className="font-semibold">Dark Mode</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Otomatis mengikuti sistem</p>
                </div>
                <div className="p-4">
                  <div className="w-12 h-12 mx-auto mb-3 bg-orange-100 dark:bg-orange-900/30 rounded-xl flex items-center justify-center text-2xl">📱</div>
                  <h4 className="font-semibold">Responsif</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Bekerja di HP & desktop</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="animate-fade-in">
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={() => setActiveTool("home")}
                className="flex items-center gap-2 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                ← Kembali ke Beranda
              </button>
            </div>
            {renderTool()}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center text-sm text-gray-500 dark:text-gray-400">
          Dibuat dengan ❤️ menggunakan Vite + React + Tailwind CSS
        </div>
      </footer>
    </div>
  );
}
