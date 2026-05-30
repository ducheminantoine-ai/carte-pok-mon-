import React, { useState } from 'react';
import './CardItem.css';

function CardItem({ card, onUpdate, onDelete, isExpanded, onToggleExpand }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(card);

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData(prev => ({
      ...prev,
      [name]: name === 'price' || name === 'quantity' ? parseFloat(value) || '' : value
    }));
  };

  const handleSave = () => {
    onUpdate(card.id, editData);
    setIsEditing(false);
  };

  const priceChange = card.priceHistory.length > 1
    ? ((card.price - card.priceHistory[0].price) / card.priceHistory[0].price * 100).toFixed(1)
    : 0;

  const priceChangeColor = priceChange > 0 ? '#4caf50' : priceChange < 0 ? '#f44336' : '#999';

  const getRarityColor = (rarity) => {
    const colors = {
      'Commune': '#666',
      'Peu commune': '#4caf50',
      'Rare': '#2196f3',
      'Très rare': '#ff9800',
      'Secrète': '#9c27b0'
    };
    return colors[rarity] || '#666';
  };

  if (isEditing) {
    return (
      <div className="card-item editing">
        <div className="card-edit-form">
          <div className="form-group-small">
            <label>Nom</label>
            <input
              type="text"
              name="name"
              value={editData.name}
              onChange={handleEditChange}
            />
          </div>
          <div className="form-group-small">
            <label>Série</label>
            <input
              type="text"
              name="series"
              value={editData.series}
              onChange={handleEditChange}
            />
          </div>
          <div className="form-group-small">
            <label>Prix (€)</label>
            <input
              type="number"
              name="price"
              value={editData.price}
              onChange={handleEditChange}
              step="0.01"
            />
          </div>
          <div className="form-group-small">
            <label>Quantité</label>
            <input
              type="number"
              name="quantity"
              value={editData.quantity}
              onChange={handleEditChange}
              min="1"
            />
          </div>
          <div className="form-group-small">
            <label>Condition</label>
            <select
              name="condition"
              value={editData.condition}
              onChange={handleEditChange}
            >
              <option value="Excellente">Excellente</option>
              <option value="Bon état">Bon état</option>
              <option value="État correct">État correct</option>
              <option value="Usée">Usée</option>
            </select>
          </div>
          <div className="edit-buttons">
            <button className="btn-save" onClick={handleSave}>Enregistrer</button>
            <button className="btn-cancel" onClick={() => setIsEditing(false)}>Annuler</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card-item">
      <div className="card-header">
        <div className="card-title">
          <h3>{card.name}</h3>
          <span className="card-rarity" style={{ color: getRarityColor(card.rarity) }}>
            {card.rarity || 'N/A'}
          </span>
        </div>
        <button className="btn-expand" onClick={onToggleExpand}>
          {isExpanded ? '▼' : '▶'}
        </button>
      </div>

      <div className="card-series">
        <small>{card.series}</small>
      </div>

      <div className="card-price">
        <div className="price-main">{card.price.toFixed(2)}€</div>
        {card.priceHistory.length > 1 && (
          <div className="price-change" style={{ color: priceChangeColor }}>
            {priceChange > 0 ? '↑' : priceChange < 0 ? '↓' : '→'} {Math.abs(priceChange)}%
          </div>
        )}
      </div>

      <div className="card-info">
        <div className="info-item">
          <span className="label">Quantité:</span>
          <span className="value">{card.quantity}</span>
        </div>
        <div className="info-item">
          <span className="label">Condition:</span>
          <span className="value">{card.condition}</span>
        </div>
      </div>

      <div className="card-total">
        <strong>Total: {(card.price * card.quantity).toFixed(2)}€</strong>
      </div>

      {isExpanded && (
        <div className="card-details">
          <div className="details-section">
            <h4>Historique des prix</h4>
            <div className="price-history">
              {card.priceHistory.map((entry, idx) => (
                <div key={idx} className="history-entry">
                  <span>{new Date(entry.date).toLocaleDateString('fr-FR')}</span>
                  <span>{entry.price.toFixed(2)}€</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="card-actions">
        <button className="btn-edit" onClick={() => setIsEditing(true)}>✏️</button>
        <button className="btn-delete" onClick={() => onDelete(card.id)}>🗑️</button>
      </div>
    </div>
  );
}

export default CardItem;
