import { Helmet } from "react-helmet-async";
import uyuni from '../assets/uyuni.jpg';
import { Link } from "react-router-dom";

function Destino() {
  return (
    <main id="contenido" tabIndex={-1}>
      {/* Metadatos propios de esta página, siguiendo el ejemplo del docente. */}
      <Helmet>
        <title>Salar de Uyuni: turismo y paquetes de viaje | TravelBol</title>
        <meta name="description" content="Descubre el Salar de Uyuni en Bolivia y su efecto espejo durante la temporada de lluvias. Conoce nuestro paquete con transporte, hospedaje y guía." />
        <meta name="author" content="TravelBol" />
        <meta property="og:title" content="Salar de Uyuni: turismo y paquetes de viaje | TravelBol" />
        <meta property="og:description" content="Descubre el Salar de Uyuni en Bolivia y su efecto espejo durante la temporada de lluvias. Conoce nuestro paquete con transporte, hospedaje y guía." />
        <meta property="og:image" content={new URL(uyuni, window.location.origin).href} />
        <meta property="og:image:alt" content="Una persona camina por el Salar de Uyuni con las nubes reflejadas en el agua" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="es_BO" />
        <meta property="og:site_name" content="TravelBol" />
        <meta property="og:url" content={new URL("/destino", window.location.origin).href} />
        <link rel="canonical" href={new URL("/destino", window.location.origin).href} />
      </Helmet>

      <h1>Salar de Uyuni</h1>

      <img
        src={uyuni}
        alt="Una persona camina por el Salar de Uyuni con las nubes reflejadas en el agua"
        width={360}
        height={140}
        className="page-image uyuni-image"
        fetchPriority="high"
      />

      <p>
        El Salar de Uyuni es el desierto de sal más grande
        del mundo y uno de los principales atractivos
        turísticos de Bolivia.
      </p>

      <p>
        Durante la temporada de lluvias se produce
        un espectacular efecto espejo que atrae
        visitantes de todo el mundo.
      </p>

      <p>
        Incluye transporte, hospedaje y guía turístico.
      </p>

      <Link to="/">
        ← Volver al Inicio
      </Link>

    </main>
  );
}

export default Destino;