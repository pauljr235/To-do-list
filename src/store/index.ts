import { configureStore } from "@reduxjs/toolkit";

import reducerTasks from "./reducers/tasks";

export const store = configureStore({
  reducer: {
    tasks: reducerTasks,
  },
});

export type RootReducer = ReturnType<typeof store.getState>;
