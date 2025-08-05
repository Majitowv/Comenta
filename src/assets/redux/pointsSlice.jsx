import { createSlice } from "@reduxjs/toolkit";

const savePoints = Number(localStorage.getItem("points")) || 0;

const pointsSlice = createSlice({
  name: "points",
  initialState: savePoints,
  reducers: {
    incrementPoints: (state) => {
      const newPoints = state + 1;
      localStorage.setItem("points", newPoints);
      return newPoints;
    }
  }
});

export const { incrementPoints } = pointsSlice.actions;
export default pointsSlice.reducer;
