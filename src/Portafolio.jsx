import { Link } from "react-router-dom";

function Portafolio() {
  return (
    <div>
      <h1>Portafolio</h1>
      <ul>
        <li><Link to="/proyectos/101">Proyecto 101</Link></li>
      </ul>
    </div>
  );
}

export default Portafolio;
