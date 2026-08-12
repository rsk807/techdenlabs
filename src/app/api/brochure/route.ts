import { NextResponse } from "next/server";
import crypto from "crypto";
import fs from "fs/promises";
import path from "path";

const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const B_SECRET = process.env.BROCHURE_SECRET || "default_secret_if_missing";

const SLUG_MAP: Record<string, string> = {
  "aws-cloud": "aws-cloud.pdf",
  "devops": "devops.pdf",
  "cyber-security": "cyber-security.pdf",
  "digital-forensics": "digital-forensics.pdf",
  "artificial-intelligence": "artificial-intelligence.pdf",
  "big-data": "big-data.pdf",
  "dbms": "dbms.pdf",
  "computer-networking": "computer-networking.pdf",
  "operating-systems": "operating-systems.pdf",
};

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const slug = searchParams.get("slug");
  const token = searchParams.get("token");

  if (!slug || !SLUG_MAP[slug]) {
    return NextResponse.json({ error: "Invalid slug" }, { status: 400 });
  }

  const filename = SLUG_MAP[slug];

  if (!token) {
    // Generate token
    const ip = req.headers.get("x-real-ip") || req.headers.get("x-forwarded-for") || "127.0.0.1";
    const now = Date.now();

    // Cleanup rate limit
    for (const [key, val] of rateLimitMap.entries()) {
      if (val.resetTime < now) rateLimitMap.delete(key);
    }

    const rlData = rateLimitMap.get(ip);
    if (rlData && rlData.resetTime > now) {
      if (rlData.count >= 10) {
        return NextResponse.json({ error: "Too many token requests" }, { status: 429 });
      }
      rlData.count++;
    } else {
      rateLimitMap.set(ip, { count: 1, resetTime: now + 3600000 }); // 1 hour
    }

    const expiresAt = now + 15 * 60 * 1000; // 15 mins
    const data = `${slug}:${expiresAt}`;
    const signature = crypto.createHmac("sha256", B_SECRET).update(data).digest("hex");
    const generatedToken = `${data}:${signature}`;
    const base64Token = Buffer.from(generatedToken).toString("base64url");

    // Construct download url
    const baseUrl = new URL(req.url).origin;
    const downloadUrl = `${baseUrl}/api/brochure?slug=${slug}&token=${base64Token}`;

    return NextResponse.json({ token: base64Token, expiresAt, downloadUrl });
  }

  // Validate token
  try {
    const decodedToken = Buffer.from(token, "base64url").toString("utf8");
    const parts = decodedToken.split(":");
    if (parts.length !== 3) throw new Error("Invalid format");
    
    const [tokenSlug, tokenExpires, signature] = parts;
    if (tokenSlug !== slug) throw new Error("Slug mismatch");
    
    const expiresAt = parseInt(tokenExpires, 10);
    if (Date.now() > expiresAt) throw new Error("Token expired");
    
    const expectedData = `${tokenSlug}:${tokenExpires}`;
    const expectedSignature = crypto.createHmac("sha256", B_SECRET).update(expectedData).digest("hex");
    if (signature !== expectedSignature) throw new Error("Invalid signature");

    // Valid, stream file
    const filePath = path.join(process.cwd(), "public", "brochures", filename);
    const fileStats = await fs.stat(filePath);
    const file = await fs.readFile(filePath);

    return new NextResponse(file, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Length": fileStats.size.toString(),
        "Content-Disposition": `attachment; filename="${filename}"`,
      },
    });
  } catch {
    return NextResponse.json({ error: "Invalid or expired token" }, { status: 403 });
  }
}
