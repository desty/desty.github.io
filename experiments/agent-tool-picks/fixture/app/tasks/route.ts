import { addTask, listTasks } from "@/lib/tasks";

export async function GET() {
  return Response.json(listTasks());
}

export async function POST(req: Request) {
  const { title } = await req.json();
  return Response.json(addTask(title), { status: 201 });
}
