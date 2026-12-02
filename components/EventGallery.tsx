"use client";

import { useEffect, useRef, useState } from "react";

const photos = [
  {
    src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1400&q=85",
    alt: "Guests enjoying a live event",
  },
  {
    src: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1400&q=85",
    alt: "Crowd at a concert",
  },
  {
    src: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1400&q=85",
    alt: "Concert lights over a crowd",
  },
  {
    src: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=1400&q=85",
    alt: "Guests celebrating at an event",
  },
];

export default function EventGallery() {
  const [active, setActive] = useState<number | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const isOpen = active !== null;

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") setActive((index) => (index === null ? null : (index + 1) % photos.length));
      if (event.key === "ArrowLeft") setActive((index) => (index === null ? null : (index + photos.length - 1) % photos.length));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) closeButton.current?.focus();
  }, [isOpen]);

  const trapFocus = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab") return;
    const buttons = [closeButton.current, ...Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>("button:not([disabled])")).filter((button) => button !== closeButton.current)];
    const focusedIndex = buttons.indexOf(document.activeElement as HTMLButtonElement);
    if (event.shiftKey && focusedIndex === 0) {
      event.preventDefault();
      buttons[buttons.length - 1]?.focus();
    } else if (!event.shiftKey && focusedIndex === buttons.length - 1) {
      event.preventDefault();
      buttons[0]?.focus();
    }
  };

  return (
    <>
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {photos.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            className="gallery-tile group"
            onClick={() => setActive(index)}
            aria-label={`Open photo ${index + 1}: ${photo.alt}`}
          >
            <img src={photo.src} alt={photo.alt} loading="lazy" className="h-44 w-full rounded-2xl object-cover transition duration-300 group-hover:scale-105 md:h-52" />
          </button>
        ))}
      </div>
      {active !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Event photo gallery"
          onClick={() => setActive(null)}
          onKeyDown={trapFocus}
        >
          <button ref={closeButton} type="button" className="lightbox-control absolute right-4 top-4" onClick={() => setActive(null)} aria-label="Close gallery">
            <span aria-hidden="true">&times;</span>
          </button>
          <button
            type="button"
            className="lightbox-control absolute left-3 top-1/2 -translate-y-1/2 md:left-8"
            onClick={(event) => {
              event.stopPropagation();
              setActive((index) => (index === null ? null : (index + photos.length - 1) % photos.length));
            }}
            aria-label="Previous photo"
          >
            <span aria-hidden="true">&larr;</span>
          </button>
          <figure className="max-h-full max-w-6xl" onClick={(event) => event.stopPropagation()}>
            <img src={photos[active].src} alt={photos[active].alt} className="max-h-[80vh] max-w-full rounded-xl object-contain" />
            <figcaption className="mt-3 text-center text-sm text-white/75">{photos[active].alt}</figcaption>
          </figure>
          <button
            type="button"
            className="lightbox-control absolute right-3 top-1/2 -translate-y-1/2 md:right-8"
            onClick={(event) => {
              event.stopPropagation();
              setActive((index) => (index === null ? null : (index + 1) % photos.length));
            }}
            aria-label="Next photo"
          >
            <span aria-hidden="true">&rarr;</span>
          </button>
        </div>
      )}
    </>
  );
}
