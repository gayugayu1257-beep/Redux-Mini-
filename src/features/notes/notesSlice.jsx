import { createSlice } from "@reduxjs/toolkit";

const notesSlice = createSlice({
  name: "notes",
  initialState: [],
  reducers: {
    addNote: (state, action) => {
      state.push(action.payload);
    },
    deleteNote: (state, action) => {
      return state.filter((_, i) => i !== action.payload);
    }
  }
});

export const { addNote, deleteNote } = notesSlice.actions;
export default notesSlice.reducer;
