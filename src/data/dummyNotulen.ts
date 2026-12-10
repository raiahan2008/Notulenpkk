import { NotulenData } from '../types/notulen';

export const DUMMY_ARCHIVE_NOTULEN: NotulenData = {
  id: 'dummy-pkk-2026-11',
  kegiatan: 'Pertemuan Rutin Bulanan PKK GTSI 09',
  tanggal: '2026-11-15',
  waktuMulai: '15:30',
  sampaiSelesai: true,
  kehadiran: [
    {
      id: 'hadir-1',
      nama: 'Ibu Dra. Endang Susilowati',
      desaKel: 'Desa Sukamaju',
      rt: '01',
      rw: '09',
      kecamatan: 'Kembaran',
      kabupaten: 'Banyumas',
    },
    {
      id: 'hadir-2',
      nama: 'Ibu Hj. Siti Aminah',
      desaKel: 'Desa Sukamaju',
      rt: '02',
      rw: '09',
      kecamatan: 'Kembaran',
      kabupaten: 'Banyumas',
    },
    {
      id: 'hadir-3',
      nama: 'Ibu Ratna Dewi',
      desaKel: 'Desa Sukamaju',
      rt: '03',
      rw: '09',
      kecamatan: 'Kembaran',
      kabupaten: 'Banyumas',
    },
  ],
  pembukaan: 'Acara dibuka tepat waktu dengan bacaan Basmalah bersama-sama.',
  marsPkkTerlaksana: true,
  marsPkkCatatan: 'Dipandu oleh Ibu Ratna Dewi selaku dirigen',
  tuanRumahNama: 'Ibu Hj. Siti Aminah (Blok C2 No. 08)',
  tuanRumahSambutan:
    'Mengucapkan terima kasih atas kehadiran ibu-ibu warga GTSI 09 serta memohon maaf apabila ada kekurangan dalam penyambutan dan hidangan.',
  ketuaPkkNama: 'Ibu Dra. Endang Susilowati',
  ketuaPkkSambutan:
    'Mengingatkan pentingnya menjaga kebersihan lingkungan menjelang musim hujan, mengaktifkan kembali kegiatan Jumat Bersih, dan mendorong keaktifan kader Posyandu.',
  hasilPertemuan: [
    'Disepakati jadwal kerja bakti kebersihan saluran air lingkungan GTSI 09 pada hari Minggu, 22 November 2026 pukul 07.00 WIB.',
    'Program bank sampah RT dibuka kembali setiap Sabtu pekan kedua pukul 08.30 – 10.30 WIB di pos keamanan.',
    'Iuran sosial kas PKK sebesar Rp10.000/bulan tetap berjalan dan disetorkan saat pertemuan rutin.',
  ],
  laporanLaporan: [
    {
      id: 'lap-1',
      bidang: 'Bendahara / Kas PKK',
      isi: 'Saldo awal kas bulan Oktober Rp2.450.000, pemasukan arisan & iuran Rp680.000, pengeluaran konsumsi & santunan warga Rp430.000. Saldo akhir per 15 November 2026 sebesar Rp2.700.000.',
    },
    {
      id: 'lap-2',
      bidang: 'Pokja I',
      isi: 'Pengajian rutin ibu-ibu pekan depan bertempat di Mushola Al-Ikhlas hari Kamis pukul 16.00 WIB.',
    },
    {
      id: 'lap-3',
      bidang: 'Pokja IV',
      isi: 'Pelaksanaan Posyandu Balita dan Lansia bulan November berjalan lancar dengan 28 balita terpantau dan pemberian PMT bubur kacang hijau.',
    },
  ],
  penutup: 'Acara ditutup dengan doa penutup majelis dan ramah tamah.',
  fotos: [null, null, null, null, null],
  createdAt: '2026-11-15T17:15:00.000Z',
  updatedAt: '2026-11-15T17:15:00.000Z',
};
