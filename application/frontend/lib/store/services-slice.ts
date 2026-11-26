import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { FALLBACK_ERROR, getJson } from "@/lib/api-client";
import type { Service } from "@/lib/types";

export interface ServicesState {
  data: Service[] | null;
  error: string | null;
  loading: boolean;
}

const initialState: ServicesState = {
  data: null,
  error: null,
  loading: true,
};

// Backend: GET /api/services
export const fetchServices = createAsyncThunk(
  "services/fetch",
  (_: void, { signal }) => getJson<Service[]>("/api/services", signal),
);

const servicesSlice = createSlice({
  name: "services",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchServices.fulfilled, (state, action) => {
        state.data = action.payload;
        state.error = null;
        state.loading = false;
      })
      .addCase(fetchServices.rejected, (state, action) => {
        if (action.meta.aborted) return;
        state.error = action.error.message ?? FALLBACK_ERROR;
        state.loading = false;
      });
  },
});

export default servicesSlice.reducer;
