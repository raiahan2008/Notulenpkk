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
  step: number; // 1..4
  data: NotulenData;
}

export type AppView =
  | { screen: 'home' }
  | { screen: 'wizard' }
  | { screen: 'preview'; source: 'wizard' | 'archive'; notulen: NotulenData };
