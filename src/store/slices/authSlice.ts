import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import api from '@/app/lib/axios';
import { AuthState } from '@/types';

const errMsg = (err: unknown, fallback: string) =>
  axios.isAxiosError(err) ? err.response?.data?.message || fallback : fallback;

export const registerUser = createAsyncThunk(
  'auth/register',
  async (data: { name: string; email: string; password: string }, { rejectWithValue }) => {
    try {
      const res = await api.post('/auth/register', data);
      return res.data.user;
    } catch (err) {
      return rejectWithValue(errMsg(err, 'Registration failed'));
    }
  }
);

export const loginUser = createAsyncThunk(
  'auth/login',
  async (data: { email: string; password: string }, { rejectWithValue }) => {
    try {
      const res = await api.post('/auth/login', data);
      return res.data.user;
    } catch (err) {
      return rejectWithValue(errMsg(err, 'Login failed'));
    }
  }
);

// Ask the server who is logged in (the cookie is sent automatically)
export const fetchMe = createAsyncThunk('auth/me', async (_, { rejectWithValue }) => {
  try {
    const res = await api.get('/auth/me');
    return res.data;
  } catch (err) {
    return rejectWithValue(errMsg(err, 'Not logged in'));
  }
});

export const logoutUser = createAsyncThunk('auth/logout', async () => {
  await api.post('/auth/logout');
});

const initialState: AuthState = {
  user: null,
  isChecked: false,
  isLoading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (s) => { s.isLoading = true; s.error = null; })
      .addCase(registerUser.fulfilled, (s, a) => {
        s.isLoading = false; s.user = a.payload; s.isChecked = true;
      })
      .addCase(registerUser.rejected, (s, a) => {
        s.isLoading = false; s.error = a.payload as string;
      })
      .addCase(loginUser.pending, (s) => { s.isLoading = true; s.error = null; })
      .addCase(loginUser.fulfilled, (s, a) => {
        s.isLoading = false; s.user = a.payload; s.isChecked = true;
      })
      .addCase(loginUser.rejected, (s, a) => {
        s.isLoading = false; s.error = a.payload as string;
      })
      .addCase(fetchMe.fulfilled, (s, a) => { s.user = a.payload; s.isChecked = true; })
      .addCase(fetchMe.rejected, (s) => { s.user = null; s.isChecked = true; })
      .addCase(logoutUser.fulfilled, (s) => { s.user = null; s.isChecked = true; });
  },
});

export default authSlice.reducer;