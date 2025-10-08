function Galeria({ url , nombre }) {
  return (
    <div className="galeria">
        <img src={url} alt={nombre} className="gale-img"/>
     
    </div>
  )
}

export default Galeria