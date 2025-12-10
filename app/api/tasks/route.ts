import { NextResponse } from "next/server";
import Task from "@/models/Task";
import { connectDB } from "@/lib/db";
import jwt from "jsonwebtoken";

export async function GET(req: Request) {
  await connectDB();

  const token = req.headers.get("authorization")?.split(" ")[1];
  const decoded: any = jwt.verify(token!, process.env.JWT_SECRET!);

  const tasks = await Task.find({ userId: decoded.id });

  return NextResponse.json(tasks);
}

export async function POST(req: Request) {
  await connectDB();

  const token = req.headers.get("authorization")?.split(" ")[1];
  const decoded: any = jwt.verify(token!, process.env.JWT_SECRET!);

  const data = await req.json();
  const task = await Task.create({ ...data, userId: decoded.id });

  return NextResponse.json(task);
}
