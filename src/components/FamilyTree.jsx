import React, { useState, useMemo } from "react";
import { Modal } from "react-bootstrap";
import familyData from "../assets/family-data.json";
import "./FamilyTree.css";

const FamilyTree = () => {
  // Build person map
  const personMap = useMemo(() => {
    const map = new Map();
    familyData.forEach((person) => {
      map.set(person["Sl. No"], person);
    });
    return map;
  }, []);

  // Find root couple (persons with no parents who have children)
  const rootPerson = useMemo(() => {
    return familyData.find(
      (p) => !p.Parents && p.Spouse && personMap.get(p.Spouse)
    );
  }, [personMap]);

  // Navigation history for breadcrumb
  const [history, setHistory] = useState([rootPerson?.["Sl. No"] || 1]);
  const currentPersonId = history[history.length - 1];

  // Modal state for person details
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Get current person and their family
  const currentPerson = personMap.get(currentPersonId);
  const spouse = currentPerson?.Spouse ? personMap.get(currentPerson.Spouse) : null;

  // Get children of current person (or current person + spouse)
  const children = useMemo(() => {
    if (!currentPerson) return [];

    const parentIds = [currentPersonId];
    if (spouse) parentIds.push(spouse["Sl. No"]);

    return familyData.filter((p) => {
      if (!p.Parents) return false;
      const pIds = p.Parents.toString().split(",").map(Number);
      return pIds.some((id) => parentIds.includes(id));
    });
  }, [currentPerson, spouse, currentPersonId]);

  // Get parents of current person
  const parents = useMemo(() => {
    if (!currentPerson?.Parents) return [];
    const parentIds = currentPerson.Parents.toString().split(",").map(Number);
    return parentIds.map((id) => personMap.get(id)).filter(Boolean);
  }, [currentPerson, personMap]);

  // Navigate to a person's family
  const navigateTo = (personId) => {
    setHistory([...history, personId]);
  };

  // Go back in history
  const goBack = () => {
    if (history.length > 1) {
      setHistory(history.slice(0, -1));
    }
  };

  // Go to specific point in history
  const goToHistory = (index) => {
    setHistory(history.slice(0, index + 1));
  };

  // Get generation number
  const getGeneration = (personId, gen = 1) => {
    const person = personMap.get(personId);
    if (!person?.Parents) return gen;
    const parentIds = person.Parents.toString().split(",").map(Number);
    const parentId = parentIds[0];
    return getGeneration(parentId, gen + 1);
  };

  const currentGeneration = getGeneration(currentPersonId);

  // Check if person has children
  const hasChildren = (personId) => {
    const person = personMap.get(personId);
    if (!person) return false;
    const spouseId = person.Spouse;

    return familyData.some((p) => {
      if (!p.Parents) return false;
      const pIds = p.Parents.toString().split(",").map(Number);
      return pIds.includes(personId) || (spouseId && pIds.includes(spouseId));
    });
  };

  // Open person details modal
  const openDetails = (person, e) => {
    e.stopPropagation();
    setSelectedPerson(person);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedPerson(null);
  };

  const PersonCard = ({ person, isMain = false, onClick, clickable = true }) => {
    const hasKids = hasChildren(person["Sl. No"]);
    const genderClass = person.Sex === "F" ? "female" : "male";
    const isDeceased = person.DOD && person.DOD.trim() !== "";

    return (
      <div
        className={`person-card ${genderClass} ${isMain ? "main-card" : ""} ${clickable && hasKids ? "clickable" : ""} ${isDeceased ? "deceased" : ""}`}
        onClick={() => clickable && hasKids && onClick?.(person["Sl. No"])}
      >
        <button
          className="info-btn"
          onClick={(e) => openDetails(person, e)}
          title="View details"
        >
          ℹ️
        </button>
        <div className="person-avatar">
          {person.Sex === "F" ? "👩" : "👨"}
        </div>
        <div className="person-name">{person.Name}</div>
        {person.Petname && (
          <div className="person-petname">{person.Petname}</div>
        )}
        {person.DOB && (
          <div className="person-dob">🎂 {person.DOB}</div>
        )}
        {isDeceased && (
          <div className="person-deceased">🕊️ {person.DOD}</div>
        )}
        {clickable && hasKids && (
          <div className="view-family-hint">View family →</div>
        )}
      </div>
    );
  };

  // Person Details Modal
  const PersonDetailsModal = () => {
    if (!selectedPerson) return null;

    const spouseData = selectedPerson.Spouse ? personMap.get(selectedPerson.Spouse) : null;
    const parentIds = selectedPerson.Parents ? selectedPerson.Parents.toString().split(",").map(Number) : [];
    const parentsData = parentIds.map(id => personMap.get(id)).filter(Boolean);

    return (
      <Modal show={showModal} onHide={closeModal} centered>
        <Modal.Header closeButton className={`modal-header-${selectedPerson.Sex === "F" ? "female" : "male"}`}>
          <Modal.Title>{selectedPerson.Name}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="person-details">
            <div className="detail-avatar">
              {selectedPerson.Sex === "F" ? "👩" : "👨"}
            </div>

            {selectedPerson.Petname && (
              <div className="detail-row">
                <span className="detail-label">Pet Name:</span>
                <span className="detail-value">{selectedPerson.Petname}</span>
              </div>
            )}

            <div className="detail-row">
              <span className="detail-label">Gender:</span>
              <span className="detail-value">{selectedPerson.Sex === "F" ? "Female" : "Male"}</span>
            </div>

            {selectedPerson.DOB && (
              <div className="detail-row">
                <span className="detail-label">Date of Birth:</span>
                <span className="detail-value">🎂 {selectedPerson.DOB}</span>
              </div>
            )}

            {selectedPerson.DOD && (
              <div className="detail-row">
                <span className="detail-label">Date of Death:</span>
                <span className="detail-value">🕊️ {selectedPerson.DOD}</span>
              </div>
            )}

            {spouseData && (
              <div className="detail-row">
                <span className="detail-label">Spouse:</span>
                <span className="detail-value">❤️ {spouseData.Name}</span>
              </div>
            )}

            {parentsData.length > 0 && (
              <div className="detail-row">
                <span className="detail-label">Parents:</span>
                <span className="detail-value">{parentsData.map(p => p.Name).join(" & ")}</span>
              </div>
            )}

            {(selectedPerson.Address || selectedPerson.Adress) && (
              <div className="detail-row">
                <span className="detail-label">Address:</span>
                <span className="detail-value">📍 {selectedPerson.Address || selectedPerson.Adress}</span>
              </div>
            )}

            {selectedPerson.Phone && (
              <div className="detail-row">
                <span className="detail-label">Phone:</span>
                <span className="detail-value">
                  <a href={`tel:${selectedPerson.Phone}`}>📞 {selectedPerson.Phone}</a>
                </span>
              </div>
            )}

            {selectedPerson.Email && (
              <div className="detail-row">
                <span className="detail-label">Email:</span>
                <span className="detail-value">
                  <a href={`mailto:${selectedPerson.Email}`}>📧 {selectedPerson.Email}</a>
                </span>
              </div>
            )}
          </div>
        </Modal.Body>
      </Modal>
    );
  };

  if (!currentPerson) {
    return <div>No family data found</div>;
  }

  return (
    <section id="family-tree" className="py-5">
      <div className="container">
        <h2 className="text-center mb-4">Panakkazham Family Tree</h2>

        {/* Breadcrumb Navigation */}
        <div className="breadcrumb-nav mb-4">
          {history.map((personId, index) => {
            const person = personMap.get(personId);
            return (
              <span key={personId}>
                {index > 0 && <span className="breadcrumb-separator"> → </span>}
                <span
                  className={`breadcrumb-item ${index === history.length - 1 ? "active" : ""}`}
                  onClick={() => index < history.length - 1 && goToHistory(index)}
                >
                  {person?.Name || "Unknown"}
                </span>
              </span>
            );
          })}
        </div>

        {/* Generation indicator */}
        <div className="text-center mb-3">
          <span className="badge bg-secondary">Generation {currentGeneration}</span>
        </div>

        {/* Parents (if any) */}
        {parents.length > 0 && (
          <div className="parents-section mb-4">
            <h6 className="text-muted text-center">Parents</h6>
            <div className="parents-container">
              {parents.map((parent) => (
                <div
                  key={parent["Sl. No"]}
                  className="parent-mini"
                  onClick={() => navigateTo(parent["Sl. No"])}
                >
                  {parent.Sex === "F" ? "👩" : "👨"} {parent.Name}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Main Couple */}
        <div className="couple-section">
          <h5 className="text-center mb-3">
            {spouse ? "The Couple" : currentPerson.Name}
          </h5>
          <div className="couple-container">
            <PersonCard person={currentPerson} isMain clickable={false} />
            {spouse && (
              <>
                <div className="marriage-connector">
                  <span className="heart">❤️</span>
                </div>
                <PersonCard person={spouse} isMain clickable={false} />
              </>
            )}
          </div>
        </div>

        {/* Children */}
        {children.length > 0 && (
          <div className="children-section mt-5">
            <h5 className="text-center mb-3">
              Children ({children.length})
            </h5>
            <div className="connector-line"></div>
            <div className="children-container">
              {children.map((child) => (
                <div key={child["Sl. No"]} className="child-wrapper">
                  <div className="child-connector"></div>
                  <PersonCard
                    person={child}
                    onClick={navigateTo}
                    clickable={true}
                  />
                  {child.Spouse && personMap.get(child.Spouse) && (
                    <div className="spouse-badge">
                      ❤️ {personMap.get(child.Spouse)?.Name}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {children.length === 0 && (
          <div className="text-center mt-4 text-muted">
            <p>No children recorded</p>
          </div>
        )}

        {/* Legend */}
        <div className="legend mt-5">
          <div className="legend-item">
            <span className="legend-color male"></span>
            Male
          </div>
          <div className="legend-item">
            <span className="legend-color female"></span>
            Female
          </div>
          <div className="legend-item">
            <span>❤️</span> Married
          </div>
          <div className="legend-item">
            <span>🕊️</span> Deceased
          </div>
        </div>

        {/* Person Details Modal */}
        <PersonDetailsModal />

        {/* Floating Home Button */}
        <button
          className="floating-home-btn"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          title="Go to Top"
        >
          ⬆️
        </button>
      </div>
    </section>
  );
};

export default FamilyTree;
