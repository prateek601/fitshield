import { MOCK_JOB_REVIEW } from '../data/jobReviewContract'
import { toDishSnapshot } from '../utils/dishDiff'
import { cloneJob, getOrSeedJob } from './jobStore'

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

function ensureSnapshots(job) {
  if (!job.snapshots) {
    job.snapshots = {}
  }
  if (!job.snapshots.original) {
    const baseline =
      job.job_id === MOCK_JOB_REVIEW.job_id
        ? MOCK_JOB_REVIEW.dishes
        : job.dishes
    job.snapshots.original = baseline.map((d) => ({
      dish_id: d.dish_id,
      ...toDishSnapshot(d),
    }))
  }
  if (!job.snapshots.fitshield) {
    job.snapshots.fitshield = job.snapshots.original.map((d) => {
      const copy = { dish_id: d.dish_id, ...cloneJob(d) }
      if (d.dish_id === 'd5') copy.description = 'Slow-cooked creamy black dal (admin refined)'
      if (d.dish_id === 'd7') copy.ocr_confidence = undefined
      return copy
    })
  }
  if (!job.snapshots.owner) {
    job.snapshots.owner = job.snapshots.fitshield.map((d) => {
      const copy = { dish_id: d.dish_id, ...cloneJob(d) }
      if (d.dish_id === 'd1') copy.price = 295
      if (d.dish_id === 'd4') copy.qty = 2
      return copy
    })
  }
  if (!job.final_status) {
    job.final_status = 'pending_final_review'
  }
  return job
}

function findSnapshot(snapshots, dishId) {
  return snapshots.find((d) => d.dish_id === dishId)
}

function buildDishDiffs(job) {
  const { snapshots } = job
  const dishIds = new Set([
    ...snapshots.original.map((d) => d.dish_id),
    ...snapshots.fitshield.map((d) => d.dish_id),
    ...snapshots.owner.map((d) => d.dish_id),
  ])

  return [...dishIds].map((dishId) => {
    const original = findSnapshot(snapshots.original, dishId) ?? {}
    const fitshield = findSnapshot(snapshots.fitshield, dishId) ?? original
    const owner = findSnapshot(snapshots.owner, dishId) ?? fitshield
    const current = job.dishes.find((d) => d.dish_id === dishId)
    return {
      dish_id: dishId,
      original,
      fitshield,
      owner,
      nutrition: current?.nutrition ?? owner.nutrition,
    }
  })
}

export function snapshotFitshieldVersion(job) {
  ensureSnapshots(job)
  job.snapshots.fitshield = job.dishes.map((d) => ({
    dish_id: d.dish_id,
    ...toDishSnapshot(d),
  }))
}

export function snapshotOwnerVersion(job) {
  ensureSnapshots(job)
  job.snapshots.owner = job.dishes.map((d) => ({
    dish_id: d.dish_id,
    ...toDishSnapshot(d),
  }))
  job.final_status = 'pending_final_review'
  job.owner_status = 'submitted_final'
}

export async function fetchFinalReview(jobId) {
  await delay(1000)
  const job = ensureSnapshots(getOrSeedJob(jobId))
  return cloneJob({
    job_id: job.job_id,
    restaurant: job.restaurant,
    submitted_at: job.submitted_at,
    final_status: job.final_status,
    rejection_reason: job.rejection_reason ?? null,
    approved_at: job.approved_at ?? null,
    live_at: job.live_at ?? null,
    owner_notified: job.owner_notified ?? false,
    ocr_raw_text: job.ocr_raw_text,
    dishes: buildDishDiffs(job),
  })
}

export async function approveFinalMenu(jobId) {
  await delay(800)
  const job = getOrSeedJob(jobId)
  job.final_status = 'approved'
  job.approved_at = new Date().toISOString()
  return cloneJob(job)
}

export async function rejectFinalMenu(jobId, reason) {
  await delay(900)
  if (!reason?.trim()) throw new Error('Reason required')
  const job = getOrSeedJob(jobId)
  job.final_status = 'rejected'
  job.rejection_reason = reason.trim()
  job.owner_status = 'pending_owner_review'
  job.owner_notified = true
  return cloneJob(job)
}

export async function pushToProduction(jobId) {
  await delay(1800)
  const job = getOrSeedJob(jobId)
  if (job.final_status !== 'approved') {
    throw new Error('Menu must be approved first')
  }
  job.final_status = 'live'
  job.status = 'live'
  job.live_at = new Date().toISOString()
  job.owner_notified = true
  return cloneJob(job)
}
