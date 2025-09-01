import {createSlice}  from '@reduxjs/toolkit'


const CounterSlice = createSlice({

    name: "counter",
    initialState: {value: 0},

    reducers : {    
        increament: (state) =>{
            state.value += 1 ;
        },
        decreament: (state) =>{
            state.value -= 1 ;
        },
        reset: (state) =>{
            state.value = 0 ;
        }
    }

}) 

export const {increament, decreament, reset } = CounterSlice.actions
export default CounterSlice.reducer