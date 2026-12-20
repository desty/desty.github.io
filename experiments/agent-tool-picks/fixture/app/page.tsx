import { listTasks } from "@/lib/tasks";

export default function Home() {
  const tasks = listTasks();
  return (
    <main>
      <h1>TaskFlow</h1>
      <ul>
        {tasks.map((t) => (
          <li key={t.id}>{t.done ? "✓ " : ""}{t.title}</li>
        ))}
      </ul>
    </main>
  );
}
