import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/AuthSlice";

function Logout() {
  const { isLoginIn, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
  };
  return (
    <div>
      {isLoginIn ? (
        <>
          <h2>Welcome:{user.name}</h2>

          <button onClick={handleLogout}>Logout</button>
        </>
      ) : (
        <h3>Please login</h3>
      )}
    </div>
  );
}

export default Logout;
