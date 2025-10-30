// app/api/health/route.js
import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function GET(req) {
  try {
    const url = new URL(req.url);
    const animal_id = url.searchParams.get("animal_id");
    const limit = Number(url.searchParams.get("limit") || 100);

    if (animal_id) {
      const [rows] = await pool.query(
        "SELECT * FROM health_records WHERE animal_id = ? ORDER BY record_date DESC, created_at DESC LIMIT ?",
        [animal_id, limit]
      );
      return NextResponse.json(rows);
    }

    // otherwise return recent records across animals
    const [rows] = await pool.query(
      `SELECT hr.*, a.tag_id, a.species, a.breed, u.name as owner_name, u.phone as owner_phone
       FROM health_records hr
       LEFT JOIN animals a ON hr.animal_id = a.id
       LEFT JOIN users u ON a.user_id = u.id
       ORDER BY hr.record_date DESC, hr.created_at DESC
       LIMIT ?`,
      [limit]
    );
    return NextResponse.json(rows);
  } catch (err) {
    console.error("GET /api/health error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    const { animal_id, record_date, temperature, weight, notes, record_type, source } = body || {};

    if (!animal_id || !record_date) {
      return NextResponse.json({ error: "Missing animal_id or record_date" }, { status: 400 });
    }

    // validation example
    const tempVal = temperature == null ? null : Number(temperature);
    const weightVal = weight == null ? null : Number(weight);

    const [res] = await pool.query(
      `INSERT INTO health_records
        (animal_id, record_date, temperature, weight, notes, record_type, source)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [animal_id, record_date, tempVal, weightVal, notes || null, record_type || "checkup", source || "app"]
    );

    const [created] = await pool.query("SELECT * FROM health_records WHERE id = ?", [res.insertId]);
    return NextResponse.json({ success: true, record: created[0] });
  } catch (err) {
    console.error("POST /api/health error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
