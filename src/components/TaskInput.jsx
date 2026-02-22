import React, { useState } from "react";

function TaskInput({ addTask }) {
  const [showInput, setShowInput] = useState(false);
  const [text, setText] = useState("");

  const handleSave = () => {
    if (!text.trim()) return;

    addTask(text);
    setText("");
    setShowInput(false);
  };

  const handleCancel = () => {
    setShowInput(false);
    setText("");
  };

  return (
    <div>
      {!showInput && (
        <button onClick={() => setShowInput(true)}>
          Add Task
        </button>
      )}

      {showInput && (
        <div>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter task..."
          />
          <br />
          <button onClick={handleSave}>Save</button>
          <button onClick={handleCancel}>Cancel</button>
        </div>
      )}
    </div>
  );
}

export default TaskInput;
