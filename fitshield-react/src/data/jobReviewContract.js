/**
 * Shared job + dish contract for Panel 2 (admin review) and any panel that uses dishes.
 * Mock API responses mirror this shape.
 */

/** @typedef {'awaiting_admin_review' | 'awaiting_owner_review' | 'sent_to_owner'} JobStatus */

/**
 * @typedef {Object} RestaurantInfo
 * @property {string} name
 * @property {string} owner
 * @property {string} plan
 */

/**
 * @typedef {Object} Nutrition
 * @property {number} calories
 * @property {number} protein_g
 * @property {number} carbs_g
 * @property {number} fat_g
 */

/**
 * @typedef {Object} Dish
 * @property {string} dish_id
 * @property {string} name
 * @property {string[]} ingredients
 * @property {number} price
 * @property {number} qty
 * @property {string} description
 * @property {Nutrition} nutrition
 * @property {string[]} tags
 * @property {number} ocr_confidence
 * @property {boolean} edited_by_admin
 * @property {boolean} [edited_by_owner]
 */

/**
 * @typedef {Object} JobReview
 * @property {string} job_id
 * @property {RestaurantInfo} restaurant
 * @property {JobStatus} status
 * @property {string} submitted_at ISO-8601
 * @property {string} ocr_raw_text Raw OCR output for compare panel (left)
 * @property {string} [menu_image_url] Optional original menu image URL
 * @property {Dish[]} dishes
 */

