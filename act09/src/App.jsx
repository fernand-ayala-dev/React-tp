import "./App.css";
import Titulo from "./componentes/Titulo";
import Logo from "./componentes/Logo";
import Card from "./componentes/Card";
import Galeria from "./componentes/Galeria";

function App() {
  const imagenes = [
    {
      id: 1,
      url: "https://images.pexels.com/photos/66898/elephant-cub-tsavo-kenya-66898.jpeg?_gl=1*tgpcyx*_ga*MjA1NzYwODcxMC4xNzU5ODc5Njgz*_ga_8JE65Q40S6*czE3NTk4Nzk2ODMkbzEkZzEkdDE3NTk4Nzk2ODckajU2JGwwJGgw",
      nombre: "animal_01",
    },
    {
      id: 2,
      url: "https://images.pexels.com/photos/47547/squirrel-animal-cute-rodents-47547.jpeg?_gl=1*1qchlsu*_ga*MjA1NzYwODcxMC4xNzU5ODc5Njgz*_ga_8JE65Q40S6*czE3NTk4Nzk2ODMkbzEkZzEkdDE3NTk4Nzk3NTEkajU5JGwwJGgw",
      nombre: "animal_02",
    },
    {
      id: 3,
      url: "https://images.pexels.com/photos/62289/yemen-chameleon-chamaeleo-calyptratus-chameleon-reptile-62289.jpeg?_gl=1*4dy6la*_ga*MjA1NzYwODcxMC4xNzU5ODc5Njgz*_ga_8JE65Q40S6*czE3NTk4ODI3ODYkbzIkZzEkdDE3NTk4ODI3ODkkajU3JGwwJGgw",
      nombre: "animal_03",
    },
    {
      id: 4,
      url: "https://images.pexels.com/photos/17811/pexels-photo.jpg?_gl=1*7cjgbn*_ga*MjA1NzYwODcxMC4xNzU5ODc5Njgz*_ga_8JE65Q40S6*czE3NTk4ODI3ODYkbzIkZzEkdDE3NTk4ODI4MzYkajEwJGwwJGgw",
      nombre: "animal_04",
    },
  ];

  const rescatista = [
    {
      id: 1,
      nombre: "Fundación GüiráOga",
      descripcion:
        "Centro de rescate y rehabilitación de fauna silvestre en Misiones",
      foto: "https://magiaenelcamino.com.ar/wp-content/2017/11/IMG_6142.jpg",
    },

    {
      id: 2,
      nombre: "OHANA Rescate Animal",
      descripcion: "Rescate y cuidado de animales silvestres y domésticos.",
      foto: "https://actualidadsur.com.ar/wp-content/uploads/2023/05/RESERVA-OHANA-850x560.jpg",
    },

    {
      id: 3,
      nombre: "Proyecto Yaguareté",
      descripcion: "Conservación del yaguareté y educación ambiental.",
      foto: "https://lavozdecataratas.com/wp-content/uploads/2023/11/9-300x196.jpg",
    },
  ];
  return (
    <>
      <header>
        <Logo imgUrl="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg" />
        <Titulo nombre="Componentes de REACT" />
      </header>
      <main>
        <h2>Rescatistas</h2>
        <div className="App">
          <div className="lista-card">
            {rescatista.map((rescatista) => (
              <Card
                key={rescatista.id}
                nombre={rescatista.nombre}
                foto={rescatista.foto}
                descripcion={rescatista.descripcion}
              />
            ))}
          </div>
       
          <h2>Galeria</h2>
          <div className="galeria">
            {imagenes.map((imagenes) => (
              <Galeria
                key={imagenes.id}
                url={imagenes.url}
                nombre={imagenes.nombre}
              />
            ))}
          </div>
        </div>
       
      </main>
      <footer>
        <p>Ayala Fernanda | Aplicaciones Hibridas</p>
      </footer>
    </>
  );
}

export default App;
