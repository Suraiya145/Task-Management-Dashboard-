function TaskItem( { task, toggleTask, deleteTask } ) {
    return(
        <div className="task-item">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
            />
            <span
                onClick={() => toggleTask(task.id)}
              style={{
                textDecoration: task.completed ? 
              "line-through" : "none",
                 cursor:"pointer"
                }}
              >
                {task.text}
            </span>
            
            <button onClick={() => deleteTask(task.id)}>Delete</button>
        </div>
    );
}

export default TaskItem;