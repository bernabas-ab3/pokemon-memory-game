import '../styles/card.css'
function Card({ pokemon, onClick }) {
  return (
    <button type="button" 
     className="card" 
     onClick={() => onClick(pokemon.id)}>
      <div className="card-inner">
        <img src={pokemon.image} alt={pokemon.name} />
      </div>
    </button>
  )
}
export default Card