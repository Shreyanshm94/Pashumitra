// app/api/health/[id]/route.js
import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function GET(req, { params }) {
  try {
    const { id } = params;
    const [rows] = await pool.query(
      "SELECT * FROM health_records WHERE animal_id = ? ORDER BY record_date DESC, created_at DESC",
      [id]
    );
    return NextResponse.json(rows);
  } catch (err) {
    console.error("GET /api/health/[id] error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
