import React from 'react';
import familyData from '../assets/family-data.json';
import './Memorial.css';

function Memorial() {
  // Filter deceased members
  const deceased = familyData.filter(p => p.DOD && p.DOD !== '');

  return (
    <section id="memorial">
      <div className="container">
        <h2 className="text-center">In Loving Memory</h2>
        <p className="memorial-subtitle text-center">
          Honoring those who came before us and laid the foundation of our family
        </p>

        {deceased.length === 0 ? (
          <p className="text-center text-muted">No memorial entries yet</p>
        ) : (
          <div className="memorial-grid">
            {deceased.map((person) => (
              <div className="memorial-card" key={person['Sl. No']}>
                <div className="memorial-photo">
                  {person.Sex === 'M' ? '👴' : '👵'}
                </div>
                <div className="memorial-info">
                  <h4>{person.Name}</h4>
                  {person.Petname && <p className="petname">"{person.Petname}"</p>}
                  <p className="dates">
                    {person.DOB || '?'} - {person.DOD}
                  </p>
                </div>
                <div className="memorial-candle">🕯️</div>
              </div>
            ))}
          </div>
        )}

        <div className="memorial-quote">
          <p>"Those we love don't go away, they walk beside us every day."</p>
        </div>
      </div>
    </section>
  );
}

export default Memorial;
