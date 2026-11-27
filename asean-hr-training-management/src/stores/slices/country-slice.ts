
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { CountryResponse } from "@/types/countries";
import { countryRepository } from '@/repositories/country/country.repository';
import { PaginatedList, PaginationParams } from '@/types/common';

interface CountryState {
  countries: CountryResponse[];
  loading: boolean;
  error: string | null;
}

const initialState: CountryState = {
  countries: [],
  loading: false,
  error: null,
};

export const fetchCountries = createAsyncThunk(
  'country/fetchCountries',
  async (params: PaginationParams, thunkAPI) => {
    try {
      const response: PaginatedList<CountryResponse> = await countryRepository.getPaginatedCountries(params);
      return response.content;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const countrySlice = createSlice({
  name: 'country',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCountries.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCountries.fulfilled, (state, action) => {
        state.loading = false;
        state.countries = action.payload;
      })
      .addCase(fetchCountries.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default countrySlice.reducer;
