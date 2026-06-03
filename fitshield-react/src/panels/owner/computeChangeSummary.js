const OWNER_EDITABLE = [
  'name',
  'ingredients',
  'price',
  'qty',
  'description',
  'tags',
]

function listKey(arr) {
  return (arr || []).join('|')
}

function dishChanged(original, current) {
  const fields = []
  for (const key of OWNER_EDITABLE) {
    if (key === 'ingredients' || key === 'tags') {
      if (listKey(original[key]) !== listKey(current[key])) fields.push(key)
    } else if (original[key] !== current[key]) {
      fields.push(key)
    }
  }
  return fields
}

export function computeChangeSummary(originalDishes, currentDishes) {
  const originalMap = new Map(originalDishes.map((d) => [d.dish_id, d]))
  const currentMap = new Map(currentDishes.map((d) => [d.dish_id, d]))
  const changes = []

  for (const dish of currentDishes) {
    const orig = originalMap.get(dish.dish_id)
    if (!orig) {
      changes.push({
        type: 'added',
        dish_id: dish.dish_id,
        name: dish.name || 'New dish',
        fields: ['all'],
      })
      continue
    }
    const fields = dishChanged(orig, dish)
    if (fields.length > 0 || dish.edited_by_owner) {
      changes.push({
        type: 'modified',
        dish_id: dish.dish_id,
        name: dish.name,
        fields,
      })
    }
  }

  for (const dish of originalDishes) {
    if (!currentMap.has(dish.dish_id)) {
      changes.push({
        type: 'removed',
        dish_id: dish.dish_id,
        name: dish.name,
        fields: [],
      })
    }
  }

  return changes
}
