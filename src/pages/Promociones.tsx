import { Helmet } from "react-helmet-async";
import promocion from '../assets/promocion.jpg';
import { Link } from "react-router-dom";

function Promociones() {
  return (
    <main id="contenido" tabIndex={-1}>
      {/* Metadatos propios de esta página, siguiendo el ejemplo del docente. */}
      <Helmet>
        <title>Promociones de viajes nacionales e internacionales | TravelBol</title>
        <meta name="description" content="Explora las promociones de TravelBol: Uyuni, Cusco y Machu Picchu, Río de Janeiro y Cartagena de Indias. Encuentra tu próximo destino de vacaciones." />
        <meta name="author" content="TravelBol" />
        <meta property="og:title" content="Promociones de viajes nacionales e internacionales | TravelBol" />
        <meta property="og:description" content="Explora las promociones de TravelBol: Uyuni, Cusco y Machu Picchu, Río de Janeiro y Cartagena de Indias. Encuentra tu próximo destino de vacaciones." />
        <meta property="og:image" content={new URL(promocion, window.location.origin).href} />
        <meta property="og:image:alt" content="Ilustración de promociones de viajes con un avión y monumentos del mundo" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="es_BO" />
        <meta property="og:site_name" content="TravelBol" />
        <meta property="og:url" content={new URL("/promociones", window.location.origin).href} />
        <link rel="canonical" href={new URL("/promociones", window.location.origin).href} />
      </Helmet>

      <h1>Promociones de Temporada</h1>

      <img
        src={promocion}
        alt="Ilustración de promociones de viajes con un avión y monumentos del mundo"
        width={1108}
        height={980}
        className="page-image promocion-image"
        fetchPriority="high"
      />

      <ul>

        <li>
          Uyuni 3 días y 2 noches
        </li>

        <li>
          Cusco y Machu Picchu
        </li>

        <li>
          Río de Janeiro
        </li>

        <li>
          Cartagena de Indias
        </li>

      </ul>

      <p>
        Promociones válidas hasta fin de mes.
      </p>

      <Link to="/">
        ← Volver al Inicio
      </Link>

    </main>
  );
}

export default Promociones;