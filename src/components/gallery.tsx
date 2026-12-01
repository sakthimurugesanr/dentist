"use client";
import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { ClinicImage } from "@/components/clinic-image";
import { clinicPhotos } from "@/data/content";

const gallery = [
  {
    ...clinicPhotos.room,
    caption: "Treatment room",
    width: 1728,
    height: 1301,
  },
  { ...clinicPhotos.sign, caption: "Clinic sign", width: 1122, height: 2400 },
];

export function Gallery() {
  const [selected, setSelected] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lightboxOpen = selected !== null;
  const close = useCallback(() => setSelected(null), []);
  const shift = useCallback((direction: number) => {
    setSelected((current) =>
      current === null
        ? null
        : (current + direction + gallery.length) % gallery.length,
    );
  }, []);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!lightboxOpen || !dialog) return;
    dialog.showModal();
    return () => dialog.close();
  }, [lightboxOpen]);
  return (
    <>
      <div className="gallery-grid clinic-gallery">
        {gallery.map(({ src, alt, caption, width, height }, index) => (
          <button key={src} onClick={() => setSelected(index)}>
            <ClinicImage
              src={src}
              alt={alt}
              width={width}
              height={height}
              sizes="(max-width: 760px) 100vw, 50vw"
            />
            <span>{caption}</span>
          </button>
        ))}
      </div>
      {selected !== null && (
        <dialog
          className="lightbox"
          onCancel={(event) => {
            event.preventDefault();
            close();
          }}
          aria-label={gallery[selected].caption}
          onKeyDown={(e) => {
            if (e.key === "Escape") close();
            if (e.key === "ArrowRight") shift(1);
            if (e.key === "ArrowLeft") shift(-1);
          }}
          ref={dialogRef}
          tabIndex={-1}
        >
          <button
            className="lightbox-close icon-button"
            aria-label="Close image viewer"
            onClick={close}
          >
            <X />
          </button>
          <div className="lightbox-image">
            <ClinicImage
              fill
              sizes="90vw"
              src={gallery[selected].src}
              alt={gallery[selected].alt}
            />
          </div>
          <div className="lightbox-bottom">
            <button
              className="icon-button"
              aria-label="Previous image"
              onClick={() => shift(-1)}
            >
              <ArrowLeft />
            </button>
            <p>{gallery[selected].caption}</p>
            <button
              className="icon-button"
              aria-label="Next image"
              onClick={() => setSelected((selected + 1) % gallery.length)}
            >
              <ArrowRight />
            </button>
          </div>
        </dialog>
      )}
    </>
  );
}
