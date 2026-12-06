function Card({pokemon, onClick}){
    return(
   <div className="card" onClick={() => onClick(pokemon.id)}>
    <img src={pokemon.image}/>
    <h3>{pokemon.name}</h3>
   </div>
    )
}
export default Card