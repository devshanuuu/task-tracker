import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import "./AddTask.css";

function AddTask() {
  const navigate = useNavigate();

  return (
    <div className="dashboard">
      <Sidebar />

      <main>
        <button className="back-to-tasks" onClick={() => navigate("/tasks")}>
          ← Back to Tasks
        </button>

        <div className="add-task-header">
          <h1>Add New Task</h1>
          <p>Fill in the details to create a new task.</p>
        </div>

        <div className="add-task-card">
          <form className="add-task-from">
            <div className="form-group">
              <label htmlFor="title">Task Title*</label>
              <input
                type="text"
                id="title"
                name="title"
                placeholder="e.g. Complete project documentation"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                rows="4"
                placeholder="Describe your task"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="category">Category *</label>
                <input
                  type="text"
                  id="category"
                  name="category"
                  placeholder="e.g. Work, Personal"
                  required
                />
              </div>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

export default AddTask;
