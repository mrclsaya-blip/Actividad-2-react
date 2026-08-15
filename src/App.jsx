import Saludo from './components/Saludo';
import TarjetaPerfil from './components/TarjetaPerfil';
import Contador from './components/Contador';
import ListaTareas from './components/ListaTareas';
import './App.css'

function App() {
  const usuario1 = {
    nombre: 'Ada Lovelace',
    rol: 'Pionera de la Programación',
    foto: 'https://placehold.co/80',
  };

  return (
    <div>
      <hr />
      <h2>Parte 1: Saludos</h2>
      <Saludo nombre="Valentina" />
      <Saludo nombre="Tomás" />  

      <hr />
      <h2>Parte 2: Tarjetas</h2>
      <div style={{ display: 'flex', gap: '20px' }}>
        <TarjetaPerfil
        nombre={usuario1.nombre}
        cargo={usuario1.rol}
        imagen={usuario1.foto}
        />
        <TarjetaPerfil
        nombre="Grace Hopper"
        cargo="Inventora del compilador"
        imagen="https:/placehold.co/80"
        />
      </div>

      <hr />

      <h2>Parte 3: Contador</h2>
      <Contador /> 

      <hr />

      <h2>Parte 4: Lista de Tareas</h2>
      <ListaTareas />

    </div>
  );
}

export default App;
