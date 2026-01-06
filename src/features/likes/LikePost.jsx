import { useDispatch, useSelector } from "react-redux";
import { like, dislike } from "./likeSlice";

function LikePost() {
  const { likes, dislikes } = useSelector(state => state.likes);
  const dispatch = useDispatch();

  return (
    <div className="section">
      <h2>👍 Like / 👎 Dislike</h2>
      <button onClick={() => dispatch(like())}>Like {likes}</button>
      <button onClick={() => dispatch(dislike())}>Dislike {dislikes}</button>
    </div>
  );
}

export default LikePost;
