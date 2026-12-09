import '../styles/header.css'
function Header({ score, bestScore }) {
  return (
    <header className="game-header">
      <h1>Pokemon Memory Game</h1>
      <div className="score-board">
        <p>Current score: <strong>{score}</strong></p>
        <p>Best score: <strong>{bestScore}</strong></p>
      </div>
    </header>
  )
}

export default Header