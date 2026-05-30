import React, { useState, useEffect } from 'react';
import './App.css';
import CardForm from './components/CardForm';
import CardList from './components/CardList';
import Statistics from './components/Statistics';
import SeriesFilter from './components/SeriesFilter';

function App() {
  const [cards, setCards] = useState([]);
  const [selectedSeries, setSelectedSeries] = useState('Toutes');
  const [sortBy, setSortBy] = useState('series');

  // Charger les données du localStorage au montage
  useEffect(() => {
    const savedCards = localStorage.getItem('pokemonCards');
    if (savedCards) {
      setCards(JSON.parse(savedCards));
    }
  }, []);

  // Sauvegarder les données dans localStorage à chaque modification
  useEffect(() => {
    localStorage.setItem('pokemonCards', JSON.stringify(cards));
  }, [cards]);

  const addCard = (card) => {
    const newCard = {
      ...card,
      id: Date.now(),
      dateAdded: new Date().toISOString(),
      priceHistory: [{ price: card.price, date: new Date().toISOString() }]
    };
    setCards([...cards, newCard]);
  };

  const updateCard = (id, updatedCard) => {
    setCards(cards.map(card => {
      if (card.id === id) {
        const newPriceHistory = [...card.priceHistory];
        if (updatedCard.price !== card.price) {
          newPriceHistory.push({
            price: updatedCard.price,
            date: new Date().toISOString()
          });
        }
        return {
          ...card,
          ...updatedCard,
          priceHistory: newPriceHistory
        };
      }
      return card;
    }));
  };

  const deleteCard = (id) => {
    setCards(cards.filter(card => card.id !== id));
  };

  const getSeries = () => {
    const seriesSet = new Set(cards.map(card => card.series));
    return ['Toutes', ...Array.from(seriesSet).sort()];
  };

  const getFilteredCards = () => {
    let filtered = cards;
    
    if (selectedSeries !== 'Toutes') {
      filtered = filtered.filter(card => card.series === selectedSeries);
    }

    // Tri
    if (sortBy === 'series') {
      filtered.sort((a, b) => a.series.localeCompare(b.series));
    } else if (sortBy === 'price') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    return filtered;
  };

  const filteredCards = getFilteredCards();
  const series = getSeries();

  return (
    <div className="App">
      <header className="app-header">
        <h1>🎴 Pokémon Card Tracker</h1>
        <p>Gérez votre collection de cartes Pokémon</p>
      </header>

      <main className="app-main">
        <div className="container">
          <div className="left-panel">
            <CardForm onAddCard={addCard} series={series.slice(1)} />
          </div>

          <div className="right-panel">
            <Statistics cards={cards} filteredCards={filteredCards} />
            
            <SeriesFilter
              series={series}
              selectedSeries={selectedSeries}
              onSelectSeries={setSelectedSeries}
              sortBy={sortBy}
              onSortChange={setSortBy}
            />

            <CardList
              cards={filteredCards}
              onUpdateCard={updateCard}
              onDeleteCard={deleteCard}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
