import React, { useEffect, useRef, useState } from 'react';
import { Lock, ShieldCheck, X } from 'lucide-react';
import { DEFAULT_PIN } from '../utils/storage';

interface PinModalProps {
  isOpen: boolean;
  actionLabel: string;
  onSuccess: () => void;
  onClose: () => void;
}

export function PinModal({
  isOpen,
  actionLabel,
  onSuccess,
  onClose,
}: PinModalProps) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setPin('');
      setError('');
      const timer = setTimeout(() => inputRef.current?.focus(), 60);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handlePinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 4);
    setPin(digitsOnly);
    if (error) setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin.length < 4) {
      setError('Masukkan 4 digit PIN terlebih dahulu.');
      return;
    }
    if (pin === DEFAULT_PIN) {
      onSuccess();
    } else {
      setError('PIN salah. Periksa kembali 4 digit PIN Pengurus.');
      setPin('');
      inputRef.current?.focus();
    }
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-charcoal/50 backdrop-blur-[2px] p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pin-modal-title"
    >
      <div className="w-full sm:max-w-sm bg-surface rounded-t-3xl sm:rounded-2xl border border-surface-border shadow-2xl p-6 pb-8 sm:pb-6 animate-in">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-sage-light text-sage flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h2
                id="pin-modal-title"
                className="text-lg font-bold text-charcoal leading-tight"
              >
                PIN Pengurus PKK
              </h2>
              <p className="text-sm text-charcoal-muted mt-0.5">
                Diperlukan untuk {actionLabel}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal PIN"
            className="w-10 h-10 rounded-xl flex items-center justify-center text-charcoal-muted hover:bg-cream-subtle transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="pin-input"
              className="block text-sm font-semibold text-charcoal mb-2"
            >
              Masukkan 4 Digit PIN
            </label>
            <input
              ref={inputRef}
              id="pin-input"
              type="password"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={4}
              autoComplete="one-time-code"
              value={pin}
              onChange={handlePinChange}
              placeholder="••••"
              className={`w-full h-14 px-4 rounded-xl border-2 text-center text-2xl font-bold tracking-[0.55em] bg-cream focus:bg-white focus:outline-none transition-colors ${
                error
                  ? 'border-terracotta focus:border-terracotta'
                  : 'border-surface-border focus:border-sage'
              }`}
            />
            {error ? (
              <p className="mt-2 text-sm font-medium text-terracotta">{error}</p>
            ) : (
              <p className="mt-2 text-xs text-charcoal-muted flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-sage shrink-0" />
                <span>
                  Tersimpan otomatis di perangkat ini (PIN default:{' '}
                  <strong className="text-charcoal">0909</strong>).
                </span>
              </p>
            )}
          </div>

          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 h-12 rounded-xl border border-surface-border bg-white text-charcoal font-semibold hover:bg-cream-subtle transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              className="flex-1 h-12 rounded-xl bg-sage text-white font-semibold hover:bg-sage-dark transition-colors shadow-sm"
            >
              Verifikasi PIN
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
