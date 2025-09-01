import React from 'react'
import {configureStore} from '@reduxjs/toolkit'
import CounterReducer from './features';

const store = configureStore({

    reducer:{
        
        counter:CounterReducer

    }
    
})

export default store;

