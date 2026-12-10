import { formatAlamatKehadiran, NotulenData } from '../types/notulen';
import { formatTanggalIndonesia, formatWaktuRapat } from './dateUtils';

export function generateWhatsAppSummary(notulen: NotulenData): string {
  const lines: string[] = [];

  lines.push('*NOTULEN RAPAT PKK GTSI 09*');
  lines.push('━━━━━━━━━━━━━━━━━━━━');
  lines.push(`*Kegiatan:* ${notulen.kegiatan || '-'}`);
  lines.push(`*Hari/Tanggal:* ${formatTanggalIndonesia(notulen.tanggal)}`);
  lines.push(
    `*Pukul:* ${formatWaktuRapat(notulen.waktuMulai, notulen.sampaiSelesai, notulen.waktuSelesai)}`
  );
  lines.push(`*Kehadiran:* ${notulen.kehadiran?.length || 0} Peserta`);
  lines.push('');

  if (notulen.kehadiran && notulen.kehadiran.length > 0) {
    lines.push(`*Daftar Kehadiran (${notulen.kehadiran.length} Orang)*`);
    notulen.kehadiran.forEach((peserta, idx) => {
      lines.push(
        `${idx + 1}. ${peserta.nama} — ${formatAlamatKehadiran(peserta)}`
      );
    });
    lines.push('');
  }

  lines.push('*1. Pembukaan*');
  lines.push(notulen.pembukaan?.trim() || '-');
  lines.push('');

  lines.push('*2. Menyanyikan Lagu Mars PKK*');
  const marsStatus = notulen.marsPkkTerlaksana
    ? 'Terlaksana dengan khidmat'
    : 'Belum / Tidak terlaksana';
  lines.push(
    notulen.marsPkkCatatan?.trim()
      ? `${marsStatus} (${notulen.marsPkkCatatan.trim()})`
      : marsStatus
  );
  lines.push('');

  lines.push('*3. Sambutan Tuan Rumah*');
  if (notulen.tuanRumahNama?.trim()) {
    lines.push(`_Oleh: ${notulen.tuanRumahNama.trim()}_`);
  }
  lines.push(notulen.tuanRumahSambutan?.trim() || '-');
  lines.push('');

  lines.push('*4. Sambutan Ketua PKK*');
  if (notulen.ketuaPkkNama?.trim()) {
    lines.push(`_Oleh: ${notulen.ketuaPkkNama.trim()}_`);
  }
  lines.push(notulen.ketuaPkkSambutan?.trim() || '-');
  lines.push('');

  lines.push('*5. Hasil Pertemuan*');
  if (notulen.hasilPertemuan.length > 0) {
    notulen.hasilPertemuan.forEach((poin, idx) => {
      lines.push(`${idx + 1}. ${poin}`);
    });
  } else {
    lines.push('-');
  }
  lines.push('');

  lines.push('*6. Laporan-Laporan*');
  if (notulen.laporanLaporan.length > 0) {
    notulen.laporanLaporan.forEach((item) => {
      lines.push(`• *${item.bidang}:* ${item.isi}`);
    });
  } else {
    lines.push('-');
  }
  lines.push('');

  lines.push('*7. Penutup*');
  lines.push(notulen.penutup?.trim() || '-');

  const photoCount = notulen.fotos.filter(Boolean).length;
  if (photoCount > 0) {
    lines.push('');
    lines.push(`_Lampiran: ${photoCount} foto dokumentasi tersimpan di dokumen PDF notulen._`);
  }

  return lines.join('\n');
}

export async function copyToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    textarea.style.top = '-9999px';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function buildWhatsAppUrl(text: string): string {
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
