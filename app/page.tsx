import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main>
        <h1>Bienvenidos a la lista de tareas con n8n</h1>
        <p>Comienza a organizar tus Tareas</p>
        <Link href="/todos" className="text-blue-500"><Button>Empieza aquí</Button></Link>
      </main>
    </div>
  );
}
