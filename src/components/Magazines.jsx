import React, { useState, useCallback, useMemo } from 'react';
import { Modal } from 'react-bootstrap';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import magazinesData from '../assets/magazines-data.json';
import './Magazines.css';

// Set up PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

// Get base URL for assets
const baseUrl = import.meta.env.BASE_URL;

// Helper to fix paths for GitHub Pages
const fixPath = (path) => {
  if (!path) return path;
  return path.startsWith('/') ? `${baseUrl}${path.slice(1)}` : path;
};

// PDF Thumbnail component - renders first page as cover
function PdfThumbnail({ pdfUrl, year }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="magazine-cover-placeholder" style={{ display: 'flex' }}>
        <span className="magazine-icon">📖</span>
        <span className="magazine-year">{year}</span>
      </div>
    );
  }

  return (
    <>
      {!isLoaded && (
        <div className="magazine-cover-placeholder" style={{ display: 'flex' }}>
          <div className="thumbnail-loading"></div>
        </div>
      )}
      <Document
        file={pdfUrl}
        onLoadSuccess={() => setIsLoaded(true)}
        onLoadError={() => setHasError(true)}
        loading=""
        className={`pdf-thumbnail-doc ${isLoaded ? 'loaded' : ''}`}
      >
        <Page
          pageNumber={1}
          width={280}
          renderTextLayer={false}
          renderAnnotationLayer={false}
          loading=""
        />
      </Document>
    </>
  );
}

function Magazines() {
  const [selectedMagazine, setSelectedMagazine] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [scale, setScale] = useState(1.0);
  const [isLoading, setIsLoading] = useState(true);

  // Fix all paths for GitHub Pages
  const magazines = useMemo(() => {
    return magazinesData.magazines.map(mag => ({
      ...mag,
      cover: fixPath(mag.cover),
      pdf: fixPath(mag.pdf)
    }));
  }, []);

  const openMagazine = (magazine) => {
    setSelectedMagazine(magazine);
    setPageNumber(1);
    setScale(1.0);
    setIsLoading(true);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedMagazine(null);
    setNumPages(null);
    setPageNumber(1);
  };

  const onDocumentLoadSuccess = useCallback(({ numPages }) => {
    setNumPages(numPages);
    setIsLoading(false);
  }, []);

  const goToPrevPage = () => {
    setPageNumber((prev) => Math.max(prev - 1, 1));
  };

  const goToNextPage = () => {
    setPageNumber((prev) => Math.min(prev + 1, numPages || prev));
  };

  const zoomIn = () => {
    setScale((prev) => Math.min(prev + 0.25, 3));
  };

  const zoomOut = () => {
    setScale((prev) => Math.max(prev - 0.25, 0.5));
  };

  const resetZoom = () => {
    setScale(1.0);
  };

  return (
    <section id="magazines">
      <div className="container">
        <h2 className="text-center">Our Magazine</h2>
        <p className="magazines-subtitle text-center">
          Our cherished souvenir editions through the years
        </p>

        <div className="magazines-grid">
          {magazines.map((magazine) => (
            <div
              className="magazine-card"
              key={magazine.id}
              onClick={() => openMagazine(magazine)}
            >
              <div className="magazine-cover">
                <PdfThumbnail pdfUrl={magazine.pdf} year={magazine.year} />
              </div>
              <div className="magazine-info">
                <h4>{magazine.title}</h4>
                <p>{magazine.description}</p>
                <span className="read-magazine">Read Magazine</span>
              </div>
            </div>
          ))}
        </div>

        {/* PDF Reader Modal */}
        <Modal
          show={showModal}
          onHide={closeModal}
          centered
          size="xl"
          className="magazine-modal"
          fullscreen="lg-down"
        >
          <Modal.Header closeButton>
            <Modal.Title>{selectedMagazine?.title}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {selectedMagazine && (
              <div className="pdf-viewer-container">
                {/* Controls */}
                <div className="pdf-controls">
                  <div className="pdf-nav-controls">
                    <button
                      onClick={goToPrevPage}
                      disabled={pageNumber <= 1}
                      className="pdf-btn"
                      title="Previous Page"
                    >
                      &#8249;
                    </button>
                    <span className="page-info">
                      Page {pageNumber} of {numPages || '...'}
                    </span>
                    <button
                      onClick={goToNextPage}
                      disabled={pageNumber >= numPages}
                      className="pdf-btn"
                      title="Next Page"
                    >
                      &#8250;
                    </button>
                  </div>
                  <div className="pdf-zoom-controls">
                    <button onClick={zoomOut} className="pdf-btn" title="Zoom Out">
                      -
                    </button>
                    <button onClick={resetZoom} className="pdf-btn zoom-level" title="Reset Zoom">
                      {Math.round(scale * 100)}%
                    </button>
                    <button onClick={zoomIn} className="pdf-btn" title="Zoom In">
                      +
                    </button>
                  </div>
                  <a
                    href={selectedMagazine.pdf}
                    download
                    className="pdf-btn download-btn"
                    title="Download PDF"
                  >
                    Download
                  </a>
                </div>

                {/* PDF Document */}
                <div className="pdf-document-wrapper">
                  {isLoading && (
                    <div className="pdf-loading">
                      <div className="spinner"></div>
                      <p>Loading magazine...</p>
                    </div>
                  )}
                  <Document
                    file={selectedMagazine.pdf}
                    onLoadSuccess={onDocumentLoadSuccess}
                    onLoadError={(error) => console.error('PDF load error:', error)}
                    loading=""
                  >
                    <Page
                      pageNumber={pageNumber}
                      scale={scale}
                      renderTextLayer={true}
                      renderAnnotationLayer={true}
                      loading=""
                    />
                  </Document>
                </div>
              </div>
            )}
          </Modal.Body>
        </Modal>
      </div>
    </section>
  );
}

export default Magazines;
