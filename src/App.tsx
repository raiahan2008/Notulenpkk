import { useCallback, useEffect, useState } from 'react';
import { ConfirmModal } from './components/ConfirmModal';
import { DocumentPreviewView } from './components/DocumentPreviewView';
import { HomeView } from './components/HomeView';
import { PinModal } from './components/PinModal';
import { Toast, ToastMessage } from './components/Toast';
import { WizardView } from './components/WizardView';
import { AppView, NotulenData, NotulenDraftState } from './types/notulen';
import {
  clearDraft,
  createEmptyNotulen,
  deleteArchive,
  getArchives,
  getDraft,
  isPinAuthenticated,
  saveArchive,
  saveDraft,
  setPinAuthenticated,
} from './utils/storage';

type PendingProtectedAction =
  | { type: 'create_new' }
  | { type: 'delete_archive'; target: NotulenData };

export function App() {
  const [archives, setArchives] = useState<NotulenData[]>(() => getArchives());
  const [draft, setDraft] = useState<NotulenDraftState | null>(() =>
    getDraft()
  );
  const [pinUnlocked, setPinUnlocked] = useState<boolean>(() =>
    isPinAuthenticated()
  );
  const [view, setView] = useState<AppView>({ screen: 'home' });

  const [pendingAction, setPendingAction] =
    useState<PendingProtectedAction | null>(null);
  const [deleteConfirmTarget, setDeleteConfirmTarget] =
    useState<NotulenData | null>(null);
  const [discardDraftOpen, setDiscardDraftOpen] = useState(false);

  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = useCallback(
    (type: ToastMessage['type'], text: string) => {
      setToast({ id: Date.now(), type, text });
    },
    []
  );

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  const startNewWizard = () => {
    const fresh: NotulenDraftState = {
      step: 1,
      data: createEmptyNotulen(),
    };
    try {
      saveDraft(fresh);
    } catch (err) {
      showToast(
        'error',
        err instanceof Error ? err.message : 'Gagal membuat draf baru.'
      );
    }
    setDraft(fresh);
    setView({ screen: 'wizard' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRequestCreateNew = () => {
    if (pinUnlocked) {
      startNewWizard();
    } else {
      setPendingAction({ type: 'create_new' });
    }
  };

  const handleRequestDeleteArchive = (item: NotulenData) => {
    if (pinUnlocked) {
      setDeleteConfirmTarget(item);
    } else {
      setPendingAction({ type: 'delete_archive', target: item });
    }
  };

  const handlePinVerified = () => {
    try {
      setPinAuthenticated(true);
    } catch {
      // ignore storage error on auth flag
    }
    setPinUnlocked(true);

    const action = pendingAction;
    setPendingAction(null);

    if (!action) return;
    if (action.type === 'create_new') {
      startNewWizard();
      showToast('success', 'PIN terverifikasi. Silakan mulai mencatat rapat.');
    } else if (action.type === 'delete_archive') {
      setDeleteConfirmTarget(action.target);
    }
  };

  const handleConfirmDeleteArchive = () => {
    if (!deleteConfirmTarget) return;
    try {
      const updated = deleteArchive(deleteConfirmTarget.id);
      setArchives(updated);
      showToast('success', 'Arsip notulen berhasil dihapus.');
    } catch (err) {
      showToast(
        'error',
        err instanceof Error ? err.message : 'Gagal menghapus arsip.'
      );
    } finally {
      setDeleteConfirmTarget(null);
    }
  };

  const handleResumeDraft = () => {
    const latestDraft = getDraft();
    if (latestDraft) {
      setDraft(latestDraft);
      setView({ screen: 'wizard' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      showToast('error', 'Draf tidak ditemukan.');
    }
  };

  const handleConfirmDiscardDraft = () => {
    clearDraft();
    setDraft(null);
    setDiscardDraftOpen(false);
    showToast('info', 'Draf rapat telah dihapus.');
  };

  const handleUpdateDraftData = (patch: Partial<NotulenData>) => {
    setDraft((prev) => {
      const base: NotulenDraftState = prev || {
        step: 1,
        data: createEmptyNotulen(),
      };
      const next: NotulenDraftState = {
        ...base,
        data: {
          ...base.data,
          ...patch,
          updatedAt: new Date().toISOString(),
        },
      };
      try {
        saveDraft(next);
      } catch (err) {
        showToast(
          'error',
          err instanceof Error
            ? err.message
            : 'Penyimpanan penuh saat menyimpan draf.'
        );
      }
      return next;
    });
  };

  const handleUpdateDraftStep = (nextStep: number) => {
    setDraft((prev) => {
      if (!prev) return prev;
      const next: NotulenDraftState = { ...prev, step: nextStep };
      try {
        saveDraft(next);
      } catch {
        // non-fatal
      }
      return next;
    });
  };

  const handleFinishWizard = () => {
    if (!draft) return;
    setView({
      screen: 'preview',
      source: 'wizard',
      notulen: draft.data,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveToArchive = (notulenToSave: NotulenData) => {
    try {
      const updated = saveArchive(notulenToSave);
      setArchives(updated);
      if (view.screen === 'preview' && view.source === 'wizard') {
        clearDraft();
        setDraft(null);
      }
      setView({ screen: 'home' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      showToast(
        'success',
        'Notulen berhasil disimpan ke Arsip PKK GTSI 09!'
      );
    } catch (err) {
      showToast(
        'error',
        err instanceof Error ? err.message : 'Gagal menyimpan arsip.'
      );
    }
  };

  const handleLockPin = () => {
    setPinAuthenticated(false);
    setPinUnlocked(false);
    showToast('info', 'Akses pengurus dikunci kembali.');
  };

  return (
    <>
      <Toast toast={toast} onDismiss={() => setToast(null)} />

      {view.screen === 'home' && (
        <HomeView
          archives={archives}
          draft={draft}
          pinUnlocked={pinUnlocked}
          onCreateNew={handleRequestCreateNew}
          onResumeDraft={handleResumeDraft}
          onDiscardDraft={() => setDiscardDraftOpen(true)}
          onOpenArchive={(item) => {
            setView({ screen: 'preview', source: 'archive', notulen: item });
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onRequestDeleteArchive={handleRequestDeleteArchive}
          onLockPin={handleLockPin}
        />
      )}

      {view.screen === 'wizard' && draft && (
        <WizardView
          step={draft.step}
          data={draft.data}
          onChangeData={handleUpdateDraftData}
          onChangeStep={handleUpdateDraftStep}
          onBackHome={() => {
            setView({ screen: 'home' });
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onFinish={handleFinishWizard}
          onNotifyError={(msg) => showToast('error', msg)}
        />
      )}

      {view.screen === 'preview' && (
        <DocumentPreviewView
          notulen={view.notulen}
          source={view.source}
          onBack={() => {
            if (view.source === 'wizard') {
              setView({ screen: 'wizard' });
            } else {
              setView({ screen: 'home' });
            }
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onSaveToArchive={handleSaveToArchive}
          onNotify={showToast}
        />
      )}

      {/* PIN Modal */}
      <PinModal
        isOpen={pendingAction !== null}
        actionLabel={
          pendingAction?.type === 'delete_archive'
            ? 'menghapus arsip notulen'
            : 'membuat notulen baru'
        }
        onSuccess={handlePinVerified}
        onClose={() => setPendingAction(null)}
      />

      {/* Confirm Delete Archive Modal */}
      <ConfirmModal
        isOpen={deleteConfirmTarget !== null}
        title="Hapus Arsip Notulen?"
        description={`Notulen "${
          deleteConfirmTarget?.kegiatan || 'Rapat PKK'
        }" akan dihapus permanen dari perangkat ini.`}
        confirmLabel="Ya, Hapus Arsip"
        onConfirm={handleConfirmDeleteArchive}
        onCancel={() => setDeleteConfirmTarget(null)}
      />

      {/* Confirm Discard Draft Modal */}
      <ConfirmModal
        isOpen={discardDraftOpen}
        title="Hapus Draf Tersimpan?"
        description="Isian rapat yang belum selesai akan dihapus dan tidak dapat dikembalikan."
        confirmLabel="Hapus Draf"
        onConfirm={handleConfirmDiscardDraft}
        onCancel={() => setDiscardDraftOpen(false)}
      />
    </>
  );
}

export default App;
