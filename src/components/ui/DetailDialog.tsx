import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import ExperienceDetail from "../../pages/ExperienceDetail";
import ProjectDetail from "../../pages/ProjectDetail";
import OceanDecor from "./OceanDecor";

interface DetailDialogProps {
  kind: "experience" | "project";
  slug: string;
  title: string;
  onClose: () => void;
}

export default function DetailDialog({ kind, slug, title, onClose }: DetailDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const trigger = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      trigger?.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={`detail-dialog detail-dialog-${kind}`}
      aria-label={`${title} details`}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className="detail-dialog-panel">
        <div className="detail-dialog-topline" aria-hidden="true" />
        <OceanDecor variant={kind === "experience" ? "compass" : "project-stars"} className="detail-dialog-ornament" />
        <button className="detail-dialog-close" type="button" aria-label="Close details" onClick={onClose} autoFocus>
          <X aria-hidden="true" size={21} />
        </button>
        {kind === "experience" ? <ExperienceDetail detailSlug={slug} /> : <ProjectDetail detailSlug={slug} />}
      </div>
    </dialog>
  );
}
