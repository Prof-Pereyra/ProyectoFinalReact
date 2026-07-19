import { FaStar, FaArrowRight } from 'react-icons/fa'
import * as S from './Item.styles'

const Item = ({ id, nombre, precio, imagen, categoria, rating, stock }) => {
  const precioFormateado = precio.toLocaleString('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 0,
  })

  const stockBajo = stock < 5

  return (
    <S.Card>
      <S.ImgWrapper>
        <S.Img src={imagen} alt={nombre} />
        <S.Category>{categoria}</S.Category>
      </S.ImgWrapper>

      <S.Body>
        <S.Name>{nombre}</S.Name>

        <S.Meta>
          <S.Rating title={`${rating} estrellas`}>
            <FaStar /> <small>{rating}</small>
          </S.Rating>
          <S.Stock $low={stockBajo}>
            {stockBajo ? `¡Solo ${stock}!` : `Stock: ${stock}`}
          </S.Stock>
        </S.Meta>

        <S.Footer>
          <S.Price>{precioFormateado}</S.Price>
          <S.DetailButton to={`/producto/${id}`}>
            Ver detalle <FaArrowRight />
          </S.DetailButton>
        </S.Footer>
      </S.Body>
    </S.Card>
  )
}

export default Item
