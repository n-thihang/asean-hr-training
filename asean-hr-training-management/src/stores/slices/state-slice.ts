import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { PaginatedList, PaginationParams } from '@/types/common';
import { StateResponse } from '@/types/states/responses';
import { stateRepository } from '@/repositories/state/state.repository';

interface StateState {
  states: StateResponse[];
  loading: boolean;
  error: string | null;
}

const initialState: StateState = {
  states: [],
  loading: false,
  error: null,
};

export const fetchAllStates = createAsyncThunk(
  'state/fetchAllStates',
  async (params: PaginationParams, thunkAPI) => {
    try {
      const response: PaginatedList<StateResponse> = await stateRepository.getPaginatedStates(params);
      return response.content;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const fetchStatesByCountry = createAsyncThunk(
  'state/fetchStatesByCountry',
  async ({ countryId, page, limit }: { countryId: string; page: number; limit: number }, thunkAPI) => {
    try {
      const params: PaginationParams = { page, limit };
      const response: PaginatedList<StateResponse> = await stateRepository.getStatesByCountry(countryId, params);
      return response.content;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const stateSlice = createSlice({
  name: 'state',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllStates.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAllStates.fulfilled, (state, action) => {
        state.loading = false;
        state.states = action.payload;
      })
      .addCase(fetchAllStates.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchStatesByCountry.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchStatesByCountry.fulfilled, (state, action) => {
        state.loading = false;
        state.states = action.payload;
      })
      .addCase(fetchStatesByCountry.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default stateSlice.reducer;
