import {configureStore} from "@reduxjs/toolkit";
import {fakeStoreApi} from "../apis/fakeStoreApi.jsx";

const store = configureStore({
    reducer: {
        [fakeStoreApi.reducerPath]:fakeStoreApi.reducer
    },
    middleware:(getDefaultMiddleware) => (
        getDefaultMiddleware().concat(fakeStoreApi.middleware)
    )
})

export default store