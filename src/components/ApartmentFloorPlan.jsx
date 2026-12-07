import { Link } from 'react-router-dom'
import { ArrowUpRight, Compass } from 'lucide-react'

const plans = {
  'one-bedroom': [
    { number: '01', name: 'Living room', size: '5.2 × 4.0 m', x: 25, y: 25, w: 315, h: 205, tone: 'living' },
    { number: '02', name: 'Kitchen', size: '3.2 × 2.8 m', x: 340, y: 25, w: 205, h: 170, tone: 'kitchen' },
    { number: '03', name: 'Bedroom', size: '4.1 × 3.8 m', x: 545, y: 25, w: 320, h: 235, tone: 'bedroom' },
    { number: '04', name: 'Dining', size: '3.2 × 2.5 m', x: 340, y: 195, w: 205, h: 155, tone: 'dining' },
    { number: '05', name: 'Bathroom', size: '2.7 × 2.3 m', x: 545, y: 260, w: 190, h: 150, tone: 'bath' },
    { number: '06', name: 'Wardrobe', size: '2.0 × 1.8 m', x: 735, y: 260, w: 130, h: 150, tone: 'utility' },
    { number: '07', name: 'Entry', size: '2.8 × 1.7 m', x: 340, y: 350, w: 205, h: 100, tone: 'hall' },
    { number: '08', name: 'Balcony', size: '5.2 × 1.6 m', x: 25, y: 230, w: 315, h: 105, tone: 'balcony' },
  ],
  'two-bedroom': [
    { number: '01', name: 'Living room', size: '5.4 × 4.2 m', x: 25, y: 25, w: 325, h: 220, tone: 'living' },
    { number: '02', name: 'Kitchen', size: '3.0 × 2.9 m', x: 350, y: 25, w: 195, h: 185, tone: 'kitchen' },
    { number: '03', name: 'Bedroom 1', size: '4.2 × 3.8 m', x: 545, y: 25, w: 320, h: 220, tone: 'bedroom' },
    { number: '04', name: 'Bedroom 2', size: '3.8 × 3.4 m', x: 545, y: 245, w: 320, h: 205, tone: 'bedroom' },
    { number: '05', name: 'Bathroom 1', size: '2.5 × 2.2 m', x: 350, y: 210, w: 195, h: 140, tone: 'bath' },
    { number: '06', name: 'Dining', size: '3.0 × 2.2 m', x: 350, y: 350, w: 195, h: 100, tone: 'dining' },
    { number: '07', name: 'Bathroom 2', size: '2.2 × 2.0 m', x: 25, y: 350, w: 150, h: 100, tone: 'bath' },
    { number: '08', name: 'Balcony', size: '5.4 × 1.6 m', x: 25, y: 245, w: 325, h: 105, tone: 'balcony' },
    { number: '09', name: 'Hallway', size: '3.0 × 1.4 m', x: 175, y: 350, w: 175, h: 100, tone: 'hall' },
  ],
  'three-bedroom': [
    { number: '01', name: 'Living room', size: '5.6 × 4.5 m', x: 25, y: 25, w: 320, h: 220, tone: 'living' },
    { number: '02', name: 'Kitchen', size: '3.3 × 2.8 m', x: 345, y: 25, w: 205, h: 175, tone: 'kitchen' },
    { number: '03', name: 'Bedroom 1', size: '4.0 × 3.8 m', x: 550, y: 25, w: 315, h: 200, tone: 'bedroom' },
    { number: '04', name: 'Bedroom 2', size: '3.6 × 3.5 m', x: 550, y: 225, w: 190, h: 225, tone: 'bedroom' },
    { number: '05', name: 'Bedroom 3', size: '3.4 × 3.4 m', x: 740, y: 225, w: 125, h: 225, tone: 'bedroom' },
    { number: '06', name: 'Bathroom 1', size: '2.5 × 2.1 m', x: 345, y: 200, w: 205, h: 125, tone: 'bath' },
    { number: '07', name: 'Dining', size: '3.3 × 2.0 m', x: 345, y: 325, w: 205, h: 125, tone: 'dining' },
    { number: '08', name: 'Balcony', size: '5.3 × 1.7 m', x: 25, y: 245, w: 320, h: 105, tone: 'balcony' },
    { number: '09', name: 'Bathroom 2', size: '2.3 × 1.8 m', x: 25, y: 350, w: 145, h: 100, tone: 'bath' },
    { number: '10', name: 'Hallway', size: '3.0 × 1.4 m', x: 170, y: 350, w: 175, h: 100, tone: 'hall' },
  ],
}

export default function ApartmentFloorPlan({ apartment }) {
  const rooms = plans[apartment.plan] || plans['two-bedroom']
  return (
    <section className="apartment-plan-section" id="apartment-plan">
      <div className="plan-section-heading">
        <div><span className="eyebrow">A closer look · {apartment.id}</span><h2>Room to <em>feel at home.</em></h2><p>{apartment.type} · {apartment.area.toLocaleString()} sq ft · {apartment.balconies} {apartment.balconies === 1 ? 'balcony' : 'balconies'}</p></div>
        {apartment.status === 'Available'
          ? <Link className="button button-dark" to={`/book-viewing?apartment=${encodeURIComponent(apartment.id)}`}>Book a viewing <ArrowUpRight size={15} /></Link>
          : <span className="button button-disabled" aria-disabled="true">Currently reserved</span>}
      </div>
      <div className="detailed-plan">
        <div className="plan-north-label"><Compass size={15} /> NORTH</div>
        <svg viewBox="0 0 890 475" role="img" aria-label={`Detailed ${apartment.bedrooms}-bedroom floor plan for ${apartment.id}`}>
          <rect className="plan-outer-wall" x="16" y="16" width="858" height="443" />
          {rooms.map((room) => (
            <g key={room.number} className={`plan-room tone-${room.tone}`}>
              <rect x={room.x} y={room.y} width={room.w} height={room.h} />
              <text className="room-number" x={room.x + 14} y={room.y + 23}>{room.number}</text>
              <text className="room-name" x={room.x + 14} y={room.y + room.h / 2 - 3}>{room.name}</text>
              <text className="room-size" x={room.x + 14} y={room.y + room.h / 2 + 17}>{room.size}</text>
            </g>
          ))}
          <path className="plan-door" d="M 431 450 A 55 55 0 0 1 486 395" />
          <text className="plan-scale" x="730" y="470">SCALE 1 : 100</text>
        </svg>
      </div>
      <div className="plan-room-legend">{rooms.map((room) => <span key={room.number}><b>{room.number}</b>{room.name}<i>{room.size}</i></span>)}</div>
      <p className="plan-disclaimer">Illustrative residence plan for selection purposes. Final dimensions and finishes are confirmed in the sales documentation.</p>
    </section>
  )
}
