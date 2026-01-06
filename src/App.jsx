import Cart from "./features/cart/Cart";
import Notes from "./features/notes/Notes";
import UserForm from "./features/users/UserForm";
import LikePost from "./features/likes/LikePost";
import "./styles/app.css";

function App() {
  return (
    <div className="app">
      <h1>Redux Mini Projects day 22</h1>

      <Cart />
      <Notes />
      <UserForm />
      <LikePost />
    </div>
  );
}

export default App;
