import Docker from "dockerode"
import { pool } from "./db"

const docker = new Docker()

export async function runContainers() {

  const jobs = await pool.query(
    "SELECT * FROM jobs WHERE status='running'"
  )

  for (const job of jobs.rows) {

    const container = await docker.createContainer({
      Image: job.image,
      name: job.id
    })

    await container.start()

    await pool.query(
      "UPDATE jobs SET status='completed' WHERE id=$1",
      [job.id]
    )

  }

}