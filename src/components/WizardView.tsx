import { ArrowLeft, ArrowRight, CheckCircle2, Home, Save } from 'lucide-react';
import { NotulenData } from '../types/notulen';
import { Step1Info } from './steps/Step1Info';
import { Step2Opening } from './steps/Step2Opening';
import { Step3Core } from './steps/Step3Core';
import { Step4Photos } from './steps/Step4Photos';
import { StepAttendance } from './steps/StepAttendance';

const STEPS = [
  { num: 1, short: 'Kegiatan', title: 'Informasi Kegiatan & Waktu' },
  { num: 2, short: 'Hadir', title: 'Daftar Kehadiran Peserta' },
  { num: 3, short: 'Acara', title: 'Susunan Acara Awal (Poin 1–4)' },
  { num: 4, short: 'Inti', title: 'Inti Rapat & Penutup (Poin 5–7)' },
  { num: 5, short: 'Foto', title: 'Dokumentasi Foto (Poin 8)' },
] as const;

interface WizardViewProps {
  step: number;
  data: NotulenData;
  onChangeData: (patch: Partial<NotulenData>) => void;
  onChangeStep: (nextStep: number) => void;
  onBackHome: () => void;
  onFinish: () => void;
  onNotifyError: (message: string) => void;
}

export function WizardView({
  step,
  data,
  onChangeData,
  onChangeStep,
  onBackHome,
  onFinish,
  onNotifyError,
}: WizardViewProps) {
  const currentMeta = STEPS[step - 1] || STEPS[0];

  const handleNext = () => {
    if (step === 1 && !data.kegiatan.trim()) {
      onNotifyError(
        'Mohon isi Nama Kegiatan atau pilih salah satu pilihan cepat.'
      );
      return;
    }
    if (step < STEPS.length) {
      onChangeStep(step + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      onFinish();
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      onChangeStep(step - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      onBackHome();
    }
  };

  return (
    <div className="min-h-screen bg-cream pb-28">
      {/* Sticky Top Header + Progress Stepper */}
      <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-sm border-b border-surface-border shadow-sm">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-3 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-semibold text-charcoal-muted hover:text-charcoal hover:bg-cream-subtle transition-colors"
            >
              <Home className="w-4 h-4" />
              <span>Beranda</span>
            </button>

            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-sage bg-sage-light px-2.5 py-1 rounded-full">
              <Save className="w-3.5 h-3.5" />
              <span>Draf tersimpan otomatis</span>
            </div>
          </div>

          {/* 5-Step Progress Stepper */}
          <nav aria-label="Tahapan Pengisian Notulen">
            <ol className="grid grid-cols-5 gap-1 sm:gap-2">
              {STEPS.map((item) => {
                const isActive = item.num === step;
                const isCompleted = item.num < step;
                return (
                  <li key={item.num}>
                    <button
                      type="button"
                      onClick={() => {
                        if (item.num <= step || data.kegiatan.trim()) {
                          onChangeStep(item.num);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }
                      }}
                      className={`w-full flex flex-col items-center gap-1 py-1.5 px-1 rounded-xl transition-colors ${
                        isActive
                          ? 'bg-terracotta-light text-terracotta'
                          : isCompleted
                            ? 'bg-sage-light/70 text-sage'
                            : 'bg-cream text-charcoal-muted'
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${
                          isActive
                            ? 'bg-terracotta text-white'
                            : isCompleted
                              ? 'bg-sage text-white'
                              : 'bg-surface border border-surface-border text-charcoal-muted'
                        }`}
                      >
                        {isCompleted ? '✓' : item.num}
                      </span>
                      <span className="text-[11px] sm:text-xs font-bold truncate max-w-full">
                        {item.short}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </nav>
        </div>
      </header>

      {/* Main Step Content */}
      <main className="max-w-2xl mx-auto px-4 sm:px-6 pt-5">
        <div className="mb-4">
          <p className="text-xs font-bold uppercase tracking-wider text-terracotta">
            Langkah {step} dari {STEPS.length}
          </p>
          <h1 className="text-xl sm:text-2xl font-extrabold text-charcoal mt-0.5">
            {currentMeta.title}
          </h1>
        </div>

        {step === 1 && <Step1Info data={data} onChange={onChangeData} />}
        {step === 2 && <StepAttendance data={data} onChange={onChangeData} />}
        {step === 3 && <Step2Opening data={data} onChange={onChangeData} />}
        {step === 4 && <Step3Core data={data} onChange={onChangeData} />}
        {step === 5 && (
          <Step4Photos
            data={data}
            onChange={onChangeData}
            onNotifyError={onNotifyError}
          />
        )}
      </main>

      {/* Sticky Bottom Navigation Bar */}
      <footer className="fixed bottom-0 inset-x-0 z-30 bg-surface/95 backdrop-blur-sm border-t border-surface-border shadow-[0_-4px_16px_rgba(0,0,0,0.06)]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-3 pb-safe flex items-center gap-3">
          <button
            type="button"
            onClick={handlePrev}
            className="min-h-[50px] px-4 sm:px-5 rounded-xl border border-surface-border bg-white text-charcoal font-bold text-base hover:bg-cream-subtle transition-colors flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>{step === 1 ? 'Beranda' : 'Sebelumnya'}</span>
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="flex-1 min-h-[50px] px-5 rounded-xl bg-sage hover:bg-sage-dark text-white font-bold text-base shadow-md transition-colors flex items-center justify-center gap-2"
          >
            {step < STEPS.length ? (
              <>
                <span>Lanjut</span>
                <ArrowRight className="w-5 h-5" />
              </>
            ) : (
              <>
                <CheckCircle2 className="w-5 h-5" />
                <span>Selesai &amp; Lihat Hasil</span>
              </>
            )}
          </button>
        </div>
      </footer>
    </div>
  );
}
