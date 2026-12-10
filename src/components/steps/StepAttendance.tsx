import { useRef, useState } from 'react';
import { MapPin, Plus, Trash2, UserPlus, Users } from 'lucide-react';
import {
  formatAlamatKehadiran,
  KehadiranItem,
  NotulenData,
} from '../../types/notulen';
import { getSavedDefaultAlamat, saveDefaultAlamat } from '../../utils/storage';

interface StepAttendanceProps {
  data: NotulenData;
  onChange: (patch: Partial<NotulenData>) => void;
}

export function StepAttendance({ data, onChange }: StepAttendanceProps) {
  const initialAlamat = (() => {
    const last = data.kehadiran[data.kehadiran.length - 1];
    if (last) {
      return {
        desaKel: last.desaKel,
        rt: last.rt,
        rw: last.rw,
        kecamatan: last.kecamatan,
        kabupaten: last.kabupaten,
      };
    }
    return getSavedDefaultAlamat();
  })();

  const [nama, setNama] = useState('');
  const [desaKel, setDesaKel] = useState(initialAlamat.desaKel);
  const [rt, setRt] = useState(initialAlamat.rt);
  const [rw, setRw] = useState(initialAlamat.rw);
  const [kecamatan, setKecamatan] = useState(initialAlamat.kecamatan);
  const [kabupaten, setKabupaten] = useState(initialAlamat.kabupaten);

  const namaInputRef = useRef<HTMLInputElement>(null);

  const handleAddAttendee = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedNama = nama.trim();
    if (!trimmedNama) {
      namaInputRef.current?.focus();
      return;
    }

    const alamat = {
      desaKel: desaKel.trim(),
      rt: rt.trim(),
      rw: rw.trim(),
      kecamatan: kecamatan.trim(),
      kabupaten: kabupaten.trim(),
    };

    const newItem: KehadiranItem = {
      id: `hadir-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      nama: trimmedNama,
      ...alamat,
    };

    saveDefaultAlamat(alamat);
    onChange({
      kehadiran: [...data.kehadiran, newItem],
    });

    // Clear only Nama so secretary can rapidly enter the next attendee
    setNama('');
    namaInputRef.current?.focus();
  };

  const handleRemoveAttendee = (id: string) => {
    onChange({
      kehadiran: data.kehadiran.filter((item) => item.id !== id),
    });
  };

  return (
    <div className="space-y-5">
      <form
        onSubmit={handleAddAttendee}
        className="bg-surface border border-surface-border rounded-2xl p-4 sm:p-5 shadow-sm space-y-4"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-sage shrink-0" />
            <h2 className="text-base font-bold text-charcoal">
              Tambah Peserta Hadir
            </h2>
          </div>
          <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-sage-light text-sage">
            {data.kehadiran.length} Hadir
          </span>
        </div>

        {/* Nama */}
        <div>
          <label
            htmlFor="hadir-nama"
            className="block text-sm font-bold text-charcoal mb-1.5"
          >
            Nama Peserta
          </label>
          <input
            ref={namaInputRef}
            id="hadir-nama"
            type="text"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            placeholder="Contoh: Ibu Siti Aminah"
            className="w-full min-h-[48px] px-4 py-2.5 rounded-xl border border-surface-border bg-cream/60 focus:bg-white focus:border-sage focus:outline-none text-base text-charcoal transition-colors"
          />
        </div>

        {/* Alamat */}
        <div className="pt-1 space-y-3 border-t border-surface-border">
          <p className="text-xs font-bold uppercase tracking-wider text-charcoal-muted flex items-center gap-1.5 pt-1">
            <MapPin className="w-3.5 h-3.5 text-sage" />
            <span>Alamat (Otomatis tersimpan untuk peserta berikutnya)</span>
          </p>

          <div>
            <label
              htmlFor="hadir-desa"
              className="block text-xs font-semibold text-charcoal-muted mb-1.5"
            >
              Desa / Kelurahan
            </label>
            <input
              id="hadir-desa"
              type="text"
              value={desaKel}
              onChange={(e) => setDesaKel(e.target.value)}
              placeholder="Contoh: Sukamaju"
              className="w-full min-h-[48px] px-4 py-2.5 rounded-xl border border-surface-border bg-cream/60 focus:bg-white focus:border-sage focus:outline-none text-base text-charcoal transition-colors"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="hadir-rt"
                className="block text-xs font-semibold text-charcoal-muted mb-1.5"
              >
                RT
              </label>
              <input
                id="hadir-rt"
                type="text"
                inputMode="numeric"
                value={rt}
                onChange={(e) => setRt(e.target.value)}
                placeholder="Contoh: 01"
                className="w-full min-h-[48px] px-4 py-2.5 rounded-xl border border-surface-border bg-cream/60 focus:bg-white focus:border-sage focus:outline-none text-base text-charcoal transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="hadir-rw"
                className="block text-xs font-semibold text-charcoal-muted mb-1.5"
              >
                RW
              </label>
              <input
                id="hadir-rw"
                type="text"
                inputMode="numeric"
                value={rw}
                onChange={(e) => setRw(e.target.value)}
                placeholder="Contoh: 09"
                className="w-full min-h-[48px] px-4 py-2.5 rounded-xl border border-surface-border bg-cream/60 focus:bg-white focus:border-sage focus:outline-none text-base text-charcoal transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="hadir-kec"
                className="block text-xs font-semibold text-charcoal-muted mb-1.5"
              >
                Kecamatan
              </label>
              <input
                id="hadir-kec"
                type="text"
                value={kecamatan}
                onChange={(e) => setKecamatan(e.target.value)}
                placeholder="Contoh: Kembaran"
                className="w-full min-h-[48px] px-4 py-2.5 rounded-xl border border-surface-border bg-cream/60 focus:bg-white focus:border-sage focus:outline-none text-base text-charcoal transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="hadir-kab"
                className="block text-xs font-semibold text-charcoal-muted mb-1.5"
              >
                Kabupaten / Kota
              </label>
              <input
                id="hadir-kab"
                type="text"
                value={kabupaten}
                onChange={(e) => setKabupaten(e.target.value)}
                placeholder="Contoh: Banyumas"
                className="w-full min-h-[48px] px-4 py-2.5 rounded-xl border border-surface-border bg-cream/60 focus:bg-white focus:border-sage focus:outline-none text-base text-charcoal transition-colors"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={!nama.trim()}
          className="w-full min-h-[50px] px-4 py-3 rounded-xl bg-sage text-white font-bold text-base hover:bg-sage-dark disabled:opacity-45 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 shadow-sm"
        >
          <Plus className="w-5 h-5" />
          <span>+ Tambah Kehadiran</span>
        </button>
      </form>

      {/* Daftar Peserta yang Sudah Dicatat */}
      <div className="bg-surface border border-surface-border rounded-2xl p-4 sm:p-5 shadow-sm space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-base font-bold text-charcoal flex items-center gap-2">
            <Users className="w-5 h-5 text-sage shrink-0" />
            <span>Daftar Hadir Tercatat</span>
          </h3>
          <span className="text-xs font-semibold text-charcoal-muted">
            {data.kehadiran.length} Orang
          </span>
        </div>

        {data.kehadiran.length > 0 ? (
          <ol className="space-y-2.5">
            {data.kehadiran.map((item, idx) => (
              <li
                key={item.id}
                className="flex items-start gap-3 p-3.5 rounded-xl bg-cream border border-surface-border"
              >
                <span className="w-7 h-7 rounded-lg bg-sage text-white text-sm font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm sm:text-base font-bold text-charcoal leading-snug">
                    {item.nama}
                  </p>
                  <p className="text-xs sm:text-sm text-charcoal-muted mt-0.5 leading-relaxed">
                    {formatAlamatKehadiran(item)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveAttendee(item.id)}
                  aria-label={`Hapus kehadiran ${item.nama}`}
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-charcoal-muted hover:text-terracotta hover:bg-terracotta-light transition-colors shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </li>
            ))}
          </ol>
        ) : (
          <p className="text-xs sm:text-sm text-charcoal-muted italic bg-cream/70 rounded-xl px-4 py-3 border border-dashed border-surface-border">
            Belum ada daftar kehadiran. Isi nama dan alamat di atas, lalu tekan
            &ldquo;+ Tambah Kehadiran&rdquo;.
          </p>
        )}
      </div>
    </div>
  );
}
