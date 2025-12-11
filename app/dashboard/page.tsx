"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import TaskCard from "@/components/TaskCard";

interface Task {
    _id: string;
    title: string;
    status: "pending" | "in-progress" | "done";
}

export default function Dashboard() {
    const router = useRouter();
    const [tasks, setTasks] = useState<Task[]>([]);
    const [title, setTitle] = useState("");
    const [aiSuggestion, setAiSuggestion] = useState("");

    // Logout function
    function handleLogout() {
        localStorage.removeItem("token");
        router.push("/login");
    }

    async function fetchTasks() {
        const res = await fetch("/api/tasks", {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        const data = await res.json();
        setTasks(data);
    }

    async function addTask() {
        if (!title) return;
        await fetch("/api/tasks", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ title }),
        });
        setTitle("");
        fetchTasks();
    }

    async function deleteTask(id: string) {
        await fetch(`/api/tasks/${id}`, { method: "DELETE" });
        fetchTasks();
    }

    async function updateTask(id: string, updated: Partial<Task>) {
        await fetch(`/api/tasks/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updated),
        });
        fetchTasks();
    }

    async function fetchAiSuggestion() {
        const res = await fetch("/api/suggestion");
        const data = await res.json();
        setAiSuggestion(data.suggestion);
    }

    useEffect(() => {
        fetchTasks();
        fetchAiSuggestion();
    }, []);

    const totalTasks = tasks.length;
    const pendingCount = tasks.filter((t) => t.status === "pending").length;
    const inProgressCount = tasks.filter((t) => t.status === "in-progress").length;
    const completedCount = tasks.filter((t) => t.status === "done").length;

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-between">

            {/* ─── Logout Button ─────────────────────────── */}
            <button
                className="absolute top-4 right-4 px-4 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600"
                onClick={handleLogout}
            >
                Logout
            </button>

            {/* ─── Main Content ─────────────────────────── */}
            <div className="flex justify-center p-6">
                <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-8 border border-gray-100">

                    <h1 className="text-3xl font-semibold text-gray-800 mb-6 text-center">
                        Task Manager
                    </h1>

                    <div className="flex justify-between mb-6 text-gray-700 font-medium">
                        <span>Total: {totalTasks}</span>
                        <span>Pending: {pendingCount}</span>
                        <span>In Progress: {inProgressCount}</span>
                        <span>Completed: {completedCount}</span>
                    </div>

                    {aiSuggestion && (
                        <div className="mb-4 p-4 bg-blue-50 text-blue-800 rounded-lg">
                            <div className="flex justify-between items-center">
                                <span>💡 AI Suggestion: {aiSuggestion}</span>
                                <button
                                    onClick={fetchAiSuggestion}
                                    className="ml-4 px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
                                >
                                    More Suggestions
                                </button>
                            </div>
                        </div>
                    )}

                    <div className="flex gap-3 mb-6">
                        <input
                            className="flex-1 px-4 py-3 rounded-xl border border-gray-300 
                            focus:ring-2 focus:ring-blue-400 outline-none text-gray-700 shadow-sm"
                            placeholder="Enter a new task..."
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />

                        <button
                            onClick={addTask}
                            className="px-5 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition font-medium"
                        >
                            Add
                        </button>
                    </div>

                    <div className="space-y-4">
                        {tasks.length === 0 && (
                            <p className="text-center text-gray-500">No tasks yet. Add one!</p>
                        )}

                        {tasks.map((task) => (
                            <TaskCard
                                key={task._id}
                                task={task}
                                onDelete={deleteTask}
                                onUpdate={updateTask}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* ─── Footer With LinkedIn + GitHub ─────────────────────────── */}
            <footer className="w-full py-4 bg-white border-t border-gray-200 flex justify-center">
                <div className="flex gap-6 text-gray-700">

                    <a
                        href="https://www.linkedin.com/in/khushboo-mudgal-559571181/"
                        target="_blank"
                        className="hover:text-blue-600 transition font-medium"
                    >
                        🔗 LinkedIn
                    </a>

                    <a
                        href="https://github.com/khushboosharma297"
                        target="_blank"
                        className="hover:text-gray-900 transition font-medium"
                    >
                        💻 GitHub
                    </a>

                </div>
            </footer>
        </div>
    );
}
