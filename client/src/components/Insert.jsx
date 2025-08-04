import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Insert() {
  // insert task
  const [task, setTask] = useState({
    description: "",
    check: "0",
  });

  const handleChange = (e) => {
    setTask((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
  const navigate = useNavigate();

  const handleClick = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8800/task", task);
      window.location.reload();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <form>
        <div className="insert-box">
          <input
            type="text"
            placeholder="Add you task"
            name="description"
            onChange={handleChange}
          />
          <button onClick={handleClick}>Add</button>
        </div>
      </form>
    </>
  );
}

export default Insert;
