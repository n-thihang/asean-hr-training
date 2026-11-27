import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/auth-slice";
import companyReducer from './slices/company-slice';
import countryReducer from './slices/country-slice';
import stateReducer from './slices/state-slice';
import cityReducer from './slices/city-slice';
import districtReducer from './slices/district-slice';

export const makeStore = () => {
  return configureStore({
    reducer: {
      auth: authReducer,
      company: companyReducer,
      country: countryReducer,
      state: stateReducer,
      city: cityReducer,
      district: districtReducer
    },
  });
};

// Infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>;
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
