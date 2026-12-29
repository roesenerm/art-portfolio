import { useMemo, useState } from 'react';
import { artworks, type Artwork } from './data/artworks';
import { Header } from './components/Header';
import { Gallery, type FilterCategory } from './components/Gallery';
import { Lightbox } from './components/Lightbox';
import { Process } from './components/Process';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('All');
  const [selectedArtworkId, setSelectedArtworkId] = useState<string | null>(null);
  const [inquirySubject, setInquirySubject] = useState('');
  const [inquiryNonce, setInquiryNonce] = useState(0);

  const visibleArtworks = useMemo(() => {
    if (activeCategory === 'All') return artworks;
    return artworks.filter((piece) => piece.category === activeCategory);
  }, [activeCategory]);

  const lightboxIndex = useMemo(() => {
    if (!selectedArtworkId) return -1;
    return visibleArtworks.findIndex((piece) => piece.id === selectedArtworkId);
  }, [selectedArtworkId, visibleArtworks]);

  const handleSelectArtwork = (artwork: Artwork) => {
    setSelectedArtworkId(artwork.id);
  };

  const handleNavigateLightbox = (nextIndex: number) => {
    const nextArtwork = visibleArtworks[nextIndex];
    if (nextArtwork) {
      setSelectedArtworkId(nextArtwork.id);
    }
  };

  const handleInquire = (artwork: Artwork) => {
    setSelectedArtworkId(null);
    setInquirySubject(`${artwork.title} (${artwork.year})`);
    setInquiryNonce((n) => n + 1);

    requestAnimationFrame(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    });
  };

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Header />

      <main>
        <Gallery
          artworks={artworks}
          activeCategory={activeCategory}
          onCategoryChange={(category) => {
            setActiveCategory(category);
            setSelectedArtworkId(null);
          }}
          onSelectArtwork={handleSelectArtwork}
        />

        <Process />
        <About />
        <Contact
          inquirySubject={inquirySubject}
          inquiryNonce={inquiryNonce}
          onClearInquiry={() => setInquirySubject('')}
        />
      </main>

      <Footer />

      {lightboxIndex >= 0 && (
        <Lightbox
          artworks={visibleArtworks}
          currentIndex={lightboxIndex}
          onClose={() => setSelectedArtworkId(null)}
          onNavigate={handleNavigateLightbox}
          onInquire={handleInquire}
        />
      )}
    </div>
  );
}

export default App;
