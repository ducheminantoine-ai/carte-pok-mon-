import React, { useState } from 'react';
import CardItem from './CardItem';
import './CardList.css';

function CardList({ cards, onUpdateCard, onDeleteCard }) {
  const [expandedCard, setExpandedCard] = useState(null);

  if (cards.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">🎴</div>
        <h3>Aucune carte trouvée</h3>
        <p>Commencez par ajouter votre première carte!</p>
      </div>
    );
  }

  return (
    <div className="card-list">
      <h2>Mes cartes ({cards.length})</h2>
      <div className="cards-grid">
        {cards.map(card => (
          <CardItem
            key={card.id}
            card={card}
            onUpdate={onUpdateCard}
            onDelete={onDeleteCard}
            isExpanded={expandedCard === card.id}
            onToggleExpand={() =>
              setExpandedCard(expandedCard === card.id ? null : card.id)
            }
          />
        ))}
      </div>
    </div>
  );
}

export default CardList;
