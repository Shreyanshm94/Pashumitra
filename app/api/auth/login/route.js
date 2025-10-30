import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { phone } = await req.json();
    if (!phone) return NextResponse.json({ error: "Phone required" }, { status: 400 });

    // find user
    const [rows] = await pool.query("SELECT id, is_verified FROM users WHERE phone = ?", [phone]);
    if (rows.length === 0) {
      return NextResponse.json({ error: "User not found. Please register first." }, { status: 404 });
    }
    if (rows[0].is_verified !== 1) {
      return NextResponse.json({ error: "User not verified. Complete registration first." }, { status: 403 });
    }

    const userId = rows[0].id;

    // generate OTP
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    await pool.query("INSERT INTO otps (user_id, code, expires_at) VALUES (?, ?, ?)", [userId, code, expiresAt]);

    console.log("DEV Login OTP for", phone, code);

    return NextResponse.json({ success: true, devOtp: code });
  } catch (err) {
    console.error("Login route error:", err);
    return NextResponse.json({ error: "Internal server error", details: err.message }, { status: 500 });
  }
}
