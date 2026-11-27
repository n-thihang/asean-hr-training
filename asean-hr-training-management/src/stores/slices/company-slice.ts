import { companyRepository } from '@/repositories/company/company.repository';
import { CompanyResponse } from '@/types/companies';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { PaginationParams, PaginatedList } from "@/types/common";

interface CompanyState {
  companies: CompanyResponse[];
  loading: boolean;
  error: string | null;
}

const initialState: CompanyState = {
  companies: [],
  loading: false,
  error: null,
};

export const fetchCompanies = createAsyncThunk(
  'company/fetchCompanies',
  async (params: PaginationParams, thunkAPI) => {
    try {
      const response: PaginatedList<CompanyResponse> = await companyRepository.getPaginatedCompanies(params);
      return response.content;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const companySlice = createSlice({
  name: 'company',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCompanies.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCompanies.fulfilled, (state, action) => {
        state.loading = false;
        state.companies = action.payload;
      })
      .addCase(fetchCompanies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default companySlice.reducer;
