import { createEmptyDish } from '../data/jobReviewContract'
import { snapshotOwnerVersion } from './mockFinalReview'
import { cloneJob, ensureOwnerFields, getOrSeedJob } from './jobStore'

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

const OWNER_JOB_ID = 'fitshield_job_001'

function getOwnerJob() {
  const job = getOrSeedJob(OWNER_JOB_ID)
  job.status = 'sent_to_owner'
  return ensureOwnerFields(job)
}

export async function fetchOwnerMenu() {
  await delay(800)
  return cloneJob(getOwnerJob())
}

export async function patchOwnerDish(dishId, updates) {
  await delay(600)
  const job = getOwnerJob()
  const index = job.dishes.findIndex((d) => d.dish_id === dishId)
  if (index === -1) throw new Error('Dish not found')

  job.dishes[index] = {
    ...job.dishes[index],
    ...updates,
    edited_by_owner: true,
  }
  return cloneJob(job.dishes[index])
}

export async function addOwnerDish(partial = {}) {
  await delay(450)
  const job = getOwnerJob()
  const dishId = `owner_${Date.now()}`
  const dish = {
    ...createEmptyDish(dishId),
    name: 'New dish',
    ingredients: [],
    tags: [],
    edited_by_admin: false,
    edited_by_owner: true,
    ocr_confidence: 1,
    ...partial,
  }
  job.dishes.push(dish)
  return cloneJob(dish)
}

export async function removeOwnerDish(dishId) {
  await delay(450)
  const job = getOwnerJob()
  const before = job.dishes.length
  job.dishes = job.dishes.filter((d) => d.dish_id !== dishId)
  if (job.dishes.length === before) throw new Error('Dish not found')
  return { success: true }
}

export async function submitOwnerMenu() {
  await delay(1500)
  const job = getOwnerJob()
  snapshotOwnerVersion(job)
  job.status = 'submitted_final'
  return cloneJob(job)
}
