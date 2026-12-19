import { useState } from "react";

interface Slide {
  id: string;
  title: string;
  content: string;
  imageUrl: string;
}

export default function CarouselMaker() {
  const [slides, setSlides] = useState<Slide[]>([{ id: "1", title: "", content: "", imageUrl: "" }]);
  const [previewIndex, setPreviewIndex] = useState(0);

  const addSlide = () => setSlides([...slides, { id: Date.now().toString(), title: "", content: "", imageUrl: "" }]);
  const removeSlide = (id: string) => { if (slides.length > 1) setSlides(slides.filter(s => s.id !== id)); };
  const updateSlide = (id: string, field: keyof Slide, value: string) => setSlides(slides.map(s => s.id === id ? { ...s, [field]: value } : s));

  const exportPNG = async () => {
    const { default: html2canvas } = await import("html2canvas");
    const container = document.getElementById("carousel-preview");
    if (container) {
      const canvas = await html2canvas(container);
      const link = document.createElement("a");
      link.download = `carousel-${Date.now()}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <h1 className="text-2xl font-bold">🎠 Pabrik Carousel</h1>
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h2 className="font-semibold">Editor Slide</h2>
          {slides.map((slide, i) => (
            <div key={slide.id} className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 space-y-3">
              <div className="flex justify-between items-center">
                <span className="font-medium">Slide {i + 1}</span>
                <button onClick={() => removeSlide(slide.id)} className="text-red-500 text-sm" disabled={slides.length === 1}>Hapus</button>
              </div>
              <input value={slide.title} onChange={e => updateSlide(slide.id, "title", e.target.value)} placeholder="Judul" className="w-full p-2 border rounded" />
              <textarea value={slide.content} onChange={e => updateSlide(slide.id, "content", e.target.value)} placeholder="Konten" rows={3} className="w-full p-2 border rounded" />
              <input value={slide.imageUrl} onChange={e => updateSlide(slide.id, "imageUrl", e.target.value)} placeholder="URL Gambar (opsional)" className="w-full p-2 border rounded" />
            </div>
          ))}
          <button onClick={addSlide} className="w-full bg-indigo-600 text-white py-2 rounded-lg">+ Tambah Slide</button>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
          <h2 className="font-semibold mb-4">Preview</h2>
          <div id="carousel-preview" className="aspect-[4/3] bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center relative overflow-hidden">
            {slides[previewIndex] && (
              <div className="w-full h-full p-8 flex flex-col items-center justify-center text-center bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/30 dark:to-purple-900/30">
                {slides[previewIndex].imageUrl && <img src={slides[previewIndex].imageUrl} alt="" className="max-h-48 mb-4 rounded" />}
                <h3 className="text-2xl font-bold mb-2">{slides[previewIndex].title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{slides[previewIndex].content}</p>
              </div>
            )}
            {slides.length > 1 && (
              <>
                <button onClick={() => setPreviewIndex((i) => (i - 1 + slides.length) % slides.length)} className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 dark:bg-gray-800/80 p-2 rounded-full shadow">‹</button>
                <button onClick={() => setPreviewIndex((i) => (i + 1) % slides.length)} className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 dark:bg-gray-800/80 p-2 rounded-full shadow">›</button>
              </>
            )}
          </div>
          <div className="flex justify-center gap-2 mt-4">
            {slides.map((_, i) => (
              <button key={i} onClick={() => setPreviewIndex(i)} className={`w-3 h-3 rounded-full ${i === previewIndex ? "bg-indigo-600" : "bg-gray-300 dark:bg-gray-600"}`} />
            ))}
          </div>
          <button onClick={exportPNG} className="w-full mt-4 bg-green-600 text-white py-2 rounded-lg">Ekspor PNG</button>
        </div>
      </div>
    </div>
  );
}
