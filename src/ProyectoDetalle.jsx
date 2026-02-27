import { useParams } from "react-router-dom";

function ProyectoDetalle() {
  const { codigo } = useParams();

  return (
    <div>
      <h1>Detalle del Proyecto</h1>
      <p><strong>Código del proyecto:</strong> {codigo}</p>

      <hr />

      <h2>Preguntas sobre React Router</h2>

      <h3>¿Qué es una SPA?</h3>
      <p>
        Una SPA (Single Page Application) es una aplicación web que carga una sola
        página HTML y actualiza su contenido dinámicamente sin recargar el
        navegador, mejorando la experiencia del usuario.
      </p>

      <h3>¿Para qué sirve BrowserRouter?</h3>
      <p>
        BrowserRouter permite manejar la navegación de la aplicación usando la
        URL del navegador, haciendo posible que React controle las rutas sin
        recargar la página.
      </p>

      <h3>¿Cuál es la función de Route?</h3>
      <p>
        Route se utiliza para definir qué componente se debe renderizar cuando la
        URL coincide con una ruta específica.
      </p>

      <h3>¿Qué hace useParams?</h3>
      <p>
        useParams permite obtener los parámetros dinámicos de la URL, como el
        código del proyecto que se envía en la ruta.
      </p>

      <h3>¿Cuándo usarías useNavigate?</h3>
      <p>
        useNavigate se usa cuando se necesita redirigir al usuario mediante
        código, por ejemplo al presionar un botón, después de un login o tras
        completar una acción.
      </p>
    </div>
  );
}

export default ProyectoDetalle;