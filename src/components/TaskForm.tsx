'use client';
import { useState, FormEvent } from 'react';
import { useAppDispatch } from '@/store/hooks';
import { createTask } from '@/store/slices/taskSlice';
import { TaskStatus } from '@/types';

export default function TaskForm() {
  const dispatch = useAppDispatch();
  const [form, setForm] = useState({ title: '', description: '', status: 'todo' as TaskStatus });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    setLoading(true);
    await dispatch(createTask(form));
    setForm({ title: '', description: '', status: 'todo' });
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-6 space-y-3">
      <h2 className="font-semibold text-gray-700 text-lg">New Task</h2>
      <input
        type="text"
        placeholder="Task title *"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        className="w-full border rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
        required
      />
      <textarea
        placeholder="Description (optional)"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
        className="w-full border rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none"
        rows={2}
      />
      <select
        value={form.status}
        onChange={(e) => setForm({ ...form, status: e.target.value as TaskStatus })}
        className="w-full border rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
      >
        <option value="todo">Todo</option>
        <option value="in-progress">In Progress</option>
        <option value="done">Done</option>
      </select>
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition text-sm disabled:opacity-50"
      >
        {loading ? 'Creating...' : 'Create Task'}
      </button>
    </form>
  );
}