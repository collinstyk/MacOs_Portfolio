import { useEffect, useState } from "react";
import { CircleEllipsis, X } from "lucide-react";
import AppScreen from "./AppScreen";

const GALLERY = [1, 2, 3, 4].map((id) => ({ id, src: `/images/gal${id}.png`, alt: `Gallery photograph ${id}` }));

export default function Photos() {
  const [preview, setPreview] = useState<(typeof GALLERY)[number] | null>(null);

  useEffect(() => {
    if (!preview) return;
    const closeOnEscape = (event: KeyboardEvent) => event.key === "Escape" && setPreview(null);
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [preview]);

  return (
    <AppScreen>
      <AppScreen.Root>
        <AppScreen.Header title="Gallery" trailingAction={<button type="button" className="header-icon-button" aria-label="Gallery options"><CircleEllipsis /></button>} />
        <AppScreen.Content className="photos-content">
          <div className="touch-content-width"><p className="photos-date">Recent</p><div className="photo-grid">
            {GALLERY.map((photo) => <button type="button" key={photo.id} onClick={() => setPreview(photo)} aria-label={`Preview ${photo.alt}`}><img src={photo.src} alt={photo.alt} /></button>)}
          </div></div>
        </AppScreen.Content>
        {preview && <div className="photo-lightbox" role="dialog" aria-modal="true" aria-label={`${preview.alt} preview`} onClick={() => setPreview(null)}>
          <button type="button" autoFocus aria-label="Close image preview" onClick={() => setPreview(null)}><X /></button>
          <img src={preview.src} alt={preview.alt} onClick={(event) => event.stopPropagation()} />
        </div>}
      </AppScreen.Root>
    </AppScreen>
  );
}
