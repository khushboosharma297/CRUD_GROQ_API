import { NextResponse } from "next/server";
import Task from "@/models/Task";
import { connectDB } from "@/lib/db";

export async function PUT(req: Request, { params }: any) {
  await connectDB();
  const body = await req.json();

  const updated = await Task.findByIdAndUpdate(params.id, body, { new: true });

  return NextResponse.json(updated);
}

export async function DELETE(req: Request, { params }: any) {
  await connectDB();

  await Task.findByIdAndDelete(params.id);

  return NextResponse.json({ message: "Task Deleted" });
}
