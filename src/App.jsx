import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import DifficultySelector from './components/DifficultySelector.jsx'
import GameBoard from './components/GameBoard.jsx'
import GameOverModal from './components/GameOverModal.jsx'
import WinModal from './components/WinModal.jsx'
import shuffle from './utils/shuffle.js'
import './App.css'

function getRandomIds(count, max = 1025) {
  const ids = new Set()
  while (ids.size < count) {
    ids.add(Math.floor(Math.random() * max) + 1)
  }
  return Array.from(ids)
}

const difficultyLevels = {
  Easy: 8,
  Medium: 12,
  Hard: 20,
}

function App() {
  const [cards, setCards] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [clickedIds, setClickedIds] = useState([])
  const [score, setScore] = useState(0)
  const [bestScore, setBestScore] = useState(() => {
    const savedScore =
      localStorage.getItem('pokemon-memory-best-score') ??
      localStorage.getItem('bestScore')
    return Number(savedScore) || 0
  })
  const [gameStatus, setGameStatus] = useState('playing')
  const [difficulty, setDifficulty] = useState('Easy')
  const [fetchAttempt, setFetchAttempt] = useState(0)

  const cardCount = difficultyLevels[difficulty]

  useEffect(() => {
    const abortController = new AbortController()

    async function fetchPokemon() {
      setIsLoading(true)
      setError(null)
      setScore(0)
      setClickedIds([])
      setGameStatus('playing')

      try {
        const ids = getRandomIds(cardCount)
        const promises = ids.map(async (id) => {
          const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`, {
            signal: abortController.signal,
          })
          if (!response.ok) {
            throw new Error(`Failed to fetch Pokemon ${id}`)
          }
          const data = await response.json()
          return {
            id: data.id,
            name: data.name,
            image:
              data.sprites.other?.['official-artwork']?.front_default ??
              data.sprites.front_default,
          }
        })
        const pokemon = await Promise.all(promises)
        setCards(shuffle(pokemon))
      } catch (fetchError) {
        if (fetchError.name !== 'AbortError') {
          setError(fetchError.message)
          setCards([])
        }
      } finally {
        if (!abortController.signal.aborted) setIsLoading(false)
      }
    }

    fetchPokemon()
    return () => abortController.abort()
  }, [cardCount, fetchAttempt])

  function resetRound() {
    setScore(0)
    setClickedIds([])
    setGameStatus('playing')
    setCards((currentCards) => shuffle(currentCards))
  }

  function handleDifficultyChange(level) {
    if (level !== difficulty) setDifficulty(level)
  }

  function handleCardClick(id) {
    if (gameStatus !== 'playing' || isLoading) return

    if (clickedIds.includes(id)) {
      setGameStatus('lost')
      return
    }

    const updatedIds = [...clickedIds, id]
    const newScore = score + 1

    setClickedIds(updatedIds)
    setScore(newScore)

    if (newScore > bestScore) {
      setBestScore(newScore)
      localStorage.setItem('pokemon-memory-best-score', String(newScore))
    }

    if (updatedIds.length === cards.length) {
      setGameStatus('won')
      return
    }

    setCards((currentCards) => shuffle(currentCards))
  }

  return (
    <div className="app">
      <Header score={score} bestScore={bestScore} />
      <main>
        <DifficultySelector 
          difficulty={difficulty}
          onDifficultyChange={handleDifficultyChange}
          disabled={isLoading}/>  
        {error ? (
          <div className="error-state">
            <h2>Could not load Pokemon</h2>
            <p>{error}</p>
            <button type="button" onClick={() => setFetchAttempt((attempt) => attempt + 1)}>
              Try again
            </button>
          </div>
        ) : (
          <GameBoard cards={cards} isLoading={isLoading} onCardClick={handleCardClick} />
        )}
      </main>

      {gameStatus === 'lost' && (
        <GameOverModal score={score} onPlayAgain={resetRound} />
      )}
      {gameStatus === 'won' && (
        <WinModal score={score} onPlayAgain={resetRound} />
      )}
    </div>
  )
}
export default App