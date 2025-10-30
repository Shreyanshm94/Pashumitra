// app/api/auth/verify/route.js
import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();
    const { phone, otp } = body || {};

    if (!phone || !otp) {
      return NextResponse.json({ error: "Missing phone or otp" }, { status: 400 });
    }

    // find user
    const [users] = await pool.query(
      "SELECT id, name, phone, is_verified FROM users WHERE phone = ?",
      [phone]
    );
    if (users.length === 0) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }
    const user = users[0];

    // find OTP
    const [rows] = await pool.query(
      "SELECT * FROM otps WHERE user_id = ? AND code = ? AND is_used = 0 ORDER BY created_at DESC LIMIT 1",
      [user.id, otp]
    );
    if (rows.length === 0) {
      return NextResponse.json({ error: "Invalid OTP" }, { status: 400 });
    }

    const otpRow = rows[0];
    if (new Date(otpRow.expires_at) < new Date()) {
      return NextResponse.json({ error: "OTP expired" }, { status: 400 });
    }

    // mark OTP used + verify user
    await pool.query("UPDATE otps SET is_used = 1 WHERE id = ?", [otpRow.id]);
    if (user.is_verified !== 1) {
      await pool.query("UPDATE users SET is_verified = 1 WHERE id = ?", [user.id]);
      user.is_verified = 1;
    }

    const safeUser = {
      id: user.id,
      name: user.name,
      phone: user.phone,
      is_verified: 1,
    };

    return NextResponse.json({ success: true, user: safeUser });
  } catch (err) {
    console.error("Verify route error:", err);
    return NextResponse.json({ error: "Internal server error", details: err.message }, { status: 500 });
  }
}
