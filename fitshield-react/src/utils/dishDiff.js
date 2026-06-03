const DIFF_FIELDS = [
  'name',
  'ingredients',
  'price',
  'qty',
  'description',
  'tags',
]

function normalize(value, field) {
  if (field === 'ingredients' || field === 'tags') {
    const arr = Array.isArray(value) ? value : []
    return arr.join('|')
  }
  if (field === 'price' || field === 'qty') return Number(value) || 0
  return String(value ?? '').trim()
}

export function fieldChanged(a, b, field) {
  return normalize(a?.[field], field) !== normalize(b?.[field], field)
}

export function getHighlightForColumn(column, field, original, fitshield, owner) {
  if (column === 'fitshield') {
    return fieldChanged(original, fitshield, field)
  }
  if (column === 'owner') {
    return fieldChanged(fitshield, owner, field)
  }
  return false
}

export function toDishSnapshot(dish) {
  return {
    name: dish.name,
    ingredients: [...(dish.ingredients || [])],
    price: dish.price,
    qty: dish.qty,
    description: dish.description,
    tags: [...(dish.tags || [])],
    nutrition: dish.nutrition ? { ...dish.nutrition } : undefined,
  }
}

export { DIFF_FIELDS }
