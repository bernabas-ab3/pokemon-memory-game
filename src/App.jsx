import Card from './components/Card.jsx'
import './App.css';
const pokemonList = [
  {
    id: 1,
    name: "Bulbasaur",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png"
  },
  {
    id: 2,
    name: "Ivysaur",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/2.png"
  },
  {
    id: 3,
    name: "Venusaur",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/3.png"
  }
];
function App(){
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
      {pokemonList.map((pokemon)=> (
        <Card 
        key={pokemon.id}
        pokemon={pokemon}
        onClick={()=> console.log(pokemon.name)}
        />
      ))}
      </div>
    </main>
  </div>
)
}
export default App