import React, { useState, useEffect } from 'react';
import { Modal } from 'react-bootstrap';
import './VideoGallery.css';

// Get base URL for assets
const baseUrl = import.meta.env.BASE_URL;

function VideoGallery() {
  const [videos, setVideos] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    // Scan for videos in albums (we know there are mp4 files in Krishnadeepam 2015)
    const videoList = [
      {
        id: '1',
        name: 'Family Moment 1',
        url: `${baseUrl}images/albums/Krishnadeepam 2015/V_20150808_201059.mp4`,
        thumbnail: `${baseUrl}images/albums/Krishnadeepam 2015/P_20150808_200952.jpg`
      },
      {
        id: '2',
        name: 'Family Moment 2',
        url: `${baseUrl}images/albums/Krishnadeepam 2015/V_20150808_203027.mp4`,
        thumbnail: `${baseUrl}images/albums/Krishnadeepam 2015/P_20150808_203035.jpg`
      },
      {
        id: '3',
        name: 'Family Moment 3',
        url: `${baseUrl}images/albums/Krishnadeepam 2015/V_20150809_141243.mp4`,
        thumbnail: `${baseUrl}images/albums/Krishnadeepam 2015/P_20150809_141552.jpg`
      }
    ];
    setVideos(videoList);
  }, []);

  const openVideo = (video) => {
    setSelectedVideo(video);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedVideo(null);
  };

  return (
    <section id="videos">
      <div className="container">
        <h2 className="text-center">Family Videos</h2>
        <p className="videos-subtitle text-center">
          Precious moments captured on video
        </p>

        {videos.length === 0 ? (
          <p className="text-center text-muted">No videos available yet</p>
        ) : (
          <div className="videos-grid">
            {videos.map((video) => (
              <div
                className="video-card"
                key={video.id}
                onClick={() => openVideo(video)}
              >
                <div className="video-thumbnail">
                  <img src={video.thumbnail} alt={video.name} />
                  <div className="play-overlay">
                    <span className="play-icon">▶</span>
                  </div>
                </div>
                <div className="video-info">
                  <h5>{video.name}</h5>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Video Modal */}
        <Modal
          show={showModal}
          onHide={closeModal}
          centered
          size="lg"
          className="video-modal"
        >
          <Modal.Header closeButton>
            <Modal.Title>{selectedVideo?.name}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {selectedVideo && (
              <video
                controls
                autoPlay
                className="modal-video"
                src={selectedVideo.url}
              >
                Your browser does not support the video tag.
              </video>
            )}
          </Modal.Body>
        </Modal>
      </div>
    </section>
  );
}

export default VideoGallery;
