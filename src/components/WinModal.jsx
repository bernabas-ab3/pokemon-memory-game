function WinModal({ score, onPlayAgain }) {
  return (
    <div className="modal-backdrop">
      <section className="modal win-modal">
        <div className="modal-icon">★</div>
        <h2 id="win-title">You Win!</h2>
        <p>You clicked every Pokemon exactly once.</p>
        <p className="modal-score">Final score: <strong>{score}</strong></p>
        <button type="button" onClick={onPlayAgain}>Play Again</button>
      </section>
    </div>
  )
}

export default WinModal