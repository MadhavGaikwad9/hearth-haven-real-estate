export const TOWERS = [
  { id: 'hearth', short: 'H', name: 'Hearth Tower', x: -2.45 },
  { id: 'haven', short: 'V', name: 'Haven Tower', x: 2.45 },
]

export const FLOOR_COUNT = 8

const UNIT_PLANS = [
  { unit: '01', type: 'Corner Residence', plan: 'two-bedroom', bedrooms: 2, bathrooms: 2, balconies: 1, area: 1240 },
  { unit: '02', type: 'Garden Residence', plan: 'one-bedroom', bedrooms: 1, bathrooms: 1, balconies: 1, area: 865 },
  { unit: '03', type: 'Sky Residence', plan: 'three-bedroom', bedrooms: 3, bathrooms: 2, balconies: 2, area: 1580 },
  { unit: '04', type: 'Terrace Residence', plan: 'two-bedroom', bedrooms: 2, bathrooms: 2, balconies: 2, area: 1325 },
]

export function getApartmentsForFloor(towerId, floor) {
  const tower = TOWERS.find((item) => item.id === towerId)
  if (!tower || !Number.isInteger(floor) || floor < 1 || floor > FLOOR_COUNT) return []

  return UNIT_PLANS.map((plan, index) => {
    const availabilityCode = (floor + index + (towerId === 'haven' ? 1 : 0)) % 6
    return {
      ...plan,
      id: `${tower.short}-${String(floor).padStart(2, '0')}-${plan.unit}`,
      towerId,
      towerName: tower.name,
      floor,
      status: availabilityCode === 0 ? 'Reserved' : 'Available',
    }
  })
}

export function getApartmentById(apartmentId) {
  const match = /^([HV])-(\d{2})-(0[1-4])$/.exec(apartmentId || '')
  if (!match) return null
  const tower = TOWERS.find((item) => item.short === match[1])
  if (!tower) return null
  return getApartmentsForFloor(tower.id, Number(match[2])).find((item) => item.id === apartmentId) || null
}
