import React, { useState } from 'react';
import { Modal } from 'react-bootstrap';
import storiesData from '../assets/stories-data.json';
import './Stories.css';

function Stories() {
  const [selectedStory, setSelectedStory] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const openStory = (story) => {
    setSelectedStory(story);
    setShowModal(true);
  };

  return (
    <section id="stories">
      <div className="container">
        <h2 className="text-center">Family Stories</h2>
        <p className="stories-subtitle text-center">
          Tales passed down through generations
        </p>

        <div className="stories-grid">
          {storiesData.stories.map((story) => (
            <div
              className="story-card"
              key={story.id}
              onClick={() => openStory(story)}
            >
              <div className="story-icon">📖</div>
              <h4>{story.title}</h4>
              <p>{story.summary}</p>
              <span className="read-more">Read Story →</span>
            </div>
          ))}

          {/* Placeholder for adding more stories */}
          <div className="story-card add-story">
            <div className="story-icon">✨</div>
            <h4>Share Your Story</h4>
            <p>Have a family story to share? Contact us to add it here.</p>
          </div>
        </div>

        {/* Story Modal */}
        <Modal
          show={showModal}
          onHide={() => setShowModal(false)}
          centered
          size="lg"
          className="story-modal"
        >
          <Modal.Header closeButton>
            <Modal.Title>{selectedStory?.title}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {selectedStory && (
              <div className="story-content">
                {selectedStory.image && (
                  <img src={selectedStory.image} alt={selectedStory.title} className="story-image" />
                )}
                <p>{selectedStory.content}</p>
                {selectedStory.author && (
                  <p className="story-author">— {selectedStory.author}</p>
                )}
              </div>
            )}
          </Modal.Body>
        </Modal>
      </div>
    </section>
  );
}

export default Stories;
