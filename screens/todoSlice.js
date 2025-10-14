import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_URL = 'http://192.168.31.224:8080/api/todo';

const getAuthHeaders = async () => {
  const token = await AsyncStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };
};

// Fetch todos
export const fetchTodos = createAsyncThunk(
  'todo/fetchTodos',
  async (_, { rejectWithValue }) => {
    try {
      const headers = await getAuthHeaders();
      const res = await fetch(API_URL, { headers });
      return await res.json();
    } catch (err) {
      return rejectWithValue(err.message);
    }
  },
);

// Add todo
export const addTodo = createAsyncThunk(
  'todo/addTodo',
  async (title, { rejectWithValue }) => {
    try {
      const headers = await getAuthHeaders();
      const res = await fetch(API_URL, {
        method: 'POST',
        headers,
        body: JSON.stringify({ title, description: title }),
      });
      return await res.json();
    } catch (err) {
      return rejectWithValue(err.message);
    }
  },
);

// Toggle todo
export const toggleTodo = createAsyncThunk(
  'todo/toggleTodo',
  async (id, { rejectWithValue }) => {
    try {
      const headers = await getAuthHeaders();
      const res = await fetch(`${API_URL}/${id}/toggle`, {
        method: 'PUT',
        headers,
      });
      return await res.json();
    } catch (err) {
      return rejectWithValue(err.message);
    }
  },
);

// Delete todo
export const deleteTodo = createAsyncThunk(
  'todo/deleteTodo',
  async (id, { rejectWithValue }) => {
    try {
      const headers = await getAuthHeaders();
      await fetch(`${API_URL}/${id}`, { method: 'DELETE', headers });
      return id;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  },
);

const todoSlice = createSlice({
  name: 'todo',
  initialState: {
    todos: [],
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchTodos.pending, state => {
        state.status = 'loading';
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.todos = action.payload;
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })

      .addCase(addTodo.fulfilled, (state, action) => {
        state.todos.push(action.payload);
      })
      .addCase(toggleTodo.fulfilled, (state, action) => {
        const index = state.todos.findIndex(t => t.id === action.payload.id);
        if (index !== -1) state.todos[index] = action.payload;
      })
      .addCase(deleteTodo.fulfilled, (state, action) => {
        state.todos = state.todos.filter(t => t.id !== action.payload);
      });
  },
});

export default todoSlice.reducer;
