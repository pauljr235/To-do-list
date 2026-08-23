import { configureStore } from "@reduxjs/toolkit";

import reducerTasks from "./reducers/tasks";
import reducerFilter from './reducers/filters'

export const store = configureStore({
  reducer: {
    tasks: reducerTasks,
    filters: reducerFilter
  },
});

export type RootReducer = ReturnType<typeof store.getState>;