/** @type {JobReview} */
export const MOCK_JOB_REVIEW = {
  job_id: 'fitshield_job_001',
  restaurant: {
    name: 'Spice Garden',
    owner: 'Raj Mehta',
    plan: 'Professional',
  },
  status: 'awaiting_owner_review',
  submitted_at: '2025-01-01T10:00:00Z',
  menu_image_url: null,
  ocr_raw_text: `SPICE GARDEN — MENU (OCR RAW)
================================
STARTERS
- Paneer Tikka .......... Rs 280
- Chicken Seekh Kebab ... Rs 320
- Veg Spring Rolls ...... Rs 180

MAIN COURSE
- Butter Chicken ........ Rs 420
- Dal Makhani ........... Rs 260
- Palak Paneer .......... Rs 290
- Lamb Rogan Josh ...... Rs 480

RICE & BREAD
- Jeera Rice ............ Rs 160
- Garlic Naan ........... Rs 70

DESSERTS
- Gulab Jamun ........... Rs 120
================================
* Prices inclusive of taxes. Subject to availability.`,
  dishes: [
    {
      dish_id: 'd1',
      name: 'Paneer Tikka',
      ingredients: ['paneer', 'yogurt', 'spices'],
      price: 280,
      qty: 1,
      description: 'Marinated paneer grilled in tandoor',
      nutrition: { calories: 320, protein_g: 18, carbs_g: 12, fat_g: 14 },
      tags: ['vegetarian', 'starter'],
      ocr_confidence: 0.91,
      edited_by_admin: false,
      edited_by_owner: false,
    },
    {
      dish_id: 'd2',
      name: 'Chicken Seekh Kebab',
      ingredients: ['chicken mince', 'onion', 'garam masala'],
      price: 320,
      qty: 1,
      description: 'Skewered minced chicken grilled over charcoal',
      nutrition: { calories: 410, protein_g: 32, carbs_g: 8, fat_g: 22 },
      tags: ['non-vegetarian', 'starter'],
      ocr_confidence: 0.88,
      edited_by_admin: false,
      edited_by_owner: false,
    },
    {
      dish_id: 'd3',
      name: 'Veg Spring Rolls',
      ingredients: ['cabbage', 'carrot', 'spring onion', 'wrapper'],
      price: 180,
      qty: 1,
      description: 'Crispy rolls with mixed vegetable filling',
      nutrition: { calories: 240, protein_g: 6, carbs_g: 28, fat_g: 11 },
      tags: ['vegetarian', 'starter'],
      ocr_confidence: 0.72,
      edited_by_admin: false,
    },
    {
      dish_id: 'd4',
      name: 'Butter Chicken',
      ingredients: ['chicken', 'tomato', 'butter', 'cream'],
      price: 420,
      qty: 1,
      description: 'Tandoori chicken in rich tomato-butter gravy',
      nutrition: { calories: 520, protein_g: 35, carbs_g: 18, fat_g: 32 },
      tags: ['non-vegetarian', 'main'],
      ocr_confidence: 0.94,
      edited_by_admin: false,
    },
    {
      dish_id: 'd5',
      name: 'Dal Makhani',
      ingredients: ['black lentils', 'kidney beans', 'cream', 'butter'],
      price: 260,
      qty: 1,
      description: 'Slow-cooked creamy black dal',
      nutrition: { calories: 380, protein_g: 16, carbs_g: 42, fat_g: 14 },
      tags: ['vegetarian', 'main'],
      ocr_confidence: 0.86,
      edited_by_admin: false,
    },
    {
      dish_id: 'd6',
      name: 'Palak Paneer',
      ingredients: ['spinach', 'paneer', 'cream', 'spices'],
      price: 290,
      qty: 1,
      description: 'Cottage cheese cubes in spiced spinach gravy',
      nutrition: { calories: 340, protein_g: 20, carbs_g: 14, fat_g: 22 },
      tags: ['vegetarian', 'main'],
      ocr_confidence: 0.79,
      edited_by_admin: false,
    },
    {
      dish_id: 'd7',
      name: 'Lamb Rogan Josh',
      ingredients: ['lamb', 'yogurt', 'kashmiri chilli', 'fennel'],
      price: 480,
      qty: 1,
      description: 'Aromatic Kashmiri lamb curry',
      nutrition: { calories: 580, protein_g: 38, carbs_g: 10, fat_g: 40 },
      tags: ['non-vegetarian', 'main'],
      ocr_confidence: 0.55,
      edited_by_admin: false,
    },
    {
      dish_id: 'd8',
      name: 'Jeera Rice',
      ingredients: ['basmati rice', 'cumin', 'ghee'],
      price: 160,
      qty: 1,
      description: 'Fragrant cumin-tempered basmati rice',
      nutrition: { calories: 280, protein_g: 5, carbs_g: 52, fat_g: 6 },
      tags: ['vegetarian', 'rice'],
      ocr_confidence: 0.9,
      edited_by_admin: false,
    },
    {
      dish_id: 'd9',
      name: 'Garlic Naan',
      ingredients: ['refined flour', 'garlic', 'butter', 'yeast'],
      price: 70,
      qty: 1,
      description: 'Leavened flatbread topped with garlic and butter',
      nutrition: { calories: 260, protein_g: 8, carbs_g: 44, fat_g: 6 },
      tags: ['vegetarian', 'bread'],
      ocr_confidence: 0.68,
      edited_by_admin: false,
    },
    {
      dish_id: 'd10',
      name: 'Gulab Jamun',
      ingredients: ['khoya', 'flour', 'sugar syrup', 'cardamom'],
      price: 120,
      qty: 1,
      description: 'Soft milk-solid dumplings in rose-cardamom syrup',
      nutrition: { calories: 380, protein_g: 6, carbs_g: 58, fat_g: 12 },
      tags: ['vegetarian', 'dessert'],
      ocr_confidence: 0.83,
      edited_by_admin: false,
    },
  ],
}

export const JOB_STATUS_LABELS = {
  awaiting_admin_review: 'Awaiting admin review',
  awaiting_owner_review: 'Awaiting owner review',
  sent_to_owner: 'Sent to owner',
}

export function getConfidenceLevel(score) {
  if (score >= 0.85) return 'high'
  if (score >= 0.6) return 'medium'
  return 'low'
}

export function formatConfidence(score) {
  return `${Math.round(score * 100)}%`
}

export function createEmptyDish(dishId) {
  return {
    dish_id: dishId,
    name: '',
    ingredients: [],
    price: 0,
    qty: 1,
    description: '',
    nutrition: { calories: 0, protein_g: 0, carbs_g: 0, fat_g: 0 },
    tags: [],
    ocr_confidence: 1,
    edited_by_admin: true,
  }
}
