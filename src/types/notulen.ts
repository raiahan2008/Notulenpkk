export type LaporanBidang =
  | 'Bendahara / Kas PKK'
  | 'Sekretaris'
  | 'Pokja I'
  | 'Pokja II'
  | 'Pokja III'
  | 'Pokja IV';

export const LAPORAN_BIDANG_OPTIONS: LaporanBidang[] = [
  'Bendahara / Kas PKK',
  'Sekretaris',
  'Pokja I',
  'Pokja II',
  'Pokja III',
  'Pokja IV',
];

export const KEGIATAN_QUICK_CHIPS = [
  'Pertemuan Rutin Bulanan',
  'Arisan PKK',
  'Koordinasi Posyandu',
] as const;

export interface KehadiranAlamat {
  desaKel: string;
  rt: string;
  rw: string;
  kecamatan: string;
  kabupaten: string;
}

export interface KehadiranItem extends KehadiranAlamat {
  id: string;
  nama: string;
}

export interface LaporanItem {
  id: string;
  bidang: LaporanBidang;
  isi: string;
}

export interface FotoItem {
  slot: number; // 1..5
  dataUrl: string;
  caption: string;
  sizeKB?: number;
}

export interface NotulenData {
  id: string;
  kegiatan: string;
  tanggal: string; // YYYY-MM-DD
  waktuMulai: string; // HH:mm
  sampaiSelesai: boolean;
  waktuSelesai?: string;
  kehadiran: KehadiranItem[];
  pembukaan: string;
  marsPkkTerlaksana: boolean;
  marsPkkCatatan: string;
  tuanRumahNama: string;
  tuanRumahSambutan: string;
  ketuaPkkNama: string;
  ketuaPkkSambutan: string;
  hasilPertemuan: string[];
  laporanLaporan: LaporanItem[];
  penutup: string;
  fotos: (FotoItem | null)[]; // length 5
  createdAt: string;
  updatedAt: string;
}

export interface NotulenDraftState {
  step: number; // 1..5
  data: NotulenData;
}

export type AppView =
  | { screen: 'home' }
  | { screen: 'wizard' }
  | { screen: 'preview'; source: 'wizard' | 'archive'; notulen: NotulenData };

function withPrefixIfMissing(
  value: string,
  prefix: string,
  pattern: RegExp
): string {
  const trimmed = value.trim();
  if (!trimmed) return '';
  return pattern.test(trimmed) ? trimmed : `${prefix} ${trimmed}`;
}

export function formatAlamatKehadiran(alamat: KehadiranAlamat): string {
  const parts: string[] = [];

  const rt = alamat.rt?.trim();
  const rw = alamat.rw?.trim();
  if (rt && rw) {
    parts.push(`RT ${rt}/RW ${rw}`);
  } else if (rt) {
    parts.push(`RT ${rt}`);
  } else if (rw) {
    parts.push(`RW ${rw}`);
  }

  const desa = withPrefixIfMissing(
    alamat.desaKel || '',
    'Desa/Kel.',
    /^(desa|kel\.?|kelurahan)\b/i
  );
  if (desa) parts.push(desa);

  const kec = withPrefixIfMissing(
    alamat.kecamatan || '',
    'Kec.',
    /^(kec\.?|kecamatan)\b/i
  );
  if (kec) parts.push(kec);

  const kab = withPrefixIfMissing(
    alamat.kabupaten || '',
    'Kab.',
    /^(kab\.?|kabupaten|kota)\b/i
  );
  if (kab) parts.push(kab);

  return parts.join(', ') || '-';
}
