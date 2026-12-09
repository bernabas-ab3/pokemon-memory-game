function GameOverModal({ score, onPlayAgain }) {
  return (
    <div className="modal-backdrop">
      <section className="modal">
        <div className="modal-icon">×</div>
        <h2 id="game-over-title">Game Over</h2>
        <p>You clicked the same Pokemon twice.</p>
        <p className="modal-score">Final score: <strong>{score}</strong></p>
        <button type="button" onClick={onPlayAgain}>Play Again</button>
      </section>
    </div>
  )
}

export default GameOverModal