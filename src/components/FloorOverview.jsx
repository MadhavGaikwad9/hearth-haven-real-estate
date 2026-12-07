function ApartmentZone({ apartment, x, y, selected, onSelect }) {
  const reserved = apartment.status !== 'Available'
  const bedroomLabel = `${apartment.bedrooms} ${apartment.bedrooms === 1 ? 'bedroom' : 'bedrooms'}`
  return (
    <g
      role="button"
      tabIndex="0"
      aria-label={`${apartment.id}, ${apartment.type}, ${bedroomLabel}, ${apartment.status}`}
      aria-pressed={selected}
      className={`apartment-zone ${selected ? 'is-selected' : ''} ${reserved ? 'is-reserved' : ''}`}
      onClick={() => onSelect(apartment.id)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onSelect(apartment.id)
        }
      }}
    >
      <rect x={x} y={y} width="255" height="145" rx="2" />
      <text x={x + 18} y={y + 35} className="zone-unit">{apartment.id}</text>
      <text x={x + 18} y={y + 69} className="zone-type">{bedroomLabel} · {apartment.bathrooms} {apartment.bathrooms === 1 ? 'bath' : 'baths'}</text>
      <text x={x + 18} y={y + 112} className="zone-status">{apartment.status}</text>
      <text x={x + 225} y={y + 35} className="zone-arrow">↗</text>
    </g>
  )
}

export default function FloorOverview({ apartments, selectedApartmentId, onSelectApartment, towerName, floor }) {
  return (
    <div className="floor-overview-wrap">
      <div className="floor-overview-topline">
        <div><span className="eyebrow">Floor {String(floor).padStart(2, '0')} · {towerName}</span><h3>A little room to make your own.</h3></div>
        <span className="plan-north" aria-label="North">N <i>↑</i></span>
      </div>
      <div className="floor-overview">
        <svg viewBox="0 0 760 410" role="group" aria-label={`Interactive apartment layout for floor ${floor}`}>
          <rect className="floor-outline" x="16" y="16" width="728" height="378" rx="3" />
          <ApartmentZone apartment={apartments[0]} x={38} y={36} selected={selectedApartmentId === apartments[0].id} onSelect={onSelectApartment} />
          <ApartmentZone apartment={apartments[1]} x={467} y={36} selected={selectedApartmentId === apartments[1].id} onSelect={onSelectApartment} />
          <ApartmentZone apartment={apartments[2]} x={38} y={228} selected={selectedApartmentId === apartments[2].id} onSelect={onSelectApartment} />
          <ApartmentZone apartment={apartments[3]} x={467} y={228} selected={selectedApartmentId === apartments[3].id} onSelect={onSelectApartment} />
          <rect className="floor-corridor" x="318" y="36" width="124" height="337" />
          <text className="corridor-label" transform="translate(382 215) rotate(-90)" textAnchor="middle">RESIDENTS’ LOBBY</text>
          <path className="floor-entry" d="M 347 373 L 417 373 L 417 394 L 347 394 Z" />
          <text className="entry-label" x="382" y="389" textAnchor="middle">LIFT LOBBY</text>
        </svg>
      </div>
      <div className="floor-overview-legend"><span><i className="legend-available" />Available</span><span><i className="legend-reserved" />Reserved</span><span>Tap a residence to see its details</span></div>
    </div>
  )
}
