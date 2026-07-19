import { Helmet } from 'react-helmet-async'

// Componente reutilizable para gestionar <title> y <meta> por página (SEO).
const Seo = ({ title, description }) => {
  const fullTitle = title ? `${title} | Malvilu` : 'Malvilu - Tu tienda online'
  const desc =
    description ||
    'Malvilu: los mejores productos de tecnología, accesorios y hogar al mejor precio, con envío a todo el país.'

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      {/* Open Graph para compartir en redes */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:type" content="website" />
    </Helmet>
  )
}

export default Seo
