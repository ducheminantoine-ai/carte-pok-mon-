import React from 'react';
import './SeriesFilter.css';

function SeriesFilter({ series, selectedSeries, onSelectSeries, sortBy, onSortChange }) {
  return (
    <div className="series-filter">
      <div className="filter-section">
        <label htmlFor="series-select">Filtrer par série:</label>
        <select
          id="series-select"
          value={selectedSeries}
          onChange={(e) => onSelectSeries(e.target.value)}
          className="filter-select"
        >
          {series.map(s => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className="filter-section">
        <label htmlFor="sort-select">Trier par:</label>
        <select
          id="sort-select"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="filter-select"
        >
          <option value="series">Série</option>
          <option value="name">Nom</option>
          <option value="price">Prix (décroissant)</option>
        </select>
      </div>
    </div>
  );
}

export default SeriesFilter;
