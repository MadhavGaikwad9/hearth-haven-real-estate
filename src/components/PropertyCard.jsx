import { Heart, MoveUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatPrice } from '../data/properties'

export default function PropertyCard({ property, favorites, onToggleFavorite, index = 0 }) {
  const saved = favorites.includes(property.id)

  return (
    <article className="property-card" style={{ '--card-index': index }}>
      <div className="property-image-wrap">
        <Link to={`/property/${property.id}`} className="property-image-link" aria-label={`View ${property.name}`}>
          <img src={property.image} alt={`${property.name}, ${property.location}`} loading="lazy" />
        </Link>
        <span className="property-tag">{property.tag}</span>
        <button
          type="button"
          className={`favorite-button ${saved ? 'is-saved' : ''}`}
          onClick={() => onToggleFavorite(property.id)}
          aria-label={saved ? `Remove ${property.name} from saved homes` : `Save ${property.name}`}
          aria-pressed={saved}
        >
          <Heart size={17} fill={saved ? 'currentColor' : 'none'} />
        </button>
        <Link className="card-open" to={`/property/${property.id}`} aria-label={`Explore ${property.name}`}>
          <MoveUpRight size={16} />
        </Link>
      </div>
      <div className="property-card-content">
        <div className="card-heading">
          <div><h3><Link to={`/property/${property.id}`}>{property.name}</Link></h3><p>{property.location}</p></div>
          <span className="card-price">{formatPrice(property.price)}</span>
        </div>
        <div className="card-meta"><span>{property.beds} beds</span><i /><span>{property.baths} baths</span><i /><span>{property.area.toLocaleString()} sq ft</span></div>
      </div>
    </article>
  )
}
