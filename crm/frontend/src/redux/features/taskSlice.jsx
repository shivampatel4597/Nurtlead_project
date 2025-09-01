import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../axios_utilities/axios_instance";

// CREATE TASK
export const createTask = createAsyncThunk(
  "/create_task",
  async (payload, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post("/task/create_task", payload);
      return res.data; // Make sure this returns { task: {...} }
    } catch (err) {
      return rejectWithValue(err.response?.data || "Something went wrong");
    }
  }
);

// GET TASK
export const getTask = createAsyncThunk(
  "/getTask",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/task/get_task");
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Something went wrong");
    }
  }
);

// UPDATE TASK
export const updateTask = createAsyncThunk(
  "/update_task",
  async ({ id, update }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`/task/${id}`, update);
      return res.data; // should return { task: {...} }
    } catch (err) {
      return rejectWithValue(err.response?.data || "Something went wrong");
    }
  }
);

// DELETE SINGLE TASK
export const deleteTask = createAsyncThunk(
  "/delete_task",
  async ({ id }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.delete(`/task/${id}`);
      return { id, ...res.data }; // make sure ID is returned for filtering
    } catch (err) {
      return rejectWithValue(err.response?.data || "Something went wrong");
    }
  }
);

// DELETE COMPLETED TASKS
export const deleteCompletedTask = createAsyncThunk(
  "/deletecompleted_task",
  async (ids, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.delete("task/deleteCompleted_task", {
        data: { ids },
      });
      return { ids, ...res.data }; // return ids to remove from state
    } catch (err) {
      return rejectWithValue(err.response?.data || "Something went wrong");
    }
  }
);

// FETCH ALLOTTED TASKS
export const fetchAllotedTask = createAsyncThunk(
  "/alloted_task",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/task/alloted_task");
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Something went wrong");
    }
  }
);

// FETCH ALL CREATED TASKS
export const getAll_CreatedTask = createAsyncThunk(
  "/all_task",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/task/all_task_created");
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Something went wrong");
    }
  }
);

const taskSlice = createSlice({
  name: "task",
  initialState: {
    task: [],
    allotedTask: [],
    allTask: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder

      // CREATE TASK
      .addCase(createTask.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createTask.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload?.task) {
          state.task.push(action.payload.task);
        }
      })
      .addCase(createTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })

      // GET TASK
      .addCase(getTask.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getTask.fulfilled, (state, action) => {
        state.loading = false;
        state.task = action.payload || [];
      })
      .addCase(getTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })

      // DELETE SINGLE TASK
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.task = state.task.filter((t) => t._id !== action.payload.id);
        state.allotedTask = state.allotedTask.filter((t) => t._id !== action.payload.id);
        state.allTask = state.allTask.filter((t) => t._id !== action.payload.id);
      })

      // DELETE COMPLETED TASKS
      .addCase(deleteCompletedTask.fulfilled, (state, action) => {
        state.task = state.task.filter((t) => !action.payload.deletedTasks.includes(t._id));
        state.allotedTask = state.allotedTask.filter((t) => !action.payload.deletedTasks.includes(t._id));
        state.allTask = state.allTask.filter((t) => !action.payload.deletedTasks.includes(t._id));
      })

      // FETCH ALLOTTED TASKS
      .addCase(fetchAllotedTask.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllotedTask.fulfilled, (state, action) => {
        state.loading = false;
        state.allotedTask = action.payload || [];
      })
      .addCase(fetchAllotedTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })

      // GET ALL CREATED TASKS
      .addCase(getAll_CreatedTask.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAll_CreatedTask.fulfilled, (state, action) => {
        state.loading = false;
        state.allTask = action.payload || [];
      })
      .addCase(getAll_CreatedTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })

      // UPDATE TASK
      .addCase(updateTask.fulfilled, (state, action) => {
        if (action.payload?.task) {
          const updated = action.payload.task;
          const updateArray = (arr) => {
            const index = arr.findIndex((t) => t._id === updated._id);
            if (index !== -1) arr[index] = updated;
          };
          updateArray(state.task);
          updateArray(state.allotedTask);
          updateArray(state.allTask);
        }
      });
  },
});

export default taskSlice.reducer;
