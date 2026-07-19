import styled from 'styled-components'
import { Link } from 'react-router-dom'

// Tarjeta de producto construida con styled-components:
// componentes estilizados, modulares y con los estilos junto al componente.

export const Card = styled.article`
  width: 100%;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-6px);
    border-color: rgba(167, 139, 250, 0.3);
    box-shadow: 0 16px 40px rgba(0, 0, 0, 0.4);
  }
`

export const ImgWrapper = styled.div`
  position: relative;
  overflow: hidden;
  height: 200px;
`

export const Img = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;

  ${Card}:hover & {
    transform: scale(1.05);
  }
`

export const Category = styled.span`
  position: absolute;
  top: 12px;
  left: 12px;
  background: rgba(10, 10, 20, 0.75);
  backdrop-filter: blur(8px);
  color: #a78bfa;
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  padding: 4px 10px;
  border-radius: 20px;
  border: 1px solid rgba(167, 139, 250, 0.3);
`

export const Body = styled.div`
  padding: 1.2rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  flex: 1;
`

export const Name = styled.h3`
  font-size: 1rem;
  font-weight: 600;
  color: #f0f0f5;
  line-height: 1.3;
`

export const Meta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`

export const Rating = styled.span`
  display: inline-flex;
  align-items: center;
  color: #f59e0b;
  font-size: 0.8rem;

  small {
    color: rgba(255, 255, 255, 0.4);
    margin-left: 4px;
  }
`

// $low es una prop transitoria: styled-components no la pasa al DOM
export const Stock = styled.span`
  font-size: 0.75rem;
  color: ${({ $low }) => ($low ? '#f87171' : 'rgba(255, 255, 255, 0.35)')};
  font-weight: ${({ $low }) => ($low ? 600 : 400)};
`

export const Footer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
  padding-top: 0.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
`

export const Price = styled.span`
  font-size: 1.15rem;
  font-weight: 700;
  background: linear-gradient(135deg, #a78bfa, #60a5fa);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`

export const DetailButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  background: linear-gradient(135deg, #a78bfa, #60a5fa);
  color: #fff;
  text-decoration: none;
  font-size: 0.82rem;
  font-weight: 600;
  padding: 0.45rem 1rem;
  border-radius: 8px;
  transition: opacity 0.2s ease, transform 0.2s ease;

  &:hover {
    opacity: 0.85;
    transform: translateY(-1px);
    color: #fff;
  }
`
