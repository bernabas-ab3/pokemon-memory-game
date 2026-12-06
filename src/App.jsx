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
function App(){
  const [cards, setCards] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  
  useEffect(() => {
    async function fetchPokemon() {
      setIsLoading(true);
      try {
        const ids = getRandomIds(12)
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
  }, []);
  if (error) {
    return <h2>Error: {error}</h2>;
  }
function handleShuffle(){
  setCards((cards)=> shuffle(cards))
}
return(
  <div className="app">
    <header>
    <h1>Pokemon Memory Game</h1>
    <div className="score">
      <p>Current score: 0</p>
      <p>High score: 0</p>
       </div>
    </header>
    <main>
      <div className="level">
        <button>Easy</button>
        <button>Medium</button>
        <button>Difficult</button>
      </div>
      <div className="card-grid">
      {cards.map((pokemon)=> (
        <Card 
        key={pokemon.id}
        pokemon={pokemon}
        onClick={handleShuffle}
        />
      ))}
      </div>
    </main>
  </div>
)
}
export default App