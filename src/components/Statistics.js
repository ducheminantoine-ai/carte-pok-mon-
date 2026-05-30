import React from 'react';
import './Statistics.css';

function Statistics({ cards, filteredCards }) {
  const totalCards = filteredCards.reduce((sum, card) => sum + card.quantity, 0);
  const totalValue = filteredCards.reduce((sum, card) => sum + (card.price * card.quantity), 0);
  const averagePrice = filteredCards.length > 0
    ? (filteredCards.reduce((sum, card) => sum + card.price, 0) / filteredCards.length)
    : 0;

  const allSeriesCount = new Set(cards.map(card => card.series)).size;
  const allCardsCount = cards.reduce((sum, card) => sum + card.quantity, 0);
  const allValue = cards.reduce((sum, card) => sum + (card.price * card.quantity), 0);

  return (
    <div className="statistics">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">🎴</div>
          <div className="stat-content">
            <div className="stat-label">Cartes</div>
            <div className="stat-value">{totalCards}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <div className="stat-label">Valeur</div>
            <div className="stat-value">{totalValue.toFixed(2)}€</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <div className="stat-label">Prix moyen</div>
            <div className="stat-value">{averagePrice.toFixed(2)}€</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📚</div>
          <div className="stat-content">
            <div className="stat-label">Séries</div>
            <div className="stat-value">{allSeriesCount}</div>
          </div>
        </div>
      </div>

      <div className="stats-total">
        <div className="total-item">
          <span>Total général:</span>
          <strong>{allCardsCount} cartes • {allValue.toFixed(2)}€</strong>
        </div>
      </div>
    </div>
  );
}

export default Statistics;
