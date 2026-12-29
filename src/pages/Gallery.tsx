import { useEffect, useRef, useState } from "react";
import { galleryPhotos, type GalleryPhoto } from "../data/gallery";

export default function Gallery() {
  const [selected, setSelected] = useState<GalleryPhoto | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  useEffect(() => {
    if (!selected) return;
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => {
      if (dialog?.open) dialog.close();
    };
  }, [selected]);

  return (
    <div className="personal-page">
      <header className="personal-header">
        <p className="personal-kicker">A little collection</p>
        <h1>Moments along the way.</h1>
        <p>
          Photos of the places, little things, and everyday moments I want to
          remember.
        </p>
      </header>
      {galleryPhotos.length ? (
        <div className="personal-gallery">
          {galleryPhotos.map((photo) => (
            <figure key={photo.id}>
              <button
                type="button"
                onClick={() => setSelected(photo)}
                aria-label={`View photo: ${photo.alt}`}
              >
                <img
                  src={photo.thumbnailSrc ?? photo.imageSrc}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                />
              </button>
            </figure>
          ))}
        </div>
      ) : (
        <div className="personal-empty">
          <span aria-hidden="true">✧</span>
          <p>Photos coming soon.</p>
        </div>
      )}
      {selected && (
        <dialog
          ref={dialogRef}
          className="gallery-dialog"
          aria-label={`Photo: ${selected.alt}`}
          onCancel={(event) => {
            event.preventDefault();
            setSelected(null);
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelected(null);
          }}
        >
          <div className="gallery-dialog-content">
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close photo"
            >
              ×
            </button>
            <img
              src={selected.fullSrc ?? selected.imageSrc}
              alt={selected.alt}
            />
          </div>
        </dialog>
      )}
    </div>
  );
}
