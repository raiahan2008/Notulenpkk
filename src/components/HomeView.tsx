import {
  Calendar,
  Clock,
  FilePlus2,
  FileText,
  FolderOpen,
  Image as ImageIcon,
  Lock,
  LockOpen,
  Play,
  Trash2,
  Users,
} from 'lucide-react';
import { NotulenData, NotulenDraftState } from '../types/notulen';
import {
  formatBulanTahun,
  formatRelativeDraftTime,
  formatTanggalIndonesia,
  formatWaktuRapat,
} from '../utils/dateUtils';

interface HomeViewProps {
  archives: NotulenData[];
  draft: NotulenDraftState | null;
  pinUnlocked: boolean;
  onCreateNew: () => void;
  onResumeDraft: () => void;
  onDiscardDraft: () => void;
  onOpenArchive: (item: NotulenData) => void;
  onRequestDeleteArchive: (item: NotulenData) => void;
  onLockPin: () => void;
}

export function HomeView({
  archives,
  draft,
  pinUnlocked,
  onCreateNew,
  onResumeDraft,
  onDiscardDraft,
  onOpenArchive,
  onRequestDeleteArchive,
  onLockPin,
}: HomeViewProps) {
  // Group archives by Bulan Tahun preserving newest-first order
  const groupedArchives = archives.reduce<
    Array<{ monthLabel: string; items: NotulenData[] }>
  >((groups, item) => {
    const label = formatBulanTahun(item.tanggal);
    const existing = groups.find((g) => g.monthLabel === label);
    if (existing) {
      existing.items.push(item);
    } else {
      groups.push({ monthLabel: label, items: [item] });
    }
    return groups;
  }, []);

  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <header className="bg-sage text-white shadow-sm">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-6 pb-7">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-xs font-semibold tracking-wide uppercase mb-2.5">
                <FileText className="w-3.5 h-3.5" />
                <span>PKK Tingkat RT/RW</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
                NOTULEN PKK GTSI 09
              </h1>
              <p className="text-sm sm:text-base text-white/85 mt-1">
                Arsip &amp; Pencatatan Rapat Digital
              </p>
            </div>

            {pinUnlocked ? (
              <button
                type="button"
                onClick={onLockPin}
                title="Kunci kembali akses pengurus"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-semibold transition-colors shrink-0"
              >
                <LockOpen className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Mode Pengurus</span>
              </button>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 text-xs font-medium text-white/80 shrink-0">
                <Lock className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Terkunci PIN</span>
              </span>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-6 space-y-6 pb-12">
        {/* Primary CTA */}
        <section aria-label="Buat Notulen Baru">
          <button
            type="button"
            onClick={onCreateNew}
            className="w-full min-h-[60px] px-5 py-4 rounded-2xl bg-sage hover:bg-sage-dark active:scale-[0.99] text-white font-bold text-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-3"
          >
            <FilePlus2 className="w-6 h-6 shrink-0" />
            <span>+ Buat Notulen Baru</span>
          </button>
        </section>

        {/* Draft Banner */}
        {draft && (
          <section
            aria-label="Draf Rapat Belum Selesai"
            className="rounded-2xl bg-terracotta-light border-2 border-terracotta-border p-4 sm:p-5 shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-terracotta text-white text-xs font-bold uppercase tracking-wide mb-2">
                  Draf Tersimpan • Langkah {draft.step}/5
                </span>
                <h2 className="text-base sm:text-lg font-bold text-charcoal">
                  Lanjutkan draf rapat terakhir?
                </h2>
                <p className="text-sm text-charcoal-muted mt-1">
                  {draft.data.kegiatan?.trim()
                    ? draft.data.kegiatan
                    : 'Kegiatan belum diberi judul'}
                  {draft.data.updatedAt && (
                    <span className="block text-xs mt-0.5">
                      Terakhir diubah:{' '}
                      {formatRelativeDraftTime(draft.data.updatedAt)}
                    </span>
                  )}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 mt-4">
              <button
                type="button"
                onClick={onResumeDraft}
                className="flex-1 min-h-[46px] px-4 py-2.5 rounded-xl bg-terracotta text-white font-semibold text-sm sm:text-base hover:opacity-95 transition-opacity flex items-center justify-center gap-2 shadow-sm"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Lanjutkan Draf</span>
              </button>
              <button
                type="button"
                onClick={onDiscardDraft}
                className="min-h-[46px] px-4 py-2.5 rounded-xl bg-white border border-terracotta-border text-terracotta font-semibold text-sm sm:text-base hover:bg-cream transition-colors flex items-center justify-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                <span>Hapus Draf</span>
              </button>
            </div>
          </section>
        )}

        {/* Monthly Archive List */}
        <section aria-label="Daftar Arsip Bulanan" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-charcoal flex items-center gap-2">
              <FolderOpen className="w-5 h-5 text-sage" />
              <span>Arsip Notulen Bulanan</span>
            </h2>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-cream-subtle text-charcoal-muted border border-surface-border">
              {archives.length} Dokumen
            </span>
          </div>

          {archives.length === 0 ? (
            <div className="bg-surface border border-surface-border rounded-2xl p-8 text-center">
              <div className="w-14 h-14 rounded-2xl bg-sage-light text-sage flex items-center justify-center mx-auto mb-3">
                <FileText className="w-7 h-7" />
              </div>
              <h3 className="text-base font-bold text-charcoal">
                Belum ada arsip notulen
              </h3>
              <p className="text-sm text-charcoal-muted mt-1 max-w-xs mx-auto">
                Tekan tombol &ldquo;+ Buat Notulen Baru&rdquo; di atas untuk mulai
                mencatat rapat PKK.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {groupedArchives.map((group) => (
                <div key={group.monthLabel} className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-sage bg-sage-light px-3 py-1 rounded-full border border-sage-border">
                      {group.monthLabel}
                    </span>
                    <div className="h-px flex-1 bg-surface-border" />
                  </div>

                  <div className="space-y-3">
                    {group.items.map((item) => {
                      const photoCount = item.fotos.filter(Boolean).length;
                      return (
                        <article
                          key={item.id}
                          className="bg-surface border border-surface-border rounded-2xl p-4 sm:p-5 shadow-sm hover:border-sage-border transition-colors"
                        >
                          <div className="space-y-3">
                            <div>
                              <h3 className="text-base sm:text-lg font-bold text-charcoal leading-snug">
                                {item.kegiatan || 'Notulen Rapat PKK'}
                              </h3>
                              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-2 text-sm text-charcoal-muted">
                                <span className="inline-flex items-center gap-1.5">
                                  <Calendar className="w-4 h-4 text-sage shrink-0" />
                                  <span>
                                    {formatTanggalIndonesia(item.tanggal)}
                                  </span>
                                </span>
                                <span className="inline-flex items-center gap-1.5">
                                  <Clock className="w-4 h-4 text-sage shrink-0" />
                                  <span>
                                    {formatWaktuRapat(
                                      item.waktuMulai,
                                      item.sampaiSelesai,
                                      item.waktuSelesai
                                    )}
                                  </span>
                                </span>
                              </div>
                            </div>

                            {/* Metadata pills */}
                            <div className="flex flex-wrap gap-2 text-xs font-medium text-charcoal-muted">
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cream border border-surface-border">
                                <Users className="w-3.5 h-3.5 text-sage" />
                                <span>{item.kehadiran?.length || 0} Hadir</span>
                              </span>
                              <span className="px-2.5 py-1 rounded-lg bg-cream border border-surface-border">
                                {item.hasilPertemuan.length} Hasil Rapat
                              </span>
                              <span className="px-2.5 py-1 rounded-lg bg-cream border border-surface-border">
                                {item.laporanLaporan.length} Laporan Bidang
                              </span>
                              {photoCount > 0 && (
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sage-light/70 text-sage border border-sage-border">
                                  <ImageIcon className="w-3.5 h-3.5" />
                                  <span>{photoCount} Foto</span>
                                </span>
                              )}
                            </div>

                            {/* Card Actions */}
                            <div className="flex items-center gap-2.5 pt-1">
                              <button
                                type="button"
                                onClick={() => onOpenArchive(item)}
                                className="flex-1 min-h-[46px] px-4 py-2.5 rounded-xl bg-sage-light text-sage hover:bg-sage hover:text-white border border-sage-border font-semibold text-sm sm:text-base transition-colors flex items-center justify-center gap-2"
                              >
                                <FileText className="w-4 h-4 shrink-0" />
                                <span>Lihat / Unduh PDF</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => onRequestDeleteArchive(item)}
                                aria-label={`Hapus arsip ${item.kegiatan}`}
                                title="Hapus arsip"
                                className="min-h-[46px] px-3.5 py-2.5 rounded-xl bg-white border border-surface-border text-charcoal-muted hover:text-terracotta hover:border-terracotta-border hover:bg-terracotta-light transition-colors flex items-center justify-center gap-1.5 text-sm font-semibold"
                              >
                                <Trash2 className="w-4 h-4" />
                                <span className="hidden sm:inline">Hapus</span>
                              </button>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
