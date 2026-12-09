import '../styles/difficultyselector.css'
function DifficultySelector({ difficulty, onDifficultyChange, disabled }) {
  const levels = [
    ['Easy', 8],
    ['Medium', 12],
    ['Hard', 20],
  ]
  return (
    <div className="difficulty-selector">
       {levels.map(([value, count]) => (
        <button type="button"
          key={value}
          className={difficulty === value ? 'active' : ''}
          onClick={() => onDifficultyChange(value)}
          disabled={disabled}> 
         {value} <span>{count} cards</span>
        </button>
      ))} 
    </div>
  )
}

export default DifficultySelector