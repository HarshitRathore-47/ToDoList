import { useState } from "react";

function MyComponent() {
    const [Task, setTask] = useState([]);
    const [newTask, setnewTask] = useState("");

    function AddTask() {
        const newTask = document.getElementById("taskId").value;
        if (newTask.trim() === "") return;
        document.getElementById("taskId").value = "";

        setTask(T => [...T, newTask]);

    }
    function RemoveTask(index) {
        setTask(Task.filter((_, i) => i !== index));
    }
    function TaskUp(i, j) {
        if (i < 0) return;
        const oldList = [...Task];// task is not working bcz react does not find the change and take it same as before so we need to assign list
        //item by spreading operator
        let temp = oldList[i];
        oldList[i] = oldList[j];
        oldList[j] = temp;


        setTask(oldList);

    }
    function TaskDown(i, j) {
        console.log(Task.length);
        if (i >= Task.length) return;
        const oldList = [...Task];
        let temp = oldList[i];
        oldList[i] = oldList[j];
        oldList[j] = temp;

        setTask(oldList);

    }

    return (
        <div className=" flex justify-center items-center h-screen bg-linear-220/shorter from-slate-950  to-yellow-400">
            <div>
                <div className="w-xl">
                    <h1 className="bg-slate-950 text-yellow-500 rounded-xl text-center font-mono text-6xl font-extrabold  p-1 m-1.5">To Do List</h1>
                    <input type="text" id="taskId" placeholder="Enter the Task" className=" text-purple-900 bg-purple-400 rounded-xl h-15 text-2xl border-none m-1.5 w-10/14 p-2" onKeyUp={(e) => {
                        if (e.key === "Enter") {
                            AddTask();
                        }
                    }}
                    />
                    <button className=" font-mono text-3xl  h-15 rounded-xl  p-1 w-10/40  bg-purple-400 hover:bg-purple-700 " onClick={AddTask}>ADD</button>
                </div>
                <div>
                    <ol>
                        {Task.map((task, index) =>
                           <div className="">
                            <li key={index} className=" text-yellow-500 inline-block bg-slate-950 h-15 w-45 rounded-lg  p-5 m-2">{task}
                               
                            </li>
                             
                                <button className=" text-yellow-500 inline bg-slate-950 h-15 rounded-lg p-2 m-2" onClick={() => TaskDown(index + 1, index)}>Priority Down 🔽</button>
                                <button className=" text-yellow-500 inline bg-slate-950 h-15 rounded-lg  p-2 m-2" onClick={() => TaskUp(index - 1, index)}>Priority Up 🔼</button>
                                <button className="  text-yellow-500 inline bg-slate-950 h-15 rounded-lg p-2 m-2" onClick={() => RemoveTask(index)}>Remove</button>
                           </div>

                        )}

                    </ol>
                </div>
            </div>

        </div>
    );
}

export default MyComponent;