import styled from 'styled-components'

// Componentes estilizados y modulares con styled-components,
// usados para la barra de redes sociales del footer.

export const SocialBar = styled.div`
  display: flex;
  gap: 0.8rem;
  align-items: center;
`

export const SocialLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 10px;
  color: rgba(255, 255, 255, 0.55);
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  font-size: 1.1rem;
  text-decoration: none;
  transition: color 0.2s ease, background 0.2s ease, transform 0.2s ease;

  &:hover {
    color: #fff;
    background: rgba(167, 139, 250, 0.25);
    transform: translateY(-3px);
  }
`
