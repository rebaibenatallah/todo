import React, { useEffect, useState } from "react";
import img_check from "../assets/check.png";
import img_checked from "../assets/checked.png";
import { Clear } from "@mui/icons-material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Elemment({ taskID }) {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fecthAllTasks = async () => {
      try {
        const res = await axios.get("http://localhost:8800/task");
        setTasks(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    fecthAllTasks();
  }, []);

  const navigate = useNavigate();
  const handleDelete = async (id) => {
    try {
      await axios.delete("http://localhost:8800/task/" + id);
      const updatedTasks = tasks.filter((task) => task.idtask !== id);
      setTasks(updatedTasks);
      // navigate("/");
    } catch (err) {
      console.log(err);
    }
  };

  const handleUpdate = async (prev, checked, index) => {
    try {
      checked &&
        (await axios.put("http://localhost:8800/task/" + prev, {
          check: 0,
        }));
      !checked &&
        (await axios.put("http://localhost:8800/task/" + prev, {
          check: 1,
        }));
      const updatedTasks = [...tasks];
      checked && (updatedTasks[index].check = 0);
      !checked && (updatedTasks[index].check = 1);
      setTasks(updatedTasks);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      {tasks.map((task, index) => (
        <li key={index}>
          <div>
            {!task.check && (
              <>
                <img
                  src={img_check}
                  onClick={() => handleUpdate(task.idtask, false, index)}
                  height={28}
                  width={28}
                />
                <p>{task.description}</p>
              </>
            )}
            {task.check && (
              <>
                <img
                  src={img_checked}
                  onClick={() => handleUpdate(task.idtask, true, index)}
                  height={28}
                  width={28}
                />
                <p className="checked">{task.description}</p>
              </>
            )}
          </div>
          <Clear onClick={() => handleDelete(task.idtask)} />
          {/* {console.log(task.idtask)} */}
        </li>
      ))}
    </>
  );
}

export default Elemment;
