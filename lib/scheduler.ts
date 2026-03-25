import { pool } from "./db"

const nodes = ["node1", "node2"]

export async function scheduleJobs() {

  const jobs = await pool.query(
    "SELECT * FROM jobs WHERE status='pending'"
  )

  for (let i = 0; i < jobs.rows.length; i++) {

    const job = jobs.rows[i]

    const node = nodes[i % nodes.length]

    await pool.query(
      "UPDATE jobs SET node=$1,status='running' WHERE id=$2",
      [node, job.id]
    )

    console.log("Scheduled:", job.image)
  }
}