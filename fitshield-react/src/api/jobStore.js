import { MOCK_JOB_REVIEW } from '../data/jobReviewContract'

const jobs = new Map()

export function cloneJob(job) {
  return JSON.parse(JSON.stringify(job))
}

export function getOrSeedJob(jobId) {
  const id = jobId || MOCK_JOB_REVIEW.job_id
  if (!jobs.has(id)) {
    const seed =
      id === MOCK_JOB_REVIEW.job_id
        ? cloneJob(MOCK_JOB_REVIEW)
        : { ...cloneJob(MOCK_JOB_REVIEW), job_id: id }
    jobs.set(id, seed)
  }
  return jobs.get(id)
}

export function ensureOwnerFields(job) {
  job.dishes = job.dishes.map((d) => ({
    ...d,
    edited_by_owner: d.edited_by_owner ?? false,
  }))
  if (!job.owner_status) {
    job.owner_status =
      job.status === 'submitted_final' ? 'submitted_final' : 'pending_owner_review'
  }
  return job
}
