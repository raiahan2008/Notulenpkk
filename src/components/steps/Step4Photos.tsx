import React, { useRef, useState } from 'react';
import { Camera, ImagePlus, Loader2, X } from 'lucide-react';
import { FotoItem, NotulenData } from '../../types/notulen';
import { compressImageFile } from '../../utils/imageCompression';

interface Step4PhotosProps {
  data: NotulenData;
  onChange: (patch: Partial<NotulenData>) => void;
  onNotifyError: (message: string) => void;
}

export function Step4Photos({
  data,
  onChange,
  onNotifyError,
}: Step4PhotosProps) {
  const [compressingSlot, setCompressingSlot] = useState<number | null>(null);
  const fileInputRefs = useRef<Array<HTMLInputElement | null>>([]);

  const handleSelectFile = async (
    slotIndex: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    // Reset input value so the same file can be re-selected if deleted
    e.target.value = '';
    if (!file) return;

    setCompressingSlot(slotIndex);
    try {
      const result = await compressImageFile(file);
      const nextFotos = [...data.fotos];
      const existingCaption = nextFotos[slotIndex]?.caption || '';
      const newItem: FotoItem = {
        slot: slotIndex + 1,
        dataUrl: result.dataUrl,
        caption: existingCaption,
        sizeKB: result.sizeKB,
      };
      nextFotos[slotIndex] = newItem;
      onChange({ fotos: nextFotos });
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Gagal memproses foto unggahan.';
      onNotifyError(msg);
    } finally {
      setCompressingSlot(null);
    }
  };

  const handleRemovePhoto = (slotIndex: number) => {
    const nextFotos = [...data.fotos];
    nextFotos[slotIndex] = null;
    onChange({ fotos: nextFotos });
  };

  const handleCaptionChange = (slotIndex: number, caption: string) => {
    const existing = data.fotos[slotIndex];
    if (!existing) return;
    const nextFotos = [...data.fotos];
    nextFotos[slotIndex] = { ...existing, caption };
    onChange({ fotos: nextFotos });
  };

  const uploadedCount = data.fotos.filter(Boolean).length;

  return (
    <div className="space-y-5">
      <div className="bg-surface border border-surface-border rounded-2xl p-4 sm:p-5 shadow-sm space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-charcoal flex items-center gap-2">
              <Camera className="w-5 h-5 text-sage shrink-0" />
              <span>8. Dokumentasi Foto Kegiatan</span>
            </h3>
            <p className="text-xs sm:text-sm text-charcoal-muted mt-1">
              Maksimal 5 foto. Ketuk kotak bernomor untuk mengambil foto dari
              kamera HP atau galeri. Foto dikompres otomatis agar ringan.
            </p>
          </div>
          <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-sage-light text-sage shrink-0">
            {uploadedCount}/5 Foto
          </span>
        </div>

        {/* 5-Slot Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {data.fotos.map((foto, idx) => {
            const slotNum = idx + 1;
            const isCompressing = compressingSlot === idx;

            return (
              <div
                key={slotNum}
                className="rounded-2xl border border-surface-border bg-cream/60 p-3 space-y-2.5"
              >
                <input
                  ref={(el) => {
                    fileInputRefs.current[idx] = el;
                  }}
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleSelectFile(idx, e)}
                  className="hidden"
                  aria-label={`Unggah foto slot ${slotNum}`}
                />

                {foto ? (
                  <div className="space-y-2.5">
                    <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-charcoal/5 border border-surface-border">
                      <img
                        src={foto.dataUrl}
                        alt={
                          foto.caption
                            ? foto.caption
                            : `Dokumentasi foto ${slotNum}`
                        }
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-charcoal/75 text-white text-xs font-bold">
                        Foto {slotNum}
                      </span>
                      {foto.sizeKB && (
                        <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-charcoal/65 text-white text-[11px] font-medium">
                          {foto.sizeKB} KB
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => handleRemovePhoto(idx)}
                        aria-label={`Hapus foto ${slotNum}`}
                        className="absolute top-2 right-2 w-8 h-8 rounded-full bg-charcoal/80 hover:bg-terracotta text-white flex items-center justify-center shadow-md transition-colors"
                      >
                        <X className="w-4 h-4 stroke-[2.5]" />
                      </button>
                    </div>

                    <div>
                      <label
                        htmlFor={`caption-slot-${slotNum}`}
                        className="sr-only"
                      >
                        Keterangan foto {slotNum}
                      </label>
                      <input
                        id={`caption-slot-${slotNum}`}
                        type="text"
                        value={foto.caption}
                        onChange={(e) =>
                          handleCaptionChange(idx, e.target.value)
                        }
                        placeholder={`Keterangan foto ${slotNum} (opsional)...`}
                        className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-surface-border bg-white focus:border-sage focus:outline-none text-base text-charcoal transition-colors"
                      />
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={isCompressing}
                    onClick={() => fileInputRefs.current[idx]?.click()}
                    className="w-full aspect-[4/3] rounded-xl border-2 border-dashed border-sage-border bg-white hover:bg-sage-light/50 hover:border-sage transition-colors flex flex-col items-center justify-center gap-2 p-4 text-center cursor-pointer"
                  >
                    {isCompressing ? (
                      <>
                        <Loader2 className="w-8 h-8 text-sage animate-spin" />
                        <span className="text-sm font-semibold text-sage">
                          Mengompres foto...
                        </span>
                      </>
                    ) : (
                      <>
                        <div className="w-11 h-11 rounded-full bg-sage-light text-sage flex items-center justify-center font-extrabold text-base">
                          {slotNum}
                        </div>
                        <div className="flex items-center gap-1.5 text-sm font-semibold text-charcoal">
                          <ImagePlus className="w-4 h-4 text-sage" />
                          <span>Pilih / Ambil Foto {slotNum}</span>
                        </div>
                        <span className="text-xs text-charcoal-muted">
                          Maks. lebar 1200px (otomatis)
                        </span>
                      </>
                    )}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
