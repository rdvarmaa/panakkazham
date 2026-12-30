// Gallery.jsx - Modern Design
import React, { useState, useEffect, useCallback, useMemo } from "react";
import { Modal } from "react-bootstrap";
import galleryData from "../assets/gallery-data.json";
import "./Gallery.css";

// Get base URL for assets
const baseUrl = import.meta.env.BASE_URL;

// Helper to fix image paths for GitHub Pages
const fixPath = (path) => {
  if (!path) return path;
  // Remove leading slash and prepend base URL
  return path.startsWith('/') ? `${baseUrl}${path.slice(1)}` : path;
};

// Album cover with fallback
const AlbumCover = ({ src, name }) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="album-cover">
      {hasError || !src ? (
        <div className="album-placeholder">📸</div>
      ) : (
        <img
          src={src}
          alt={name}
          onError={() => setHasError(true)}
        />
      )}
    </div>
  );
};

function Gallery() {
  const [selectedAlbum, setSelectedAlbum] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Fix all image paths in albums for GitHub Pages
  const albums = useMemo(() => {
    return galleryData.albums.map(album => ({
      ...album,
      cover: fixPath(album.cover),
      photos: album.photos.map(photo => ({
        ...photo,
        url: fixPath(photo.url)
      }))
    }));
  }, []);

  const openAlbum = (album) => {
    setSelectedAlbum(album);
  };

  const closeAlbum = () => {
    setSelectedAlbum(null);
  };

  const openModal = (index) => {
    setCurrentIndex(index);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  const goToPrev = useCallback(() => {
    if (!selectedAlbum) return;
    setCurrentIndex((prev) =>
      prev === 0 ? selectedAlbum.photos.length - 1 : prev - 1
    );
  }, [selectedAlbum]);

  const goToNext = useCallback(() => {
    if (!selectedAlbum) return;
    setCurrentIndex((prev) =>
      prev === selectedAlbum.photos.length - 1 ? 0 : prev + 1
    );
  }, [selectedAlbum]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!showModal) return;

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToNext();
      } else if (e.key === 'Escape') {
        closeModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showModal, goToPrev, goToNext]);

  const currentPhoto = selectedAlbum?.photos[currentIndex];

  return (
    <section id="gallery">
      <div className="container">
        <h2 className="text-center">Gallery</h2>

        {/* Albums Grid */}
        {!selectedAlbum && (
          <div className="albums-grid">
            {albums.map((album) => (
              <div
                className="album-card"
                key={album.id}
                onClick={() => openAlbum(album)}
              >
                <AlbumCover src={album.cover} name={album.name} />
                <div className="album-info">
                  <h5>{album.name}</h5>
                  <span>{album.photos.length} photos</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Photos View */}
        {selectedAlbum && (
          <>
            <button className="back-btn" onClick={closeAlbum}>
              ← Back to Albums
            </button>
            <h3 className="album-title">{selectedAlbum.name}</h3>

            {selectedAlbum.photos.length === 0 ? (
              <div className="empty-state">
                <span>📷</span>
                <p>No photos in this album yet</p>
              </div>
            ) : (
              <div className="photos-grid">
                {selectedAlbum.photos.map((photo, index) => (
                  <div
                    key={photo.id}
                    className="photo-tile"
                    onClick={() => openModal(index)}
                  >
                    <img src={photo.url} alt={photo.name} loading="lazy" />
                    <div className="photo-overlay">
                      <span>View</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* Photo Modal */}
        <Modal
          show={showModal}
          onHide={closeModal}
          centered
          size="lg"
          className="gallery-modal"
        >
          <Modal.Header closeButton>
            <Modal.Title>{currentPhoto?.name}</Modal.Title>
          </Modal.Header>
          <Modal.Body className="position-relative">
            {currentPhoto && (
              <>
                {selectedAlbum.photos.length > 1 && (
                  <button
                    className="gallery-nav gallery-nav-left"
                    onClick={goToPrev}
                  >
                    &#10094;
                  </button>
                )}
                <img
                  src={currentPhoto.url}
                  alt={currentPhoto.name}
                  className="img-fluid"
                />
                {selectedAlbum.photos.length > 1 && (
                  <button
                    className="gallery-nav gallery-nav-right"
                    onClick={goToNext}
                  >
                    &#10095;
                  </button>
                )}
              </>
            )}
          </Modal.Body>
          <Modal.Footer>
            <small>
              {currentIndex + 1} / {selectedAlbum?.photos.length}
            </small>
          </Modal.Footer>
        </Modal>
      </div>
    </section>
  );
}

export default Gallery;
