import React, { useState } from "react";
import { ListGroup, Button, Form } from "react-bootstrap";

function TaskItem({ task, deleteTask, toggleDone, editTask }) {
    const [isEditing, setIsEditing] = useState(false);
    const [newText, setNewText] = useState(task.text);

    const handleEdit = () => {
        if (isEditing && newText.trim()) {
        editTask(task.id, newText);
        }
        setIsEditing(!isEditing);
    };

    return (
        <ListGroup.Item
            className="d-flex justify-content-between align-items-center"
        >
        <div
            onClick={() => toggleDone(task.id)}
            style={{
                textDecoration: task.done ? "line-through" : "none",
                cursor: "pointer",
                flexGrow: 1,
            }}
        >
            {isEditing ? (
            <Form.Control
                type="text"
                size="sm"
                value={newText}
                onChange={(e) => setNewText(e.target.value)}
            />
                ) : (
            task.text
            )}
        </div>
        <div className="ms-2">
            <Button
                size="sm"
                variant="outline-success"
                onClick={() => toggleDone(task.id)}
                className="me-1"
            >
            <i className="fas fa-check"></i>
            </Button>
            <Button
                size="sm"
                variant="outline-warning"
                onClick={handleEdit}
                className="me-1"
            >
            <i className="fas fa-edit"></i>
            </Button>
            <Button
                size="sm"
                variant="outline-danger"
                onClick={() => deleteTask(task.id)}
            >
            <i className="fas fa-trash"></i>
            </Button>
        </div>
        </ListGroup.Item>
    );
}

export default TaskItem;
