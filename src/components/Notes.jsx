import React, { useState } from "react";

const Notes = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [task, setTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    const copyTask = [...task];

    copyTask.push({ title, details });
    setTask(copyTask);
    setTitle("");
    setDetails("");
  };

  const deletTask = (i) => {
    const copyTask = [...task];

    copyTask.splice(i, 1);
    setTask(copyTask);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-700 via-gray-900 to-black  lg:flex ">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        action=""
        className="flex flex-col h-full lg:w-1/2 gap-10  p-10  "
      >
        <input
          className="border-2 rounded-xl w-full py-4 px-2 "
          type="text"
          placeholder="Name of the note..."
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />
        <textarea
          className="border-2 h-30 p-2 rounded-xl w-full  "
          name=""
          id=""
          placeholder="Add your notes..."
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
          }}
        ></textarea>

        <button className="border-2 py-2 px-10 active:bg-amber-400 rounded-3xl bg-white text-black ">
          Add Notes
        </button>
      </form>
      <div className="lg:w-1/2 h-full lg:border-l-1 overflow-x-hidden  flex flex-col items-start p-10 ">
        <h1 className="font-bold text-2xl text-center ">Your Notes</h1>
        <div className="flex flex-wrap w-full overflow-auto gap-5 mt-10 p-10 ">
          {task.map((e, i) => (
            <div
              key={i}
              className="h-52 w-42 bg-white text-black rounded-3xl p-4"
            >
              <h1 className="text-xl font-bold">{e.title}</h1>
              <p className="">{e.details}</p>
              <button
                onClick={() => {
                  deletTask(i);
                }}
                className="border-2 py-2 px-10 active:bg-amber-400 rounded-3xl bg-red-500 text-black"
              >
                delet
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Notes;
