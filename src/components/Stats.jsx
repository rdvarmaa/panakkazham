import React from 'react';
import familyData from '../assets/family-data.json';
import './Stats.css';

function Stats() {
  // Calculate statistics
  const totalMembers = familyData.length;
  const males = familyData.filter(p => p.Sex === 'M').length;
  const females = familyData.filter(p => p.Sex === 'F').length;
  const deceased = familyData.filter(p => p.DOD && p.DOD !== '').length;
  const living = totalMembers - deceased;

  // Calculate generations (approximate based on parent chains)
  const getGeneration = (person, visited = new Set()) => {
    if (visited.has(person['Sl. No'])) return 0;
    visited.add(person['Sl. No']);

    if (!person.Parents || person.Parents === '') return 1;
    const parentIds = String(person.Parents).split(',').map(id => parseInt(id.trim()));
    const parent = familyData.find(p => parentIds.includes(p['Sl. No']));
    if (!parent) return 1;
    return 1 + getGeneration(parent, visited);
  };

  const generations = Math.max(...familyData.map(p => getGeneration(p)));

  // Count couples
  const couples = familyData.filter(p => p.Spouse && p.Spouse !== '' && p.Sex === 'M').length;

  const stats = [
    { icon: '👨‍👩‍👧‍👦', label: 'Total Members', value: totalMembers },
    { icon: '🧬', label: 'Generations', value: generations },
    { icon: '👫', label: 'Couples', value: couples },
    { icon: '👨', label: 'Male', value: males },
    { icon: '👩', label: 'Female', value: females },
    { icon: '💚', label: 'Living', value: living },
  ];

  return (
    <section id="stats">
      <div className="container">
        <h2 className="text-center">Family Statistics</h2>
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div className="stat-card" key={index}>
              <span className="stat-icon">{stat.icon}</span>
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stats;
