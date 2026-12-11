'use client';
import { Task, TaskStatus } from '@/types';
import { useAppDispatch } from '@/store/hooks';
import { deleteTask, updateTask } from '@/store/slices/taskSlice';

const statusColors: Record<TaskStatus, string> = {
  'todo': 'bg-yellow-100 text-yellow-700',
  'in-progress': 'bg-blue-100 text-blue-700',
  'done': 'bg-green-100 text-green-700',
};

export default function TaskCard({ task }: { task: Task }) {
  const dispatch = useAppDispatch();

  return (
    <div className="bg-white rounded-xl shadow p-4 flex flex-col gap-3 hover:shadow-md transition">
      <div className="flex justify-between items-start gap-2">
        <h3 className="font-semibold text-gray-800">{task.title}</h3>
        <span className={`text-xs px-2 py-1 rounded-full font-medium whitespace-nowrap ${statusColors[task.status]}`}>
          {task.status}
        </span>
      </div>

      {task.description && <p className="text-sm text-gray-500">{task.description}</p>}

      <div className="flex gap-2 pt-2 border-t border-gray-100">
        <select
          value={task.status}
          onChange={(e) =>
            dispatch(updateTask({ id: task._id, data: { status: e.target.value as TaskStatus } }))
          }
          className="text-sm border rounded px-2 py-1 flex-1 focus:outline-none focus:ring-1 focus:ring-indigo-400"
        >
          <option value="todo">Todo</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <button
          onClick={() => dispatch(deleteTask(task._id))}
          className="text-sm bg-red-50 text-red-600 px-3 py-1 rounded hover:bg-red-100 transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
}