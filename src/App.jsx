import React from "react";
import { Filter } from "./components/Filter/Filter";
import { UserList } from "./components/UserList/UserList";

const App = () => {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>User List</h1>
      <Filter />
      <UserList />
    </div>
  );
};

export default App;
