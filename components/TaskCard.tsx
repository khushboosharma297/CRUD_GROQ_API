"use client";
import { useState } from "react";
import { FiEdit2, FiTrash2, FiCheck, FiX } from "react-icons/fi";

interface Props {
  task: any;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updated: any) => void;
}

export default function TaskCard({ task, onDelete, onUpdate }: Props) {
  const [editMode, setEditMode] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [status, setStatus] = useState(task.status);

  async function handleSave() {
    onUpdate(task._id, { title, status });
    setEditMode(false);
  }

  const statusClasses: any = {
    "done": "bg-green-100 text-green-700",
    "in-progress": "bg-yellow-100 text-yellow-700",
    "pending": "bg-gray-100 text-gray-700",
  };

  return (
    <div className="p-4 bg-white rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300">
      {editMode ? (
        <>
          <input
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <select
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none mt-2"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Completed</option>
          </select>

          <div className="flex gap-3 mt-4">
            <button
              className="flex-1 bg-blue-600 text-white px-3 py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-700 transition"
              onClick={handleSave}
            >
              <FiCheck /> Save
            </button>

            <button
              className="flex-1 bg-gray-300 px-3 py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-400 transition"
              onClick={() => setEditMode(false)}
            >
              <FiX /> Cancel
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-semibold text-xl text-gray-900">{task.title}</h3>
              <span
                className={`inline-block mt-2 px-3 py-1 text-xs rounded-full ${statusClasses[task.status]}`}
              >
                {task.status}
              </span>
            </div>

            <div className="flex gap-4">
              <button
                className="text-blue-600 hover:text-blue-800"
                onClick={() => setEditMode(true)}
              >
                <FiEdit2 size={20} />
              </button>

              <button
                className="text-red-500 hover:text-red-700"
                onClick={() => onDelete(task._id)}
              >
                <FiTrash2 size={20} />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
