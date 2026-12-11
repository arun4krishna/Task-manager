'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchMe } from '@/store/slices/authSlice';
import { fetchTasks } from '@/store/slices/taskSlice';
import Navbar from '@/components/Navbar';
import TaskCard from '@/components/TaskCard';
import TaskForm from '@/components/TaskForm';

export default function DashboardPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { user, isChecked } = useAppSelector((s) => s.auth);
  const { tasks, isLoading } = useAppSelector((s) => s.tasks);

  // 1. Ask the server who we are (only if we don't know yet)
  useEffect(() => {
    if (!user) dispatch(fetchMe());
  }, [user, dispatch]);

  // 2. Redirect if not logged in, otherwise load tasks
  useEffect(() => {
    if (!isChecked) return;
    if (!user) router.replace('/login');
    else dispatch(fetchTasks());
  }, [isChecked, user, dispatch, router]);

  if (!user) {
    return <p className="text-center text-gray-400 mt-20">Loading...</p>;
  }

  const columns = [
    { key: 'todo', label: 'Todo', color: 'text-yellow-600' },
    { key: 'in-progress', label: 'In Progress', color: 'text-blue-600' },
    { key: 'done', label: 'Done', color: 'text-green-600' },
  ] as const;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="md:col-span-1">
            <TaskForm />
          </div>

          <div className="md:col-span-3">
            {isLoading ? (
              <p className="text-center text-gray-400 mt-16">Loading tasks...</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {columns.map((col) => {
                  const list = tasks.filter((t) => t.status === col.key);
                  return (
                    <div key={col.key}>
                      <h2 className={`font-bold mb-3 text-center ${col.color}`}>
                        {col.label} ({list.length})
                      </h2>
                      <div className="space-y-3">
                        {list.map((t) => <TaskCard key={t._id} task={t} />)}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}