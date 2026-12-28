import { useEffect, useRef } from 'react';

export function RunDialog({ run, onResume, onDownloadAndNew, onNew, onCancel }: {
  run: string | null;
  onResume?: () => void;
  onDownloadAndNew: () => void;
  onNew: () => void;
  onCancel: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (!ref.current!.open) ref.current!.showModal(); }, []);
  return (
    <dialog ref={ref} className="run-dialog" aria-labelledby="run-dialog-title" onClose={onCancel}>
      <h2 id="run-dialog-title">{onResume ? 'First decide about your saved run' : 'Start a new run?'}</h2>
      <p>
        {run === null
          ? <>Your saved run cannot be rebuilt by this version of the app. You can still download its save file: the seed and your interventions.</>
          : <>Your {onResume ? 'saved run' : 'run'}: {run}.</>}{' '}
        A new run starts again at the end of 2026 and deletes this one from the browser.
      </p>
      <div className="run-dialog-actions">
        {onResume && run !== null && <button className="intro-start" onClick={onResume}>Resume run</button>}
        <button onClick={onDownloadAndNew}>Download and start new</button>
        <button className="danger on" onClick={onNew}>Start new without download</button>
        <button onClick={onCancel}>Cancel</button>
      </div>
    </dialog>
  );
}
