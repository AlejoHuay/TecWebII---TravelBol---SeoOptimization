import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import travel from '../assets/travel.jpg';

function Home() {
  return (
    <main id="contenido" tabIndex={-1}>
      {/* Metadatos propios de esta página, siguiendo el ejemplo del docente. */}
      <Helmet>
        <title>Viajes y paquetes turísticos en Bolivia | TravelBol</title>
        <meta name="description" content="Descubre destinos nacionales e internacionales con TravelBol. Explora nuestros paquetes turísticos, hospedaje y asesoramiento para tus vacaciones." />
        <meta name="author" content="TravelBol" />
        <meta property="og:title" content="Viajes y paquetes turísticos en Bolivia | TravelBol" />
        <meta property="og:description" content="Descubre destinos nacionales e internacionales con TravelBol. Explora nuestros paquetes turísticos, hospedaje y asesoramiento para tus vacaciones." />
        <meta property="og:image" content={new URL(travel, window.location.origin).href} />
        <meta property="og:image:alt" content="Cartel de madera con el texto Time to Travel frente a una playa" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="es_BO" />
        <meta property="og:site_name" content="TravelBol" />
        <meta property="og:url" content={new URL("/", window.location.origin).href} />
        <link rel="canonical" href={new URL("/", window.location.origin).href} />
      </Helmet>

      <h1>TravelBol</h1>

      <img
        src={travel}
        alt="Cartel de madera con el texto Time to Travel frente a una playa"
        width={845}
        height={549}
        className="page-image travel-image"
        fetchPriority="high"
      />

      <p>
        Descubre destinos turísticos nacionales e internacionales.
      </p>

      <p>
        Nuestra agencia ofrece paquetes turísticos,
        hospedaje y asesoramiento para tus vacaciones.
      </p>

      <nav aria-label="Explorar viajes">
        <Link to="/destino">
          Ver destino destacado
        </Link>
        <Link to="/promociones">
          Ver promociones
        </Link>
      </nav>

    </main>
  );
}

export default Home;
