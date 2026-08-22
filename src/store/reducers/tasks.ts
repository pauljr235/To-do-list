import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import Task from "../../models/Task";

import * as enums from "../../utils/enums/TaskCard";

const tasksSlice = createSlice({
  name: "tasks",
  initialState: {
    items: [
      new Task(
        "Estudar JS",
        enums.Prioridade.IMPORTANTE,
        enums.Status.PENDENTE,
        "Aprofundar em estruturas de repetição",
        1,
      ),
      new Task(
        "Pagar conta da Internet",
        enums.Prioridade.URGENTE,
        enums.Status.CONCLUIDA,
        "Baixar a fatura",
        2,
      ),
      new Task(
        "Ir ao mercado",
        enums.Prioridade.NORMAL,
        enums.Status.PENDENTE,
        "Comprar produtos de limpezar e Carne",
        3,
      ),
    ],
  },
  reducers: {
    remove: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((task) => task.id !== action.payload);
    },
    edit: (state, action: PayloadAction<Task>) => {
      const index = state.items.findIndex((t) => t.id === action.payload.id);
      if (index >= 0) {
        state.items[index] = action.payload;
      }
    },
  },
});

export const { remove, edit } = tasksSlice.actions;

export default tasksSlice.reducer;
