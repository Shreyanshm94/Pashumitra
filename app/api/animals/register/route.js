// app/api/animals/register/route.js
import { NextResponse } from "next/server";
import pool from "@/lib/db";
import fs from "fs";
import path from "path";

export async function POST(req) {
  try {
    const formData = await req.formData();
    const species = formData.get("species");
    const gender = formData.get("gender");
    const breed = formData.get("breed");
    const ownerPhone = formData.get("phone");
    const name = formData.get("name") || null;
    const dob = formData.get("dob") || null;
    const photo = formData.get("photo");

    if (!species || !gender || !breed || !ownerPhone) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Find user by phone
    const [rows] = await pool.query("SELECT id FROM users WHERE phone = ?", [ownerPhone]);
    if (rows.length === 0) {
      return NextResponse.json({ error: "User not found. Register user first." }, { status: 404 });
    }
    const userId = rows[0].id;

    // Generate unique tag_id
    const tagId = `ANI-${Date.now().toString().slice(-6)}-${Math.floor(1000 + Math.random() * 9000)}`;

    // Save photo if uploaded
    let photoPath = null;
    if (photo && typeof photo === "object" && photo.size) {
      const buffer = Buffer.from(await photo.arrayBuffer());
      const uploadDir = path.join(process.cwd(), "public", "uploads");
      if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
      const cleanName = (photo.name || "photo").replace(/[^\w.-]/g, "_");
      const filename = `${tagId}-${cleanName}`;
      const filepath = path.join(uploadDir, filename);
      fs.writeFileSync(filepath, buffer);
      photoPath = `/uploads/${filename}`;
    }

    // Insert animal
    const [res] = await pool.query(
      `INSERT INTO animals (user_id, tag_id, name, species, breed, dob, gender, photo_path)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [userId, tagId, name, species, breed, dob || null, gender, photoPath]
    );

    const [created] = await pool.query("SELECT * FROM animals WHERE id = ?", [res.insertId]);
    return NextResponse.json({ success: true, animal: created[0] });
  } catch (err) {
    console.error("animal register error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
