import { useDispatch, useSelector } from "react-redux";
import { addUser, removeUser } from "./userSlice";
import { useState } from "react";

function UserForm() {
  const [name, setName] = useState("");
  const users = useSelector(state => state.users);
  const dispatch = useDispatch();

  return (
    <div className="section">
      <h2>👤 Users</h2>
      <input value={name} onChange={e => setName(e.target.value)} />
      <button onClick={() => {
        dispatch(addUser({ id: Date.now(), name }));
        setName("");
      }}>
        Add
      </button>

      {users.map(u => (
        <p key={u.id}>
          {u.name}
          <button onClick={() => dispatch(removeUser(u.id))}>X</button>
        </p>
      ))}
    </div>
  );
}

export default UserForm;
