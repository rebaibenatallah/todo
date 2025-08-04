import React, { useEffect } from "react";
import { useState } from "react";
import Elemment from "../components/Elemment";
import Insert from "../components/Insert";
import axios from "axios";

function Home() {
  // get task
  const [test, setTest] = useState({
    text: " the first text",
  });
  console.log(test);
  return (
    <div className="list">
      <h1>To Do List</h1>
      <Insert  />
      <ul>
        <Elemment />
      </ul>
    </div>
  );
}

export default Home;
