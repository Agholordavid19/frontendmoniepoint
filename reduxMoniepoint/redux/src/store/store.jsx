import {configureStore} from "@reduxjs/toolkit";
import counterRedcer from '../slice/counterSlice.jsx'

const store = configureStore({
        reducer: {
            counter:counterRedcer,
        }
    })

export default store