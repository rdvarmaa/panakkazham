import React, { useState } from 'react';
import { Modal } from 'react-bootstrap';
import familyData from '../assets/family-data.json';
import './Search.css';

function Search() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const handleSearch = (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.trim() === '') {
      setResults([]);
      return;
    }

    const filtered = familyData.filter(person =>
      person.Name.toLowerCase().includes(value.toLowerCase()) ||
      (person.Petname && person.Petname.toLowerCase().includes(value.toLowerCase()))
    );
    setResults(filtered.slice(0, 10));
  };

  const getSpouse = (spouseId) => {
    if (!spouseId) return null;
    return familyData.find(p => p['Sl. No'] === spouseId);
  };

  const getParents = (parentIds) => {
    if (!parentIds) return [];
    const ids = String(parentIds).split(',').map(id => parseInt(id.trim()));
    return familyData.filter(p => ids.includes(p['Sl. No']));
  };

  const openDetails = (person) => {
    setSelectedPerson(person);
    setShowModal(true);
    setResults([]);
    setQuery('');
  };

  return (
    <section id="search">
      <div className="container">
        <h2 className="text-center">Find Family Member</h2>
        <div className="search-wrapper">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search by name..."
              value={query}
              onChange={handleSearch}
              className="search-input"
            />
            {query && (
              <button className="clear-btn" onClick={() => { setQuery(''); setResults([]); }}>
                ✕
              </button>
            )}
          </div>

          {results.length > 0 && (
            <div className="search-results">
              {results.map((person) => (
                <div
                  key={person['Sl. No']}
                  className="search-result-item"
                  onClick={() => openDetails(person)}
                >
                  <span className="result-icon">{person.Sex === 'M' ? '👨' : '👩'}</span>
                  <div className="result-info">
                    <span className="result-name">{person.Name}</span>
                    {person.Petname && (
                      <span className="result-petname">"{person.Petname}"</span>
                    )}
                  </div>
                  {person.DOD && <span className="deceased-badge">Deceased</span>}
                </div>
              ))}
            </div>
          )}

          {query && results.length === 0 && (
            <div className="no-results">No family members found</div>
          )}
        </div>

        {/* Person Details Modal */}
        <Modal show={showModal} onHide={() => setShowModal(false)} centered className="search-modal">
          <Modal.Header closeButton>
            <Modal.Title>{selectedPerson?.Name}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {selectedPerson && (
              <div className="person-details">
                <div className="detail-avatar">
                  {selectedPerson.Sex === 'M' ? '👨' : '👩'}
                </div>

                {selectedPerson.Petname && (
                  <p className="detail-petname">"{selectedPerson.Petname}"</p>
                )}

                <div className="detail-grid">
                  {selectedPerson.DOB && (
                    <div className="detail-item">
                      <span className="detail-label">Born</span>
                      <span className="detail-value">{selectedPerson.DOB}</span>
                    </div>
                  )}
                  {selectedPerson.DOD && (
                    <div className="detail-item">
                      <span className="detail-label">Passed</span>
                      <span className="detail-value">{selectedPerson.DOD}</span>
                    </div>
                  )}
                  {getSpouse(selectedPerson.Spouse) && (
                    <div className="detail-item">
                      <span className="detail-label">Spouse</span>
                      <span className="detail-value">{getSpouse(selectedPerson.Spouse).Name}</span>
                    </div>
                  )}
                  {getParents(selectedPerson.Parents).length > 0 && (
                    <div className="detail-item full-width">
                      <span className="detail-label">Parents</span>
                      <span className="detail-value">
                        {getParents(selectedPerson.Parents).map(p => p.Name).join(' & ')}
                      </span>
                    </div>
                  )}
                  {(selectedPerson.Address || selectedPerson.Adress) && (
                    <div className="detail-item full-width">
                      <span className="detail-label">Address</span>
                      <span className="detail-value">{selectedPerson.Address || selectedPerson.Adress}</span>
                    </div>
                  )}
                  {selectedPerson.Phone && (
                    <div className="detail-item">
                      <span className="detail-label">Phone</span>
                      <span className="detail-value">{selectedPerson.Phone}</span>
                    </div>
                  )}
                  {selectedPerson.Email && (
                    <div className="detail-item">
                      <span className="detail-label">Email</span>
                      <span className="detail-value">{selectedPerson.Email}</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </Modal.Body>
        </Modal>
      </div>
    </section>
  );
}

export default Search;
