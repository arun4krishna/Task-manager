'use client';
import { useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { logoutUser } from '@/store/slices/authSlice';
import { clearTasks } from '@/store/slices/taskSlice';

export default function Navbar() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const user = useAppSelector((s) => s.auth.user);

  const handleLogout = async () => {
    await dispatch(logoutUser());
    dispatch(clearTasks());
    router.push('/login');
  };

  return (
    <nav className="bg-indigo-600 text-white px-6 py-4 flex justify-between items-center shadow">
      <h1 className="text-xl font-bold">Task Manager</h1>
      <div className="flex items-center gap-4">
        <span className="text-sm">{user?.name}</span>
        <button
          onClick={handleLogout}
          className="bg-white text-indigo-600 text-sm px-4 py-1.5 rounded-lg hover:bg-indigo-50 transition"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}