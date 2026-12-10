const HARI_ID = [
  'Minggu',
  'Senin',
  'Selasa',
  'Rabu',
  'Kamis',
  'Jumat',
  'Sabtu',
];

const BULAN_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

function parseIsoDate(isoDate: string): Date | null {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return null;
  const [year, month, day] = isoDate.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }
  return date;
}

export function formatTanggalIndonesia(isoDate: string): string {
  const date = parseIsoDate(isoDate);
  if (!date) return 'Tanggal belum dipilih';
  const hari = HARI_ID[date.getDay()];
  const tanggal = date.getDate();
  const bulan = BULAN_ID[date.getMonth()];
  const tahun = date.getFullYear();
  return `${hari}, ${tanggal} ${bulan} ${tahun}`;
}

export function formatBulanTahun(isoDate: string): string {
  const date = parseIsoDate(isoDate);
  if (!date) return 'Lainnya';
  return `${BULAN_ID[date.getMonth()]} ${date.getFullYear()}`;
}

export function formatWaktuRapat(
  waktuMulai: string,
  sampaiSelesai: boolean,
  waktuSelesai?: string
): string {
  const start = waktuMulai ? `${waktuMulai.replace(':', '.')} WIB` : 'Belum diisi';
  if (!waktuMulai) return start;
  if (sampaiSelesai) {
    return `${start} s/d Selesai`;
  }
  if (waktuSelesai) {
    return `${start} – ${waktuSelesai.replace(':', '.')} WIB`;
  }
  return start;
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export function formatRelativeDraftTime(isoTimestamp: string): string {
  const parsed = new Date(isoTimestamp);
  if (Number.isNaN(parsed.getTime())) return '';
  const hh = String(parsed.getHours()).padStart(2, '0');
  const min = String(parsed.getMinutes()).padStart(2, '0');
  return `${parsed.getDate()} ${BULAN_ID[parsed.getMonth()]} ${parsed.getFullYear()}, pukul ${hh}.${min}`;
}
