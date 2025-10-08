function Card({ nombre, descripcion, foto }) {
  return (
    
    <div className="card">
      <img src={foto} alt={nombre} className="card-img" />
      <h2>{nombre}</h2>
      <p>{descripcion}</p>
    </div>
  )
}

export default Card
