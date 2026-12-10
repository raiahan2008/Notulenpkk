import { Check, Home, Music, UserCheck } from 'lucide-react';
import { NotulenData } from '../../types/notulen';
import { saveKetuaName } from '../../utils/storage';

interface Step2OpeningProps {
  data: NotulenData;
  onChange: (patch: Partial<NotulenData>) => void;
}

export function Step2Opening({ data, onChange }: Step2OpeningProps) {
  const handleKetuaNameChange = (value: string) => {
    onChange({ ketuaPkkNama: value });
    saveKetuaName(value);
  };

  return (
    <div className="space-y-5">
      {/* 1. Pembukaan */}
      <div className="bg-surface border border-surface-border rounded-2xl p-4 sm:p-5 shadow-sm space-y-2.5">
        <label
          htmlFor="pembukaan-input"
          className="block text-base font-bold text-charcoal"
        >
          1. Pembukaan
        </label>
        <p className="text-xs text-charcoal-muted">
          Teks bawaan dapat langsung diedit sesuai jalannya acara.
        </p>
        <textarea
          id="pembukaan-input"
          rows={3}
          value={data.pembukaan}
          onChange={(e) => onChange({ pembukaan: e.target.value })}
          placeholder="Acara dibuka tepat waktu dengan bacaan Basmalah bersama-sama."
          className="w-full px-4 py-3 rounded-xl border border-surface-border bg-cream/60 focus:bg-white focus:border-sage focus:outline-none text-base text-charcoal leading-relaxed transition-colors"
        />
      </div>

      {/* 2. Menyanyikan Lagu Mars PKK */}
      <div className="bg-surface border border-surface-border rounded-2xl p-4 sm:p-5 shadow-sm space-y-3.5">
        <div className="flex items-center gap-2">
          <Music className="w-5 h-5 text-sage shrink-0" />
          <h3 className="text-base font-bold text-charcoal">
            2. Menyanyikan Lagu Mars PKK
          </h3>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={data.marsPkkTerlaksana}
          onClick={() =>
            onChange({ marsPkkTerlaksana: !data.marsPkkTerlaksana })
          }
          className={`w-full min-h-[56px] px-4 py-3.5 rounded-xl border-2 flex items-center justify-between gap-3 text-left transition-colors ${
            data.marsPkkTerlaksana
              ? 'bg-sage-light border-sage text-charcoal'
              : 'bg-cream border-surface-border text-charcoal-muted'
          }`}
        >
          <div>
            <span className="block text-base font-bold text-charcoal">
              Terlaksana dengan khidmat
            </span>
            <span className="block text-xs text-charcoal-muted mt-0.5">
              {data.marsPkkTerlaksana
                ? 'Aktif — Tercatat terlaksana dengan khidmat'
                : 'Nonaktif — Ketuk untuk menandai terlaksana'}
            </span>
          </div>
          <span
            className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border transition-colors ${
              data.marsPkkTerlaksana
                ? 'bg-sage border-sage text-white'
                : 'bg-white border-surface-border text-transparent'
            }`}
          >
            <Check className="w-4 h-4 stroke-[3]" />
          </span>
        </button>

        <div>
          <label
            htmlFor="mars-catatan-input"
            className="block text-xs font-semibold text-charcoal-muted mb-1.5"
          >
            Catatan Opsional (misal nama dirigen / pemandu lagu)
          </label>
          <input
            id="mars-catatan-input"
            type="text"
            value={data.marsPkkCatatan}
            onChange={(e) => onChange({ marsPkkCatatan: e.target.value })}
            placeholder="Contoh: Dipandu oleh Ibu Ratna Dewi"
            className="w-full min-h-[48px] px-4 py-2.5 rounded-xl border border-surface-border bg-cream/60 focus:bg-white focus:border-sage focus:outline-none text-base text-charcoal transition-colors"
          />
        </div>
      </div>

      {/* 3. Sambutan Tuan Rumah */}
      <div className="bg-surface border border-surface-border rounded-2xl p-4 sm:p-5 shadow-sm space-y-3.5">
        <div className="flex items-center gap-2">
          <Home className="w-5 h-5 text-sage shrink-0" />
          <h3 className="text-base font-bold text-charcoal">
            3. Sambutan Tuan Rumah
          </h3>
        </div>

        <div>
          <label
            htmlFor="tuan-rumah-nama"
            className="block text-xs font-semibold text-charcoal-muted mb-1.5"
          >
            Nama Tuan Rumah
          </label>
          <input
            id="tuan-rumah-nama"
            type="text"
            value={data.tuanRumahNama}
            onChange={(e) => onChange({ tuanRumahNama: e.target.value })}
            placeholder="Contoh: Ibu Hj. Siti Aminah (Blok C2)"
            className="w-full min-h-[48px] px-4 py-2.5 rounded-xl border border-surface-border bg-cream/60 focus:bg-white focus:border-sage focus:outline-none text-base text-charcoal transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="tuan-rumah-sambutan"
            className="block text-xs font-semibold text-charcoal-muted mb-1.5"
          >
            Poin Sambutan Tuan Rumah
          </label>
          <textarea
            id="tuan-rumah-sambutan"
            rows={3}
            value={data.tuanRumahSambutan}
            onChange={(e) => onChange({ tuanRumahSambutan: e.target.value })}
            placeholder="Catat inti ucapan terima kasih atau pesan dari tuan rumah..."
            className="w-full px-4 py-3 rounded-xl border border-surface-border bg-cream/60 focus:bg-white focus:border-sage focus:outline-none text-base text-charcoal leading-relaxed transition-colors"
          />
        </div>
      </div>

      {/* 4. Sambutan Ketua PKK */}
      <div className="bg-surface border border-surface-border rounded-2xl p-4 sm:p-5 shadow-sm space-y-3.5">
        <div className="flex items-center gap-2">
          <UserCheck className="w-5 h-5 text-sage shrink-0" />
          <h3 className="text-base font-bold text-charcoal">
            4. Sambutan Ketua PKK
          </h3>
        </div>

        <div>
          <label
            htmlFor="ketua-pkk-nama"
            className="block text-xs font-semibold text-charcoal-muted mb-1.5"
          >
            Nama Ketua PKK{' '}
            <span className="text-sage font-normal">
              (tersimpan otomatis untuk rapat berikutnya)
            </span>
          </label>
          <input
            id="ketua-pkk-nama"
            type="text"
            value={data.ketuaPkkNama}
            onChange={(e) => handleKetuaNameChange(e.target.value)}
            placeholder="Contoh: Ibu Dra. Endang Susilowati"
            className="w-full min-h-[48px] px-4 py-2.5 rounded-xl border border-surface-border bg-cream/60 focus:bg-white focus:border-sage focus:outline-none text-base text-charcoal transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="ketua-pkk-sambutan"
            className="block text-xs font-semibold text-charcoal-muted mb-1.5"
          >
            Poin Sambutan / Arahan Ketua PKK
          </label>
          <textarea
            id="ketua-pkk-sambutan"
            rows={4}
            value={data.ketuaPkkSambutan}
            onChange={(e) => onChange({ ketuaPkkSambutan: e.target.value })}
            placeholder="Catat pesan penting, arahan program, atau pengingat untuk warga..."
            className="w-full px-4 py-3 rounded-xl border border-surface-border bg-cream/60 focus:bg-white focus:border-sage focus:outline-none text-base text-charcoal leading-relaxed transition-colors"
          />
        </div>
      </div>
    </div>
  );
}
