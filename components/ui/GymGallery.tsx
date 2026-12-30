import type { GalleryImage } from '@/config/gym';

/** GymGallery: a grid of gym photographs following the reference slide styling. */
export default function GymGallery({ images }: { images: GalleryImage[] }) {
  return (
    <div className="fc-grid">
      {images.map(image => (
        <figure key={image.id} className="fc-card">
          <div className="fc-photo" style={{ aspectRatio: "4 / 3" }}>
            <img
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              loading="lazy"
            />
          </div>
          <figcaption className="m-badge" style={{ position: "static", marginTop: "10px" }}>{image.alt}</figcaption>
        </figure>
      ))}
    </div>
  );
}
