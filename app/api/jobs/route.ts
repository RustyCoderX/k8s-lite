import { NextResponse } from "next/server"
import { pool } from "@/lib/db"
import { v4 as uuid } from "uuid"
import { isOfficialImage } from "@/lib/imageValidation"
import type { JobsResponse, JobSubmitResponse } from "@/lib/types"

export async function POST(req: Request): Promise<NextResponse<JobSubmitResponse>> {
  try {
    const body = await req.json()

    if (!Array.isArray(body) || body.length === 0) {
      return NextResponse.json(
        { success: false, error: "Invalid request format" },
        { status: 400 }
      )
    }

    const job = body[0]
    
    if (!job.image || typeof job.image !== "string") {
      return NextResponse.json(
        { success: false, error: "Image name is required" },
        { status: 400 }
      )
    }

    const imageName = job.image.toLowerCase().trim()

    // Validate that only official images are allowed
    if (!isOfficialImage(imageName)) {
      return NextResponse.json(
        { success: false, error: "Only official Docker images are allowed. Please use images like nginx, ubuntu, postgres, etc." },
        { status: 403 }
      )
    }

    const jobId = uuid()
    const now = new Date().toISOString()
    
    // First try to add the columns if they don't exist (one-time setup)
    try {
      await pool.query(
        "ALTER TABLE jobs ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP"
      )
      await pool.query(
        "ALTER TABLE jobs ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP"
      )
    } catch (e) {
      // Columns might already exist, continue
    }
    
    await pool.query(
      "INSERT INTO jobs(id, image, status, created_at, updated_at) VALUES($1, $2, $3, $4, $5)",
      [jobId, imageName, "pending", now, now]
    )

    const newJob = await pool.query(
      "SELECT id, image, status, created_at as \"createdAt\", updated_at as \"updatedAt\" FROM jobs WHERE id = $1",
      [jobId]
    )

    return NextResponse.json({
      success: true,
      data: newJob.rows[0],
      message: "Job submitted successfully"
    })
  } catch (error) {
    console.error("Error submitting job:", error)
    return NextResponse.json(
      { success: false, error: "Failed to submit job" },
      { status: 500 }
    )
  }
}

export async function GET(): Promise<NextResponse<JobsResponse>> {
  try {
    // First try to add the columns if they don't exist (one-time setup)
    try {
      await pool.query(
        "ALTER TABLE jobs ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP"
      )
      await pool.query(
        "ALTER TABLE jobs ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP"
      )
    } catch (e) {
      // Columns might already exist, continue
    }

    const result = await pool.query(
      "SELECT id, image, status, created_at as \"createdAt\", updated_at as \"updatedAt\" FROM jobs ORDER BY created_at DESC"
    )
    
    return NextResponse.json({
      success: true,
      data: result.rows
    })
  } catch (error) {
    console.error("Error fetching jobs:", error)
    return NextResponse.json(
      { success: false, error: "Failed to fetch jobs" },
      { status: 500 }
    )
  }
}