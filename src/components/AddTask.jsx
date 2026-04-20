import { useState } from "react";

function AddTask({ addTask }) {
    const [text, setText] = useState("");

    const handleAdd = () => {
        if (text.trim() === "") return;
        addTask(text);
        setText("");
    };

    return (
        <div className="add-task">
            <input 
            type="text"
            placeholder="Enter Task"
            value={text}
            onChange={(e) => setText(e.target.value)}
            />
            <button type="button" onClick={handleAdd}>Add</button>
        </div>
    );
}

export default AddTask;