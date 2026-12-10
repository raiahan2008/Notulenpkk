import { DUMMY_ARCHIVE_NOTULEN } from '../data/dummyNotulen';
import {
  KehadiranAlamat,
  NotulenData,
  NotulenDraftState,
} from '../types/notulen';
import { getTodayIsoDate } from './dateUtils';

const KEYS = {
  ARCHIVES: 'pkk_gtsi09_archives_v1',
  SEEDED: 'pkk_gtsi09_seeded_v1',
  DRAFT: 'pkk_gtsi09_draft_v1',
  PIN_AUTH: 'pkk_gtsi09_pin_auth_v1',
  KETUA_NAME: 'pkk_gtsi09_ketua_name_v1',
  DEFAULT_ALAMAT: 'pkk_gtsi09_default_alamat_v1',
} as const;

export const DEFAULT_PIN = '0909';

export const DEFAULT_PEMBUKAAN =
  'Acara dibuka tepat waktu dengan bacaan Basmalah bersama-sama.';
export const DEFAULT_PENUTUP =
  'Acara ditutup dengan doa penutup majelis dan ramah tamah.';

function safeSetItem(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch (err) {
    if (
      err instanceof DOMException &&
      (err.name === 'QuotaExceededError' || err.code === 22)
    ) {
      throw new Error(
        'Penyimpanan browser penuh. Hapus beberapa foto atau arsip lama yang sudah diunduh PDF.'
      );
    }
    throw new Error('Gagal menyimpan data ke penyimpanan lokal browser.');
  }
}

function normalizeNotulen(raw: Partial<NotulenData>): NotulenData {
  const base = createEmptyNotulen();
  const fotos = Array.isArray(raw.fotos)
    ? Array.from({ length: 5 }, (_, i) => raw.fotos?.[i] || null)
    : [null, null, null, null, null];

  return {
    ...base,
    ...raw,
    kehadiran: Array.isArray(raw.kehadiran) ? raw.kehadiran : [],
    hasilPertemuan: Array.isArray(raw.hasilPertemuan) ? raw.hasilPertemuan : [],
    laporanLaporan: Array.isArray(raw.laporanLaporan) ? raw.laporanLaporan : [],
    fotos,
  };
}

export function createEmptyNotulen(): NotulenData {
  const savedKetua = getSavedKetuaName();
  const now = new Date().toISOString();
  return {
    id: `notulen-${Date.now()}`,
    kegiatan: '',
    tanggal: getTodayIsoDate(),
    waktuMulai: '15:30',
    sampaiSelesai: true,
    waktuSelesai: '',
    kehadiran: [],
    pembukaan: DEFAULT_PEMBUKAAN,
    marsPkkTerlaksana: true,
    marsPkkCatatan: '',
    tuanRumahNama: '',
    tuanRumahSambutan: '',
    ketuaPkkNama: savedKetua,
    ketuaPkkSambutan: '',
    hasilPertemuan: [],
    laporanLaporan: [],
    penutup: DEFAULT_PENUTUP,
    fotos: [null, null, null, null, null],
    createdAt: now,
    updatedAt: now,
  };
}

export function getArchives(): NotulenData[] {
  try {
    const seeded = localStorage.getItem(KEYS.SEEDED);
    const raw = localStorage.getItem(KEYS.ARCHIVES);

    if (!seeded && !raw) {
      const initial = [DUMMY_ARCHIVE_NOTULEN];
      safeSetItem(KEYS.ARCHIVES, JSON.stringify(initial));
      safeSetItem(KEYS.SEEDED, 'true');
      return initial;
    }

    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return sortArchivesNewestFirst(parsed.map(normalizeNotulen));
  } catch {
    return [];
  }
}

export function sortArchivesNewestFirst(list: NotulenData[]): NotulenData[] {
  return [...list].sort((a, b) => {
    const dateCompare = (b.tanggal || '').localeCompare(a.tanggal || '');
    if (dateCompare !== 0) return dateCompare;
    return (b.createdAt || '').localeCompare(a.createdAt || '');
  });
}

export function saveArchive(notulen: NotulenData): NotulenData[] {
  const current = getArchives();
  const now = new Date().toISOString();
  const itemToSave: NotulenData = {
    ...normalizeNotulen(notulen),
    updatedAt: now,
    createdAt: notulen.createdAt || now,
  };

  const existingIdx = current.findIndex((item) => item.id === itemToSave.id);
  const updated =
    existingIdx >= 0
      ? current.map((item, idx) => (idx === existingIdx ? itemToSave : item))
      : [itemToSave, ...current];

  const sorted = sortArchivesNewestFirst(updated);
  safeSetItem(KEYS.ARCHIVES, JSON.stringify(sorted));
  safeSetItem(KEYS.SEEDED, 'true');
  return sorted;
}

export function deleteArchive(id: string): NotulenData[] {
  const current = getArchives();
  const filtered = current.filter((item) => item.id !== id);
  safeSetItem(KEYS.ARCHIVES, JSON.stringify(filtered));
  safeSetItem(KEYS.SEEDED, 'true');
  return filtered;
}

export function getDraft(): NotulenDraftState | null {
  try {
    const raw = localStorage.getItem(KEYS.DRAFT);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as NotulenDraftState;
    if (!parsed || !parsed.data) return null;
    return {
      step: Math.min(5, Math.max(1, Number(parsed.step) || 1)),
      data: normalizeNotulen(parsed.data),
    };
  } catch {
    return null;
  }
}

export function saveDraft(draft: NotulenDraftState): void {
  const payload: NotulenDraftState = {
    step: draft.step,
    data: {
      ...draft.data,
      updatedAt: new Date().toISOString(),
    },
  };
  safeSetItem(KEYS.DRAFT, JSON.stringify(payload));
}

export function clearDraft(): void {
  try {
    localStorage.removeItem(KEYS.DRAFT);
  } catch {
    // ignore
  }
}

export function isPinAuthenticated(): boolean {
  try {
    return localStorage.getItem(KEYS.PIN_AUTH) === 'true';
  } catch {
    return false;
  }
}

export function setPinAuthenticated(authenticated: boolean): void {
  if (authenticated) {
    safeSetItem(KEYS.PIN_AUTH, 'true');
  } else {
    localStorage.removeItem(KEYS.PIN_AUTH);
  }
}

export function getSavedKetuaName(): string {
  try {
    return localStorage.getItem(KEYS.KETUA_NAME) || '';
  } catch {
    return '';
  }
}

export function saveKetuaName(name: string): void {
  try {
    localStorage.setItem(KEYS.KETUA_NAME, name);
  } catch {
    // non-fatal
  }
}

export function getSavedDefaultAlamat(): KehadiranAlamat {
  const empty: KehadiranAlamat = {
    desaKel: '',
    rt: '',
    rw: '',
    kecamatan: '',
    kabupaten: '',
  };
  try {
    const raw = localStorage.getItem(KEYS.DEFAULT_ALAMAT);
    if (!raw) return empty;
    return { ...empty, ...JSON.parse(raw) };
  } catch {
    return empty;
  }
}

export function saveDefaultAlamat(alamat: KehadiranAlamat): void {
  try {
    localStorage.setItem(KEYS.DEFAULT_ALAMAT, JSON.stringify(alamat));
  } catch {
    // non-fatal
  }
}
