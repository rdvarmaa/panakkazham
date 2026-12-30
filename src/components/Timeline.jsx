import React from 'react';
import './Timeline.css';

function Timeline() {
  const events = [
    {
      year: '1900s',
      title: 'The Beginning',
      description: 'Kochuparu Kovilamma and Godavarma Thampan establish the Panakkazhathidam family lineage.',
      icon: '🌱'
    },
    {
      year: '1920s-40s',
      title: 'Growing Roots',
      description: 'Five children are born, expanding the family tree with new branches.',
      icon: '🌳'
    },
    {
      year: '1950s-70s',
      title: 'Second Generation',
      description: 'The family grows as the second generation establishes their own families.',
      icon: '👨‍👩‍👧‍👦'
    },
    {
      year: '1980s-90s',
      title: 'Spreading Wings',
      description: 'Family members spread across Kerala and beyond, carrying the legacy forward.',
      icon: '🦅'
    },
    {
      year: '2000s',
      title: 'New Millennium',
      description: 'Modern era begins with the family embracing new opportunities while honoring traditions.',
      icon: '✨'
    },
    {
      year: '2015',
      title: 'Krishnadeepam Begins',
      description: 'First major family reunion bringing together members from across the country.',
      icon: '🪔'
    },
    {
      year: '2017',
      title: 'Continuing Traditions',
      description: 'Krishnadeepam 2017 strengthens family bonds with another memorable gathering.',
      icon: '🎉'
    },
    {
      year: 'Present',
      title: 'Digital Legacy',
      description: 'This website is created to preserve and share our family history for future generations.',
      icon: '💻'
    }
  ];

  return (
    <section id="timeline">
      <div className="container">
        <h2 className="text-center">Our Journey</h2>
        <p className="timeline-subtitle text-center">
          A glimpse through the generations
        </p>

        <div className="timeline-container">
          {events.map((event, index) => (
            <div
              className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
              key={index}
            >
              <div className="timeline-content">
                <span className="timeline-icon">{event.icon}</span>
                <span className="timeline-year">{event.year}</span>
                <h4>{event.title}</h4>
                <p>{event.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Timeline;
