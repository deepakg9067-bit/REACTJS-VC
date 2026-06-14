import React, { createContext } from "react";
export const data1 = createContext();

function Story({ children }) {
  let story = {
    name: "Manish Pandey Story",
    storyLine: "There is an untold story of Manish Pandey",
  };

  return (
    <>
      <data1.Provider value={story}>{children}</data1.Provider>
    </>
  );
}

export default Story;
