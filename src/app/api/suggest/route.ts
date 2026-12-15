import { NextResponse } from "next/server";
import { suggest } from "@/lib/suggest";

export async function POST(req: Request) {
  let input = "";
  try {
    ({ input } = await req.json());
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  input = String(input ?? "").trim();
  if (input.length < 15 || input.length > 2000)
    return NextResponse.json({ error: "Describe your setup in 15 to 2000 characters." }, { status: 422 });

  return NextResponse.json({ suggestions: await suggest(input) });
}
