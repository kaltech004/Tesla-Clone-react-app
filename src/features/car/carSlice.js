import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    cars: [ "Model S", "Model 3", "Model X", "Model Y" ]
}

const carSlice = createSlice({
    name: "car",
    initialState,
    reducers: {}
})

export const selectCars = state => state.car.cars;

export default carSlice.reducer;




/*
initialState = the garage inventory
createSlice = creates a slice of the garage inventory
name = name of the slice
initialState = the initial state of the slice
reducers =  used to modify the inventory 
selectCars = helps you retrieve the list of cars from the overall state
carSlice.reducer = the actual mechanism that updates the garage based on actions
*/ 