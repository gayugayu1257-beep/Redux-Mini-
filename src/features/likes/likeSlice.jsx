import { createSlice } from "@reduxjs/toolkit";

const likeSlice = createSlice({
  name: "likes",
  initialState: { likes: 0, dislikes: 0 },
  reducers: {
    like: state => { state.likes++; },
    dislike: state => { state.dislikes++; }
  }
});

export const { like, dislike } = likeSlice.actions;
export default likeSlice.reducer;
