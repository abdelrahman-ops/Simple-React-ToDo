import React, { useState } from "react";
import { Form, Button, InputGroup } from "react-bootstrap";

function TaskForm({ addTask }) {
    const [text, setText] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        addTask(text);
        setText("");
    };

    return (
        <Form onSubmit={handleSubmit} className="mb-3">
        <InputGroup>
            <Form.Control
                type="text"
                placeholder="Add new task..."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <Button type="submit" variant="primary">
            <i className="fas fa-plus"></i>
            </Button>
        </InputGroup>
        </Form>
    );
}

export default TaskForm;
