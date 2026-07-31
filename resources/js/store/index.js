import { configureStore } from '@reduxjs/toolkit';
import uiReducer from './uiSlice';
import hotelReducer from './hotelSlice';

export const store = configureStore({
    reducer: {
        ui: uiReducer,
        hotel: hotelReducer,
    },
});
