import { useState } from 'react';
import { ClipboardList, FileCheck2, Plus, Trash2 } from 'lucide-react';
import {
  LAPORAN_BIDANG_OPTIONS,
  LaporanBidang,
  LaporanItem,
  NotulenData,
} from '../../types/notulen';

interface Step3CoreProps {
  data: NotulenData;
  onChange: (patch: Partial<NotulenData>) => void;
}

export function Step3Core({ data, onChange }: Step3CoreProps) {
  const [newHasilText, setNewHasilText] = useState('');
  const [selectedBidang, setSelectedBidang] = useState<LaporanBidang>(
    'Bendahara / Kas PKK'
  );
  const [newLaporanText, setNewLaporanText] = useState('');

  const handleAddHasil = () => {
    const trimmed = newHasilText.trim();
    if (!trimmed) return;
    onChange({
      hasilPertemuan: [...data.hasilPertemuan, trimmed],
    });
    setNewHasilText('');
  };

  const handleRemoveHasil = (index: number) => {
    onChange({
      hasilPertemuan: data.hasilPertemuan.filter((_, i) => i !== index),
    });
  };

  const handleAddLaporan = () => {
    const trimmed = newLaporanText.trim();
    if (!trimmed) return;
    const item: LaporanItem = {
      id: `lap-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      bidang: selectedBidang,
      isi: trimmed,
    };
    onChange({
      laporanLaporan: [...data.laporanLaporan, item],
    });
    setNewLaporanText('');
  };

  const handleRemoveLaporan = (id: string) => {
    onChange({
      laporanLaporan: data.laporanLaporan.filter((item) => item.id !== id),
    });
  };

  return (
    <div className="space-y-5">
      {/* 5. Hasil Pertemuan (Dinamis) */}
      <div className="bg-surface border border-surface-border rounded-2xl p-4 sm:p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <FileCheck2 className="w-5 h-5 text-sage shrink-0" />
            <h3 className="text-base font-bold text-charcoal">
              5. Hasil Pertemuan
            </h3>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-sage-light text-sage">
            {data.hasilPertemuan.length} Poin
          </span>
        </div>

        <div className="space-y-2.5">
          <label htmlFor="hasil-input" className="sr-only">
            Tulis poin hasil pertemuan
          </label>
          <textarea
            id="hasil-input"
            rows={2}
            value={newHasilText}
            onChange={(e) => setNewHasilText(e.target.value)}
            placeholder="Tulis keputusan atau kesepakatan rapat di sini..."
            className="w-full px-4 py-3 rounded-xl border border-surface-border bg-cream/60 focus:bg-white focus:border-sage focus:outline-none text-base text-charcoal leading-relaxed transition-colors"
          />
          <button
            type="button"
            onClick={handleAddHasil}
            disabled={!newHasilText.trim()}
            className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-sage text-white font-semibold text-base hover:bg-sage-dark disabled:opacity-45 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 shadow-sm"
          >
            <Plus className="w-5 h-5" />
            <span>+ Tambah Poin</span>
          </button>
        </div>

        {data.hasilPertemuan.length > 0 ? (
          <ol className="space-y-2.5 pt-1">
            {data.hasilPertemuan.map((poin, idx) => (
              <li
                key={`${idx}-${poin.slice(0, 12)}`}
                className="flex items-start gap-3 p-3.5 rounded-xl bg-cream border border-surface-border"
              >
                <span className="w-7 h-7 rounded-lg bg-sage text-white text-sm font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <p className="flex-1 text-sm sm:text-base text-charcoal leading-relaxed whitespace-pre-line">
                  {poin}
                </p>
                <button
                  type="button"
                  onClick={() => handleRemoveHasil(idx)}
                  aria-label={`Hapus poin nomor ${idx + 1}`}
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-charcoal-muted hover:text-terracotta hover:bg-terracotta-light transition-colors shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </li>
            ))}
          </ol>
        ) : (
          <p className="text-xs sm:text-sm text-charcoal-muted italic bg-cream/70 rounded-xl px-4 py-3 border border-dashed border-surface-border">
            Belum ada poin hasil pertemuan. Ketik di atas lalu tekan &ldquo;+
            Tambah Poin&rdquo;.
          </p>
        )}
      </div>

      {/* 6. Laporan-Laporan (Dinamis) */}
      <div className="bg-surface border border-surface-border rounded-2xl p-4 sm:p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ClipboardList className="w-5 h-5 text-sage shrink-0" />
            <h3 className="text-base font-bold text-charcoal">
              6. Laporan-Laporan
            </h3>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-sage-light text-sage">
            {data.laporanLaporan.length} Laporan
          </span>
        </div>

        <div className="space-y-3">
          <div>
            <label
              htmlFor="laporan-bidang-select"
              className="block text-xs font-semibold text-charcoal-muted mb-1.5"
            >
              Pilih Kategori / Bidang
            </label>
            <select
              id="laporan-bidang-select"
              value={selectedBidang}
              onChange={(e) =>
                setSelectedBidang(e.target.value as LaporanBidang)
              }
              className="w-full min-h-[48px] px-4 py-2.5 rounded-xl border border-surface-border bg-cream/60 focus:bg-white focus:border-sage focus:outline-none text-base font-medium text-charcoal transition-colors"
            >
              {LAPORAN_BIDANG_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="laporan-isi-input"
              className="block text-xs font-semibold text-charcoal-muted mb-1.5"
            >
              Isi Laporan
            </label>
            <textarea
              id="laporan-isi-input"
              rows={3}
              value={newLaporanText}
              onChange={(e) => setNewLaporanText(e.target.value)}
              placeholder="Contoh: Saldo kas akhir bulan Rp2.700.000, pemasukan arisan Rp680.000..."
              className="w-full px-4 py-3 rounded-xl border border-surface-border bg-cream/60 focus:bg-white focus:border-sage focus:outline-none text-base text-charcoal leading-relaxed transition-colors"
            />
          </div>

          <button
            type="button"
            onClick={handleAddLaporan}
            disabled={!newLaporanText.trim()}
            className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-sage text-white font-semibold text-base hover:bg-sage-dark disabled:opacity-45 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 shadow-sm"
          >
            <Plus className="w-5 h-5" />
            <span>+ Tambah Laporan</span>
          </button>
        </div>

        {data.laporanLaporan.length > 0 ? (
          <div className="space-y-2.5 pt-1">
            {data.laporanLaporan.map((item) => (
              <div
                key={item.id}
                className="p-3.5 rounded-xl bg-cream border border-surface-border flex items-start justify-between gap-3"
              >
                <div className="space-y-1.5 flex-1">
                  <span className="inline-block px-2.5 py-0.5 rounded-md bg-sage-light text-sage text-xs font-bold border border-sage-border">
                    {item.bidang}
                  </span>
                  <p className="text-sm sm:text-base text-charcoal leading-relaxed whitespace-pre-line">
                    {item.isi}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveLaporan(item.id)}
                  aria-label={`Hapus laporan ${item.bidang}`}
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-charcoal-muted hover:text-terracotta hover:bg-terracotta-light transition-colors shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs sm:text-sm text-charcoal-muted italic bg-cream/70 rounded-xl px-4 py-3 border border-dashed border-surface-border">
            Belum ada laporan bidang ditambahkan.
          </p>
        )}
      </div>

      {/* 7. Penutup */}
      <div className="bg-surface border border-surface-border rounded-2xl p-4 sm:p-5 shadow-sm space-y-2.5">
        <label
          htmlFor="penutup-input"
          className="block text-base font-bold text-charcoal"
        >
          7. Penutup
        </label>
        <p className="text-xs text-charcoal-muted">
          Teks penutup bawaan dapat disesuaikan jika ada pengumuman tambahan.
        </p>
        <textarea
          id="penutup-input"
          rows={3}
          value={data.penutup}
          onChange={(e) => onChange({ penutup: e.target.value })}
          placeholder="Acara ditutup dengan doa penutup majelis dan ramah tamah."
          className="w-full px-4 py-3 rounded-xl border border-surface-border bg-cream/60 focus:bg-white focus:border-sage focus:outline-none text-base text-charcoal leading-relaxed transition-colors"
        />
      </div>
    </div>
  );
}
