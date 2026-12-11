import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import api from '@/app/lib/axios';
import { Task, TaskState, TaskStatus } from '@/types';

const errMsg = (err: unknown, fallback: string) =>
  axios.isAxiosError(err) ? err.response?.data?.message || fallback : fallback;

export const fetchTasks = createAsyncThunk('tasks/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const res = await api.get('/tasks');
    return res.data as Task[];
  } catch (err) {
    return rejectWithValue(errMsg(err, 'Failed to fetch tasks'));
  }
});

export const createTask = createAsyncThunk(
  'tasks/create',
  async (data: { title: string; description: string; status: TaskStatus }, { rejectWithValue }) => {
    try {
      const res = await api.post('/tasks', data);
      return res.data as Task;
    } catch (err) {
      return rejectWithValue(errMsg(err, 'Failed to create task'));
    }
  }
);

export const updateTask = createAsyncThunk(
  'tasks/update',
  async ({ id, data }: { id: string; data: Partial<Task> }, { rejectWithValue }) => {
    try {
      const res = await api.put(`/tasks/${id}`, data);
      return res.data as Task;
    } catch (err) {
      return rejectWithValue(errMsg(err, 'Failed to update task'));
    }
  }
);

export const deleteTask = createAsyncThunk(
  'tasks/delete',
  async (id: string, { rejectWithValue }) => {
    try {
      await api.delete(`/tasks/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(errMsg(err, 'Failed to delete task'));
    }
  }
);

const initialState: TaskState = { tasks: [], isLoading: false, error: null };

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    clearTasks(state) { state.tasks = []; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (s) => { s.isLoading = true; s.error = null; })
      .addCase(fetchTasks.fulfilled, (s, a) => { s.isLoading = false; s.tasks = a.payload; })
      .addCase(fetchTasks.rejected, (s, a) => { s.isLoading = false; s.error = a.payload as string; })
      .addCase(createTask.fulfilled, (s, a) => { s.tasks.unshift(a.payload); })
      .addCase(updateTask.fulfilled, (s, a) => {
        const i = s.tasks.findIndex((t) => t._id === a.payload._id);
        if (i !== -1) s.tasks[i] = a.payload;
      })
      .addCase(deleteTask.fulfilled, (s, a) => {
        s.tasks = s.tasks.filter((t) => t._id !== a.payload);
      });
  },
});

export const { clearTasks } = taskSlice.actions;
export default taskSlice.reducer;