import { Heart, Plus, Star } from 'lucide-react'
import { discountPercent, formatPrice, type Product } from '../data/products'
import { GarmentArt } from './GarmentArt'

type Props = {
  product: Product
  dark?: boolean
  favorite: boolean
  onToggleFavorite: (id: string) => void
  onQuickView: (product: Product) => void
  onAdd: (product: Product) => void
}

export function ProductCard({ product, dark = false, favorite, onToggleFavorite, onQuickView, onAdd }: Props) {
  const discount = discountPercent(product)
  return (
    <article className={`product-card${dark ? ' product-card--dark' : ''}`}>
      <div className="product-card__media" style={{ backgroundColor: product.tile }}>
        {discount > 0 && <span className="product-card__discount">-{discount}%</span>}
        <button
          type="button"
          className={`icon-round product-card__fav${favorite ? ' is-active' : ''}`}
          aria-label={favorite ? `Quitar ${product.name} de favoritos` : `Guardar ${product.name} en favoritos`}
          aria-pressed={favorite}
          onClick={() => onToggleFavorite(product.id)}
        >
          <Heart size={18} strokeWidth={2} fill={favorite ? 'currentColor' : 'none'} />
        </button>
        <button
          type="button"
          className={`product-card__art${product.imageUrl ? ' has-image' : ''}`}
          onClick={() => onQuickView(product)}
          aria-label={`Ver ${product.name}`}
        >
          {product.imageUrl ? (
            <img src={product.imageUrl} alt="" loading="lazy" />
          ) : (
            <GarmentArt art={product.art} label={product.name} />
          )}
        </button>
        <button type="button" className="product-card__add" onClick={() => onAdd(product)}>
          <Plus size={16} strokeWidth={2.5} />
          <span>Añadir</span>
        </button>
      </div>

      <div className="product-card__info">
        <div className="product-card__meta">
          <span>{product.category}</span>
          <span className="product-card__rating" aria-label={`Calificación ${product.rating} de 5`}>
            <Star size={13} fill="currentColor" strokeWidth={0} />
            {product.rating.toFixed(1)}
            <span className="product-card__reviews">({product.reviews})</span>
          </span>
        </div>
        <h3 className="product-card__name">
          <button type="button" onClick={() => onQuickView(product)}>{product.name}</button>
        </h3>
        <div className="product-card__price">
          <strong>{formatPrice(product.price)}</strong>
          {product.oldPrice && <s>{formatPrice(product.oldPrice)}</s>}
        </div>
        {dark && product.stockLeft !== undefined && (
          <p className="product-card__stock">Solo quedan {product.stockLeft} unidades</p>
        )}
      </div>
    </article>
  )
}
