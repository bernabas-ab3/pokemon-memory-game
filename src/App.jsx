import shuffle from './utils/shuffle.js'
import {useState, useEffect} from 'react'
import Card from './components/Card.jsx'
import './App.css';
function getRandomIds(count, max = 1025) {
  const ids = new Set();
  while (ids.size < count) {
    const randomId = Math.floor(Math.random() * max) + 1; 
    ids.add(randomId);
  }
  return Array.from(ids);
}
const difficultyLevels = {
  easy: 6,
  medium: 8,
  hard: 12 
}
function App(){
  const [cards, setCards] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [clickedIds, setClickedIds] = useState([])
  const [score, setScore] = useState(0)
  const [bestScore, setBestScore]= useState(Number(localStorage.getItem("bestScore")) || 0)
  const [gameStatus, setGameStatus]= useState("playing")
  const [difficulty, setDifficulty] = useState("easy")

const cardCount = difficultyLevels[difficulty]
  useEffect(() => {
    async function fetchPokemon() {
      setIsLoading(true);
      try {
        const ids = getRandomIds(cardCount)
        const promises = ids.map(async (id) => {
          const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`
          );
          if (!response.ok) {
            throw new Error(`Failed to fetch pokemon ${id}`);
          }
          const data = await response.json();
          return {
            id: data.id,
            name: data.name,
            image: data.sprites.other['official-artwork'].front_default
          };
        });
        const pokemon = await Promise.all(promises);
        setCards(pokemon);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    }
    fetchPokemon();
  }, [cardCount]);
  if (error) {
    return <h2>Error: {error}</h2>;
  }
function handleShuffle(){
  setCards((cards)=> shuffle(cards))
}
function resetGame(){
  setScore(0)
  setClickedIds([])
  setGameStatus("playing")
  setCards((currentCards)=> shuffle(currentCards))
}
function handleCardClick(id){
if(gameStatus !== "playing") return
if(clickedIds.includes(id)){
  console.log("you lose")
   resetGame();
  return
}
const updatedIds = [...clickedIds, id]
setClickedIds(updatedIds)
const newScore = score + 1
setScore(newScore) 
if(newScore > bestScore){
  setBestScore(newScore)
  localStorage.setItem("bestScore", newScore)
}
if(updatedIds.length === cards.length){
  setGameStatus("won")
  console.log("you won")
}
handleShuffle()
}

return(
  <div className="app">
    <header>
    <h1>Pokemon Memory Game</h1>
    <div className="score">
      <p>Current score: {score}</p>
      <p>High score: {bestScore}</p>
       </div>
    </header>
    <main>
      <div className="level">
        <button onClick={()=> setDifficulty("easy")}>Easy</button>
        <button onClick={()=> setDifficulty("medium")}>Medium</button>
        <button onClick={()=> setDifficulty("hard")}>Hard</button>
      </div>
      <div className="card-grid">
      {cards.map((pokemon)=> (
        <Card 
        key={pokemon.id}
        pokemon={pokemon}
        onClick={handleCardClick}
        />
      ))}
      </div>
    </main>
  </div>
)
}
export default App