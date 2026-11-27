import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { PaginatedList, PaginationParams } from '@/types/common';
import { CityResponse } from '@/types/cities';
import { cityRepository } from '@/repositories/city/city.repository';

interface CityState {
  cities: CityResponse[];
  loading: boolean;
  error: string | null;
}

const initialState: CityState = {
  cities: [],
  loading: false,
  error: null,
};

export const fetchAllCities = createAsyncThunk(
  'city/fetchAllCities',
  async (params: PaginationParams, thunkAPI) => {
    try {
      const response: PaginatedList<CityResponse> = await cityRepository.getPaginatedCities(params);
      return response.content;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const fetchCitesByState = createAsyncThunk(
  'city/fetchCitiesByState',
  async ({ stateId, page, limit }: { stateId: string; page: number; limit: number }, thunkAPI) => {
    try {
      const params: PaginationParams = { page, limit };
      const response: PaginatedList<CityResponse> = await cityRepository.getCitiesByState(stateId, params);
      return response.content;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const citySlice = createSlice({
  name: 'city',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllCities.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAllCities.fulfilled, (state, action) => {
        state.loading = false;
        state.cities = action.payload;
      })
      .addCase(fetchAllCities.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchCitesByState.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCitesByState.fulfilled, (state, action) => {
        state.loading = false;
        state.cities = action.payload;
      })
      .addCase(fetchCitesByState.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default citySlice.reducer;
