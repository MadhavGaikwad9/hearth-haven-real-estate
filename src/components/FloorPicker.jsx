import { TOWERS, FLOOR_COUNT } from '../../shared/apartments'

export default function FloorPicker({ selectedTower, selectedFloor, hoveredFloor, onTowerChange, onFloorSelect, onFloorHover }) {
  return (
    <aside className="floor-picker" aria-label="Choose a tower and floor">
      <div className="floor-picker-heading">
        <span className="eyebrow eyebrow-light">Make it yours</span>
        <h2>Choose your<br /><em>point of view.</em></h2>
      </div>
      <div className="tower-switch" role="group" aria-label="Select tower">
        {TOWERS.map((tower) => (
          <button
            type="button"
            key={tower.id}
            className={selectedTower === tower.id ? 'is-selected' : ''}
            aria-pressed={selectedTower === tower.id}
            onClick={() => onTowerChange(tower.id)}
          >
            <span>{tower.short}</span>{tower.name}
          </button>
        ))}
      </div>
      <div className="floor-picker-label"><span>AVAILABLE LEVELS</span><span>{String(FLOOR_COUNT).padStart(2, '0')} FLOORS</span></div>
      <div className="floor-number-list" role="group" aria-label="Select floor">
        {Array.from({ length: FLOOR_COUNT }, (_, index) => FLOOR_COUNT - index).map((floor) => (
          <button
            type="button"
            key={floor}
            className={`${selectedFloor === floor ? 'is-selected' : ''} ${hoveredFloor === floor ? 'is-hovered' : ''}`}
            aria-pressed={selectedFloor === floor}
            aria-label={`Floor ${floor}`}
            onClick={() => onFloorSelect(floor)}
            onMouseEnter={() => onFloorHover(floor)}
            onMouseLeave={() => onFloorHover(null)}
            onFocus={() => onFloorHover(floor)}
            onBlur={() => onFloorHover(null)}
          >
            <span>{String(floor).padStart(2, '0')}</span>
            <i aria-hidden="true" />
          </button>
        ))}
      </div>
      <p className="floor-picker-tip">Select a floor or tap it directly in the 3D view.</p>
    </aside>
  )
}
