import React, { createContext } from "react";
export const data = createContext();

function UserContext(props) {
  let username = "Deepak Makkar";

  return (
    <>
      <data.Provider value={username}>{props.children}</data.Provider>
    </>
  );
}

export default UserContext;
