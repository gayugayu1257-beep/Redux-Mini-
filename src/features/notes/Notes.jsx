import { useDispatch, useSelector } from "react-redux";
import { addNote, deleteNote } from "./notesSlice";
import { useState } from "react";

function Notes() {
  const [text, setText] = useState("");
  const notes = useSelector(state => state.notes);
  const dispatch = useDispatch();

  return (
    <div className="section">
      <h2>📝 Notes</h2>
      <input value={text} onChange={e => setText(e.target.value)} />
      <button onClick={() => {
        dispatch(addNote(text));
        setText("");
      }}>
        Add
      </button>

      {notes.map((note, i) => (
        <p key={i}>
          {note}
          <button onClick={() => dispatch(deleteNote(i))}>X</button>
        </p>
      ))}
    </div>
  );
}

export default Notes;
