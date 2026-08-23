import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import * as enums from '../../utils/enums/TaskCard'

type FilterState = {
    term: string,
    criterio: 'prioridade' | 'status' | 'todas'
    valor?: enums.Prioridade | enums.Status
}

const initialState: FilterState = {
    term: '',
    criterio: 'todas'
}


const filterSlice = createSlice({
    name: 'filter',
    initialState,
    reducers: {
        ChangeTerm: (state, action: PayloadAction<string>) => {
            state.term = action.payload
        }
    }
})

export const { ChangeTerm } = filterSlice.actions

export default filterSlice.reducer