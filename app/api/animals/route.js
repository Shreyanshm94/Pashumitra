// app/api/animals/route.js
import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function GET(req) {
  try {
    const url = new URL(req.url);
    const user_id = url.searchParams.get("user_id");
    const phone = url.searchParams.get("phone");

    if (user_id) {
      const [rows] = await pool.query("SELECT * FROM animals WHERE user_id = ? ORDER BY created_at DESC", [user_id]);
      return NextResponse.json(rows);
    }

    if (phone) {
      const [users] = await pool.query("SELECT id FROM users WHERE phone = ? LIMIT 1", [phone]);
      if (users.length === 0) return NextResponse.json([], { status: 200 });
      const uid = users[0].id;
      const [rows] = await pool.query("SELECT * FROM animals WHERE user_id = ? ORDER BY created_at DESC", [uid]);
      return NextResponse.json(rows);
    }

    const [rows] = await pool.query(
      `SELECT a.*, u.name as owner_name, u.phone as owner_phone 
       FROM animals a 
       LEFT JOIN users u ON a.user_id = u.id 
       ORDER BY a.created_at DESC`
    );
    return NextResponse.json(rows);
  } catch (err) {
    console.error("error fetching animals:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
