import {
  ArrowLeft,
  BookmarkCheck,
  Printer,
  Share2,
} from 'lucide-react';
import { formatAlamatKehadiran, NotulenData } from '../types/notulen';
import { formatTanggalIndonesia, formatWaktuRapat } from '../utils/dateUtils';
import {
  buildWhatsAppUrl,
  copyToClipboard,
  generateWhatsAppSummary,
} from '../utils/whatsappFormatter';

interface DocumentPreviewViewProps {
  notulen: NotulenData;
  source: 'wizard' | 'archive';
  onBack: () => void;
  onSaveToArchive: (notulen: NotulenData) => void;
  onNotify: (type: 'success' | 'error' | 'info', text: string) => void;
}

export function DocumentPreviewView({
  notulen,
  source,
  onBack,
  onSaveToArchive,
  onNotify,
}: DocumentPreviewViewProps) {
  const uploadedFotos = notulen.fotos
    .map((f, idx) => (f ? { ...f, slot: idx + 1 } : null))
    .filter((f): f is NonNullable<typeof f> => f !== null);

  const handleWhatsAppShare = async () => {
    const summary = generateWhatsAppSummary(notulen);
    const copied = await copyToClipboard(summary);

    if (copied) {
      onNotify(
        'success',
        'Ringkasan notulen disalin! Membuka WhatsApp...'
      );
    } else {
      onNotify('info', 'Membuka WhatsApp dengan ringkasan notulen...');
    }

    const url = buildWhatsAppUrl(summary);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-cream pb-12 print:bg-white print:pb-0">
      {/* Top Web Bar (Hidden on Print) */}
      <header className="no-print sticky top-0 z-30 bg-surface/95 backdrop-blur-sm border-b border-surface-border shadow-sm">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 min-h-[42px] px-3 py-1.5 rounded-xl text-sm font-bold text-charcoal hover:bg-cream-subtle transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>
              {source === 'wizard' ? 'Kembali ke Form' : 'Kembali ke Arsip'}
            </span>
          </button>

          <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-sage-light text-sage">
            Pratinjau Dokumen
          </span>
        </div>
      </header>

      {/* Primary 3 Action Buttons (Hidden on Print) */}
      <section
        aria-label="Aksi Dokumen Notulen"
        className="no-print max-w-3xl mx-auto px-4 sm:px-6 pt-5 pb-3"
      >
        <div className="bg-surface border border-surface-border rounded-2xl p-4 shadow-sm space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-charcoal-muted">
            Simpan &amp; Bagikan Hasil Notulen
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={() => onSaveToArchive(notulen)}
              className="min-h-[50px] px-4 py-3 rounded-xl bg-sage hover:bg-sage-dark text-white font-bold text-sm sm:text-base shadow-sm transition-colors flex items-center justify-center gap-2"
            >
              <BookmarkCheck className="w-5 h-5 shrink-0" />
              <span>
                {source === 'archive' ? 'Simpan Perubahan' : 'Simpan ke Arsip'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleWhatsAppShare}
              className="min-h-[50px] px-4 py-3 rounded-xl bg-whatsapp hover:bg-whatsapp-dark text-white font-bold text-sm sm:text-base shadow-sm transition-colors flex items-center justify-center gap-2"
            >
              <Share2 className="w-5 h-5 shrink-0" />
              <span>Salin &amp; Kirim WA</span>
            </button>

            <button
              type="button"
              onClick={handlePrintPdf}
              className="min-h-[50px] px-4 py-3 rounded-xl bg-charcoal hover:bg-charcoal/90 text-white font-bold text-sm sm:text-base shadow-sm transition-colors flex items-center justify-center gap-2"
            >
              <Printer className="w-5 h-5 shrink-0" />
              <span>Unduh / Cetak PDF</span>
            </button>
          </div>
        </div>
      </section>

      {/* Official Letter Sheet (A4 Print Target, Serif Typography) */}
      <main className="print-container max-w-3xl mx-auto px-4 sm:px-6 pt-2 print:px-0 print:pt-0">
        <article className="print-sheet bg-white border border-surface-border rounded-2xl shadow-md p-6 sm:p-10 font-serif text-charcoal">
          {/* Kop Dokumen Resmi */}
          <header className="text-center border-b-2 border-charcoal pb-4 mb-6">
            <p className="font-sans text-xs font-bold tracking-[0.18em] uppercase text-sage mb-1">
              Pemberdayaan Kesejahteraan Keluarga (PKK)
            </p>
            <h1 className="text-xl sm:text-2xl font-bold tracking-wide uppercase text-charcoal">
              NOTULEN PKK GTSI 09
            </h1>
            <p className="text-xs sm:text-sm text-charcoal-muted mt-1 italic">
              Catatan Resmi Pertemuan &amp; Kegiatan Warga GTSI 09
            </p>
          </header>

          {/* Metadata Kegiatan */}
          <section className="mb-6 bg-cream/60 print:bg-gray-50 border border-surface-border rounded-xl p-4">
            <table className="w-full text-sm sm:text-[15px] leading-relaxed">
              <tbody>
                <tr>
                  <td className="font-semibold w-32 sm:w-40 py-1 align-top">
                    Kegiatan
                  </td>
                  <td className="w-4 py-1 align-top">:</td>
                  <td className="font-bold py-1">
                    {notulen.kegiatan?.trim() || '-'}
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold py-1 align-top">
                    Hari / Tanggal
                  </td>
                  <td className="py-1 align-top">:</td>
                  <td className="py-1">
                    {formatTanggalIndonesia(notulen.tanggal)}
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold py-1 align-top">Pukul</td>
                  <td className="py-1 align-top">:</td>
                  <td className="py-1">
                    {formatWaktuRapat(
                      notulen.waktuMulai,
                      notulen.sampaiSelesai,
                      notulen.waktuSelesai
                    )}
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold py-1 align-top">Kehadiran</td>
                  <td className="py-1 align-top">:</td>
                  <td className="py-1">
                    {notulen.kehadiran?.length || 0} Peserta
                  </td>
                </tr>
              </tbody>
            </table>
          </section>

          {/* Daftar Kehadiran Peserta */}
          {notulen.kehadiran && notulen.kehadiran.length > 0 && (
            <section className="mb-6">
              <h2 className="font-bold text-base text-charcoal mb-2">
                Daftar Kehadiran Peserta ({notulen.kehadiran.length} Orang)
              </h2>
              <div className="overflow-x-auto border border-surface-border rounded-xl print:rounded-none">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="bg-sage-light/80 print:bg-gray-100 text-charcoal border-b border-surface-border">
                      <th className="py-2 px-3 font-bold w-10 text-center border-r border-surface-border">
                        No
                      </th>
                      <th className="py-2 px-3 font-bold border-r border-surface-border">
                        Nama
                      </th>
                      <th className="py-2 px-3 font-bold">
                        Alamat (Desa/Kel, RT/RW, Kec, Kab)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {notulen.kehadiran.map((peserta, idx) => (
                      <tr
                        key={peserta.id}
                        className="print-avoid-break border-b last:border-b-0 border-surface-border"
                      >
                        <td className="py-2 px-3 text-center align-top border-r border-surface-border font-semibold">
                          {idx + 1}
                        </td>
                        <td className="py-2 px-3 align-top border-r border-surface-border font-semibold">
                          {peserta.nama}
                        </td>
                        <td className="py-2 px-3 align-top text-charcoal-muted print:text-charcoal">
                          {formatAlamatKehadiran(peserta)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Susunan Acara & Isi Notulen (Poin 1 - 7) */}
          <div className="space-y-5 text-[15px] leading-relaxed">
            {/* Poin 1 */}
            <section className="print-avoid-break">
              <h2 className="font-bold text-base text-charcoal mb-1">
                1. Pembukaan
              </h2>
              <p className="pl-5 whitespace-pre-line">
                {notulen.pembukaan?.trim() || '-'}
              </p>
            </section>

            {/* Poin 2 */}
            <section className="print-avoid-break">
              <h2 className="font-bold text-base text-charcoal mb-1">
                2. Menyanyikan Lagu Mars PKK
              </h2>
              <p className="pl-5">
                {notulen.marsPkkTerlaksana
                  ? 'Terlaksana dengan khidmat.'
                  : 'Belum / tidak terlaksana.'}
                {notulen.marsPkkCatatan?.trim() && (
                  <span className="block text-sm text-charcoal-muted mt-0.5">
                    Catatan: {notulen.marsPkkCatatan.trim()}
                  </span>
                )}
              </p>
            </section>

            {/* Poin 3 */}
            <section className="print-avoid-break">
              <h2 className="font-bold text-base text-charcoal mb-1">
                3. Sambutan Tuan Rumah
              </h2>
              <div className="pl-5 space-y-1">
                {notulen.tuanRumahNama?.trim() && (
                  <p className="font-semibold text-sm text-sage">
                    Tuan Rumah: {notulen.tuanRumahNama.trim()}
                  </p>
                )}
                <p className="whitespace-pre-line">
                  {notulen.tuanRumahSambutan?.trim() || '-'}
                </p>
              </div>
            </section>

            {/* Poin 4 */}
            <section className="print-avoid-break">
              <h2 className="font-bold text-base text-charcoal mb-1">
                4. Sambutan Ketua PKK
              </h2>
              <div className="pl-5 space-y-1">
                {notulen.ketuaPkkNama?.trim() && (
                  <p className="font-semibold text-sm text-sage">
                    Ketua PKK: {notulen.ketuaPkkNama.trim()}
                  </p>
                )}
                <p className="whitespace-pre-line">
                  {notulen.ketuaPkkSambutan?.trim() || '-'}
                </p>
              </div>
            </section>

            {/* Poin 5 */}
            <section>
              <h2 className="font-bold text-base text-charcoal mb-1.5">
                5. Hasil Pertemuan
              </h2>
              {notulen.hasilPertemuan.length > 0 ? (
                <ol className="pl-9 list-decimal space-y-1.5">
                  {notulen.hasilPertemuan.map((poin, idx) => (
                    <li
                      key={`${idx}-${poin.slice(0, 10)}`}
                      className="whitespace-pre-line print-avoid-break"
                    >
                      {poin}
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="pl-5 text-charcoal-muted italic">
                  Tidak ada catatan hasil pertemuan.
                </p>
              )}
            </section>

            {/* Poin 6 */}
            <section>
              <h2 className="font-bold text-base text-charcoal mb-1.5">
                6. Laporan-Laporan
              </h2>
              {notulen.laporanLaporan.length > 0 ? (
                <ul className="pl-5 space-y-2.5">
                  {notulen.laporanLaporan.map((item) => (
                    <li
                      key={item.id}
                      className="print-avoid-break border-l-2 border-sage pl-3"
                    >
                      <span className="block font-bold text-sm text-sage">
                        {item.bidang}
                      </span>
                      <span className="block whitespace-pre-line">
                        {item.isi}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="pl-5 text-charcoal-muted italic">
                  Tidak ada laporan bidang tercatat.
                </p>
              )}
            </section>

            {/* Poin 7 */}
            <section className="print-avoid-break">
              <h2 className="font-bold text-base text-charcoal mb-1">
                7. Penutup
              </h2>
              <p className="pl-5 whitespace-pre-line">
                {notulen.penutup?.trim() || '-'}
              </p>
            </section>
          </div>

          {/* Signature Block */}
          <section className="print-avoid-break mt-10 pt-4 border-t border-surface-border grid grid-cols-2 gap-6 text-sm text-center">
            <div>
              <p className="text-charcoal-muted">Mengetahui,</p>
              <p className="font-bold">Ketua PKK GTSI 09</p>
              <div className="h-14" />
              <p className="font-semibold underline decoration-charcoal-muted/50 underline-offset-4">
                {notulen.ketuaPkkNama?.trim() || '( .................................... )'}
              </p>
            </div>
            <div>
              <p className="text-charcoal-muted">
                GTSI 09, {formatTanggalIndonesia(notulen.tanggal).split(', ')[1] || ''}
              </p>
              <p className="font-bold">Sekretaris / Notulis</p>
              <div className="h-14" />
              <p className="font-semibold underline decoration-charcoal-muted/50 underline-offset-4">
                Pengurus PKK GTSI 09
              </p>
            </div>
          </section>

          {/* Lampiran Foto Dokumentasi (Poin 8) */}
          {uploadedFotos.length > 0 && (
            <section className="mt-8 pt-6 border-t-2 border-charcoal/20">
              <h2 className="font-bold text-base text-charcoal mb-3">
                8. Lampiran Dokumentasi Foto Kegiatan
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-4">
                {uploadedFotos.map((foto) => (
                  <figure
                    key={foto.slot}
                    className="print-avoid-break border border-surface-border rounded-xl overflow-hidden bg-cream/40 print:bg-white"
                  >
                    <div className="aspect-[4/3] w-full bg-gray-100 overflow-hidden">
                      <img
                        src={foto.dataUrl}
                        alt={
                          foto.caption?.trim() || `Dokumentasi Foto ${foto.slot}`
                        }
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <figcaption className="px-3 py-2 text-xs sm:text-sm text-charcoal border-t border-surface-border">
                      <span className="font-bold text-sage mr-1">
                        Foto {foto.slot}:
                      </span>
                      <span>
                        {foto.caption?.trim() || 'Dokumentasi kegiatan rapat PKK'}
                      </span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}
        </article>
      </main>
    </div>
  );
}
