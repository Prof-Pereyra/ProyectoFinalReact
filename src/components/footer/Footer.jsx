import { Link } from 'react-router-dom'
import { FaInstagram, FaXTwitter, FaFacebookF, FaLinkedinIn } from 'react-icons/fa6'
import { SocialBar, SocialLink } from './Footer.styles'
import './Footer.css'

const teamMembers = [
  {
    id: 1,
    name: 'Ana García',
    role: 'CEO & Fundadora',
    emoji: '👩‍💼',
    bio: 'Más de 10 años liderando equipos de tecnología y comercio electrónico.',
    linkedin: '#',
    twitter: '#',
  },
  {
    id: 2,
    name: 'Carlos Méndez',
    role: 'Director de Producto',
    emoji: '👨‍💻',
    bio: 'Apasionado por el diseño UX y la creación de experiencias digitales únicas.',
    linkedin: '#',
    twitter: '#',
  },
  {
    id: 3,
    name: 'Lucía Torres',
    role: 'Jefa de Marketing',
    emoji: '👩‍🎨',
    bio: 'Especialista en estrategias de crecimiento y construcción de marca.',
    linkedin: '#',
    twitter: '#',
  },
]

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer__container">

        {/* Sección empresa */}
        <div className="footer__company">
          <div className="footer__brand">
            <span className="footer__logo">⚡ Malvilu</span>
            <p className="footer__tagline">
              Conectamos personas con los mejores productos del mercado.
              Calidad, confianza y una experiencia de compra sin igual.
            </p>
            <div className="footer__contact">
              <span>📍 Buenos Aires, Argentina</span>
              <span>📧 hola@malvilu.com</span>
              <span>📞 +54 11 1234-5678</span>
            </div>
          </div>

          <div className="footer__links-grid">
            <div className="footer__col">
              <h4 className="footer__col-title">Tienda</h4>
              <ul className="footer__col-list">
                <li><Link to="/">Inicio</Link></li>
                <li><Link to="/productos">Productos</Link></li>
                <li><Link to="/carrito">Carrito</Link></li>
              </ul>
            </div>
            <div className="footer__col">
              <h4 className="footer__col-title">Soporte</h4>
              <ul className="footer__col-list">
                <li><a href="#">Contacto</a></li>
                <li><a href="#">FAQ</a></li>
                <li><a href="#">Envíos</a></li>
                <li><a href="#">Devoluciones</a></li>
              </ul>
            </div>
            <div className="footer__col">
              <h4 className="footer__col-title">Legal</h4>
              <ul className="footer__col-list">
                <li><a href="#">Términos</a></li>
                <li><a href="#">Privacidad</a></li>
                <li><a href="#">Cookies</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Sección equipo */}
        <div className="footer__team-section">
          <h3 className="footer__team-title">Nuestro Equipo</h3>
          <div className="footer__team-grid">
            {teamMembers.map((member) => (
              <div key={member.id} className="footer__team-card">
                <div className="footer__team-avatar">{member.emoji}</div>
                <div className="footer__team-info">
                  <h4 className="footer__team-name">{member.name}</h4>
                  <span className="footer__team-role">{member.role}</span>
                  <p className="footer__team-bio">{member.bio}</p>
                  <div className="footer__team-socials">
                    <a href={member.linkedin} aria-label="LinkedIn"><FaLinkedinIn /></a>
                    <a href={member.twitter} aria-label="Twitter"><FaXTwitter /></a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer__bottom">
          <p>© {year} Malvilu. Todos los derechos reservados.</p>
          <SocialBar>
            <SocialLink href="#" aria-label="Instagram" title="Instagram"><FaInstagram /></SocialLink>
            <SocialLink href="#" aria-label="Twitter" title="Twitter"><FaXTwitter /></SocialLink>
            <SocialLink href="#" aria-label="Facebook" title="Facebook"><FaFacebookF /></SocialLink>
            <SocialLink href="#" aria-label="LinkedIn" title="LinkedIn"><FaLinkedinIn /></SocialLink>
          </SocialBar>
        </div>

      </div>
    </footer>
  )
}

export default Footer
