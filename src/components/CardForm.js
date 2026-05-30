import React, { useState } from 'react';
import './CardForm.css';

function CardForm({ onAddCard, series }) {
  const [formData, setFormData] = useState({
    name: '',
    series: '',
    price: '',
    rarity: '',
    quantity: '1',
    condition: 'Bon état'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'price' || name === 'quantity' ? parseFloat(value) || '' : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.series || !formData.price) {
      alert('Veuillez remplir tous les champs obligatoires');
      return;
    }

    onAddCard(formData);
    
    setFormData({
      name: '',
      series: '',
      price: '',
      rarity: '',
      quantity: '1',
      condition: 'Bon état'
    });
  };

  return (
    <div className="card-form">
      <h2>Ajouter une carte</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Nom de la carte *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Ex: Pikachu"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="series">Série *</label>
          <input
            type="text"
            id="series"
            name="series"
            value={formData.series}
            onChange={handleChange}
            placeholder="Ex: Base Set"
            list="series-list"
            required
          />
          <datalist id="series-list">
            {series.map(s => (
              <option key={s} value={s} />
            ))}
          </datalist>
        </div>

        <div className="form-group">
          <label htmlFor="price">Prix (€) *</label>
          <input
            type="number"
            id="price"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="0.00"
            step="0.01"
            min="0"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="rarity">Rareté</label>
          <select
            id="rarity"
            name="rarity"
            value={formData.rarity}
            onChange={handleChange}
          >
            <option value="">Sélectionner...</option>
            <option value="Commune">Commune</option>
            <option value="Peu commune">Peu commune</option>
            <option value="Rare">Rare</option>
            <option value="Très rare">Très rare</option>
            <option value="Secrète">Secrète</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="quantity">Quantité</label>
          <input
            type="number"
            id="quantity"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            min="1"
          />
        </div>

        <div className="form-group">
          <label htmlFor="condition">Condition</label>
          <select
            id="condition"
            name="condition"
            value={formData.condition}
            onChange={handleChange}
          >
            <option value="Excellente">Excellente</option>
            <option value="Bon état">Bon état</option>
            <option value="État correct">État correct</option>
            <option value="Usée">Usée</option>
          </select>
        </div>

        <button type="submit" className="btn-submit">
          Ajouter la carte
        </button>
      </form>
    </div>
  );
}

export default CardForm;
