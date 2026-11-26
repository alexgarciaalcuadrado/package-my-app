import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { FALLBACK_ERROR, getJson } from "@/lib/api-client";
import type { Deployment } from "@/lib/types";

export interface DeploymentsState {
  data: Deployment[] | null;
  error: string | null;
  loading: boolean;
}

const initialState: DeploymentsState = {
  data: null,
  error: null,
  loading: true,
};

// Backend: GET /api/deployments
export const fetchDeployments = createAsyncThunk(
  "deployments/fetch",
  (_: void, { signal }) =>
    getJson<Deployment[]>("/api/deployments?limit=100", signal),
);

const deploymentsSlice = createSlice({
  name: "deployments",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDeployments.fulfilled, (state, action) => {
        state.data = action.payload;
        state.error = null;
        state.loading = false;
      })
      .addCase(fetchDeployments.rejected, (state, action) => {
        if (action.meta.aborted) return;
        state.error = action.error.message ?? FALLBACK_ERROR;
        state.loading = false;
      });
  },
});

export default deploymentsSlice.reducer;
