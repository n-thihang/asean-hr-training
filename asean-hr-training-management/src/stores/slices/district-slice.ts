import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { PaginatedList, PaginationParams } from '@/types/common';
import { DistrictResponse } from '@/types/districts';
import { districtRepository } from '@/repositories/district/district.repository';

interface DistrictState {
  districts: DistrictResponse[];
  loading: boolean;
  error: string | null;
}

const initialState: DistrictState = {
  districts: [],
  loading: false,
  error: null,
};

export const fetchAllDistricts = createAsyncThunk(
  'district/fetchAllDistricts',
  async (params: PaginationParams, thunkAPI) => {
    try {
      const response: PaginatedList<DistrictResponse> = await districtRepository.getPaginatedDistricts(params);
      return response.content;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const fetchDistrictsByCity = createAsyncThunk(
  'district/fetchDistrictsByCity',
  async ({ cityId, page, limit }: { cityId: string; page: number; limit: number }, thunkAPI) => {
    try {
      const params: PaginationParams = { page, limit };
      const response: PaginatedList<DistrictResponse> = await districtRepository.getDistrictsByCities(cityId, params);
      return response.content;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const districtSlice = createSlice({
  name: 'district',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllDistricts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAllDistricts.fulfilled, (state, action) => {
        state.loading = false;
        state.districts = action.payload;
      })
      .addCase(fetchAllDistricts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchDistrictsByCity.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchDistrictsByCity.fulfilled, (state, action) => {
        state.loading = false;
        state.districts = action.payload;
      })
      .addCase(fetchDistrictsByCity.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default districtSlice.reducer;
