import { Calendar, Clock, Sparkles } from 'lucide-react';
import { KEGIATAN_QUICK_CHIPS, NotulenData } from '../../types/notulen';
import { formatTanggalIndonesia } from '../../utils/dateUtils';

interface Step1InfoProps {
  data: NotulenData;
  onChange: (patch: Partial<NotulenData>) => void;
}

export function Step1Info({ data, onChange }: Step1InfoProps) {
  return (
    <div className="space-y-5">
      {/* Kegiatan */}
      <div className="bg-surface border border-surface-border rounded-2xl p-4 sm:p-5 shadow-sm space-y-3">
        <label
          htmlFor="kegiatan-input"
          className="block text-base font-bold text-charcoal"
        >
          Nama Kegiatan / Agenda Rapat
        </label>
        <input
          id="kegiatan-input"
          type="text"
          value={data.kegiatan}
          onChange={(e) => onChange({ kegiatan: e.target.value })}
          placeholder="Contoh: Pertemuan Rutin Bulanan PKK"
          className="w-full min-h-[50px] px-4 py-3 rounded-xl border border-surface-border bg-cream/60 focus:bg-white focus:border-sage focus:outline-none text-base text-charcoal transition-colors"
        />

        <div className="pt-1">
          <p className="text-xs font-semibold text-charcoal-muted flex items-center gap-1.5 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-terracotta" />
            <span>Pilihan cepat (ketuk untuk mengisi):</span>
          </p>
          <div className="flex flex-wrap gap-2">
            {KEGIATAN_QUICK_CHIPS.map((chip) => {
              const isSelected = data.kegiatan.trim() === chip;
              return (
                <button
                  key={chip}
                  type="button"
                  onClick={() => onChange({ kegiatan: chip })}
                  className={`min-h-[42px] px-3.5 py-2 rounded-xl text-sm font-semibold border transition-colors ${
                    isSelected
                      ? 'bg-sage text-white border-sage shadow-sm'
                      : 'bg-cream text-charcoal border-surface-border hover:border-sage-border hover:bg-sage-light/60'
                  }`}
                >
                  {chip}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Waktu (Date Picker) */}
      <div className="bg-surface border border-surface-border rounded-2xl p-4 sm:p-5 shadow-sm space-y-3">
        <label
          htmlFor="tanggal-input"
          className="flex items-center gap-2 text-base font-bold text-charcoal"
        >
          <Calendar className="w-5 h-5 text-sage" />
          <span>Hari &amp; Tanggal Pelaksanaan</span>
        </label>
        <input
          id="tanggal-input"
          type="date"
          value={data.tanggal}
          onChange={(e) => onChange({ tanggal: e.target.value })}
          className="w-full min-h-[50px] px-4 py-3 rounded-xl border border-surface-border bg-cream/60 focus:bg-white focus:border-sage focus:outline-none text-base text-charcoal transition-colors"
        />
        <div className="px-4 py-3 rounded-xl bg-sage-light border border-sage-border flex items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-sage">
            Format Surat:
          </span>
          <span className="text-sm sm:text-base font-bold text-sage text-right">
            {formatTanggalIndonesia(data.tanggal)}
          </span>
        </div>
      </div>

      {/* Pukul (Time Picker + s/d Selesai) */}
      <div className="bg-surface border border-surface-border rounded-2xl p-4 sm:p-5 shadow-sm space-y-4">
        <label
          htmlFor="waktu-mulai-input"
          className="flex items-center gap-2 text-base font-bold text-charcoal"
        >
          <Clock className="w-5 h-5 text-sage" />
          <span>Pukul / Waktu Rapat</span>
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <span className="block text-xs font-semibold text-charcoal-muted mb-1.5">
              Jam Mulai (WIB)
            </span>
            <input
              id="waktu-mulai-input"
              type="time"
              value={data.waktuMulai}
              onChange={(e) => onChange({ waktuMulai: e.target.value })}
              className="w-full min-h-[50px] px-4 py-3 rounded-xl border border-surface-border bg-cream/60 focus:bg-white focus:border-sage focus:outline-none text-base text-charcoal transition-colors"
            />
          </div>

          {!data.sampaiSelesai && (
            <div>
              <span className="block text-xs font-semibold text-charcoal-muted mb-1.5">
                Jam Selesai (Opsional)
              </span>
              <input
                id="waktu-selesai-input"
                type="time"
                value={data.waktuSelesai || ''}
                onChange={(e) => onChange({ waktuSelesai: e.target.value })}
                className="w-full min-h-[50px] px-4 py-3 rounded-xl border border-surface-border bg-cream/60 focus:bg-white focus:border-sage focus:outline-none text-base text-charcoal transition-colors"
              />
            </div>
          )}
        </div>

        <label
          htmlFor="sampai-selesai-checkbox"
          className={`flex items-center gap-3.5 p-3.5 rounded-xl border-2 cursor-pointer transition-colors min-h-[52px] ${
            data.sampaiSelesai
              ? 'bg-sage-light/70 border-sage text-charcoal'
              : 'bg-cream/50 border-surface-border text-charcoal-muted'
          }`}
        >
          <input
            id="sampai-selesai-checkbox"
            type="checkbox"
            checked={data.sampaiSelesai}
            onChange={(e) => onChange({ sampaiSelesai: e.target.checked })}
            className="w-5 h-5 rounded accent-sage shrink-0 cursor-pointer"
          />
          <div>
            <span className="block text-base font-bold text-charcoal">
              s/d Selesai
            </span>
            <span className="block text-xs text-charcoal-muted">
              Centang jika waktu berakhir menyesuaikan jalannya rapat
            </span>
          </div>
        </label>
      </div>
    </div>
  );
}
