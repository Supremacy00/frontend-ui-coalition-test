import { configureStore } from "@reduxjs/toolkit";
import { patientApi } from "./api/patientApi";

export const store = configureStore({
  reducer: {
    [patientApi.reducerPath]: patientApi.reducer,
  },
  middleware: (gDM) => gDM().concat(patientApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
