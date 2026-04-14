import Gallery, { GalleryItem } from "@/components/Gallery";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const galleryItems: GalleryItem[] = Array.from({ length: 26 }, (_, i) => ({
  id: String(i + 1),
  type: "image" as const,
  thumbnail: `/GALLERY PHOTOS/gallery-photo-${i + 1}.jpg`,
  fullSize: `/GALLERY PHOTOS/gallery-photo-${i + 1}.jpg`,
  title: `Future Doctors Life ${i + 1}`,
  description: "A glimpse into the journey and achievements of our medical students.",
}));

const GalleryPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Gallery items={galleryItems} />
      </main>
      <Footer />
    </div>
  );
};

export default GalleryPage; 