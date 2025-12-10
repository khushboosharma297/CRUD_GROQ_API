import { NextResponse } from "next/server";
import { generateTaskSuggestion } from "@/utils/aiSuggestion";

export async function GET() {
  const prompt = "Suggest a task for a productivity task manager app";
  const suggestion = await generateTaskSuggestion(prompt);
  return NextResponse.json({ suggestion });
}
