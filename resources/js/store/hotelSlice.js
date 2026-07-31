import { createSlice } from '@reduxjs/toolkit';

const hotelSlice = createSlice({
    name: 'hotel',
    initialState: {
        currentHotel: null,
        hotels: [],
    },
    reducers: {
        setCurrentHotel: (state, action) => {
            state.currentHotel = action.payload;
        },
        setHotels: (state, action) => {
            state.hotels = action.payload;
        },
    },
});

export const { setCurrentHotel, setHotels } = hotelSlice.actions;
export default hotelSlice.reducer;
