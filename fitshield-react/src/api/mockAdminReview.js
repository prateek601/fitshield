import { createEmptyDish } from '../data/jobReviewContract'
import { snapshotFitshieldVersion } from './mockFinalReview'
import { cloneJob, getOrSeedJob } from './jobStore'

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export async function fetchJobReview(jobId) {
  await delay(900)
  if (!jobId) throw new Error('Job ID required')
  return cloneJob(getOrSeedJob(jobId))
}

export async function patchDish(jobId, dishId, updates) {
  await delay(700)
  const job = getOrSeedJob(jobId)
  const index = job.dishes.findIndex((d) => d.dish_id === dishId)
  if (index === -1) throw new Error('Dish not found')

  job.dishes[index] = {
    ...job.dishes[index],
    ...updates,
    edited_by_admin: true,
  }
  return cloneJob(job.dishes[index])
}

export async function addDish(jobId, partial = {}) {
  await delay(500)
  const job = getOrSeedJob(jobId)
  const dishId = `d${Date.now()}`
  const dish = {
    ...createEmptyDish(dishId),
    name: 'New dish',
    ingredients: [],
    tags: [],
    ...partial,
    edited_by_admin: true,
  }
  job.dishes.push(dish)
  return cloneJob(dish)
}

export async function deleteDish(jobId, dishId) {
  await delay(500)
  const job = getOrSeedJob(jobId)
  const before = job.dishes.length
  job.dishes = job.dishes.filter((d) => d.dish_id !== dishId)
  if (job.dishes.length === before) throw new Error('Dish not found')
  return { success: true }
}

export async function sendToOwner(jobId) {
  await delay(1200)
  const job = getOrSeedJob(jobId)
  snapshotFitshieldVersion(job)
  job.status = 'sent_to_owner'
  return cloneJob(job)
}
