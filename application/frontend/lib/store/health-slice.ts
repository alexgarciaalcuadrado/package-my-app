import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { FALLBACK_ERROR, getJson } from "@/lib/api-client";
import type { BackendHealth } from "@/lib/types";

export interface HealthState {
  data: BackendHealth | null;
  error: string | null;
  loading: boolean;
}

const initialState: HealthState = {
  data: null,
  error: null,
  loading: true,
};

// Backend: GET /health
export const fetchHealth = createAsyncThunk(
  "health/fetch",
  (_: void, { signal }) => getJson<BackendHealth>("/health", signal),
);

const healthSlice = createSlice({
  name: "health",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchHealth.fulfilled, (state, action) => {
        state.data = action.payload;
        state.error = null;
        state.loading = false;
      })
      .addCase(fetchHealth.rejected, (state, action) => {
        if (action.meta.aborted) return;
        state.error = action.error.message ?? FALLBACK_ERROR;
        state.loading = false;
      });
  },
});

export default healthSlice.reducer;
