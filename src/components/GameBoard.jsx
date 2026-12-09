import '../styles/gameboard.css'
import Card from './Card.jsx'

function GameBoard({ cards, isLoading, onCardClick }) {
  if (isLoading) {
    return (
      <div className="loading-state">
        <div className="spinner"/>
        <p>Loading Pokemon...</p>
      </div>
    )
  }
  return (
    <div className="card-grid">
      {cards.map((pokemon) => (
        <Card key={pokemon.id} pokemon={pokemon} onClick={onCardClick} />
      ))}
    </div>
  )
}

export default GameBoard