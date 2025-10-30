// app/api/auth/register/route.js
import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { name, phone } = await req.json();
    if (!name || !phone) return NextResponse.json({ error: "Missing name or phone" }, { status: 400 });

    // quick DB connectivity check
    await pool.query("SELECT 1");

    // find or create user
    const [rows] = await pool.query("SELECT id FROM users WHERE phone = ?", [phone]);
    let userId;
    if (rows.length === 0) {
      const [ins] = await pool.query("INSERT INTO users (name, phone) VALUES (?, ?)", [name, phone]);
      userId = ins.insertId;
    } else {
      userId = rows[0].id;
    }

    // create OTP record
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 min
    await pool.query("INSERT INTO otps (user_id, code, expires_at) VALUES (?, ?, ?)", [userId, code, expiresAt]);

    console.log("DEV OTP for", phone, code);
    return NextResponse.json({ success: true, userId, devOtp: code });
  } catch (err) {
    console.error("Register route error:", err);
    return NextResponse.json({ error: "Internal server error", details: err.message }, { status: 500 });
  }
}
