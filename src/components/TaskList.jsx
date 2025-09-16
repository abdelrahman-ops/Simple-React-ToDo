import React from "react";
import ListGroup from "react-bootstrap/ListGroup";
import TaskItem from "./TaskItem";

function TaskList({ tasks, deleteTask, toggleDone, editTask }) {
    return (
        <ListGroup>
        {tasks.length === 0 && (
            <p className="text-muted text-center">No tasks yet</p>
        )}
        {tasks.map((task) => (
            <TaskItem
                key={task.id}
                task={task}
                deleteTask={deleteTask}
                toggleDone={toggleDone}
                editTask={editTask}
            />
        ))}
        </ListGroup>
    );
}

export default TaskList;
