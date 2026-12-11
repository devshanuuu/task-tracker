import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import Sidebar from "./Sidebar";
import "./AddTask.css";

function AddTask() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    priority: "",
    energy_level: "focus",
    estimated_time: "",
    time_unit: "minutes",
    due_date: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    setError("");

    try {
      await api.post("/tasks", formData);
      navigate("/tasks");
    } catch (error) {
      setError(error.response?.data?.message || "Failed to create task");
    } finally {
      setLoading(false); // Reset loading state after the request is complete
    }
  };

  return (
    <div className="dashboard">
      <Sidebar />

      <main className="dashboard-content add-task-content">
        <button className="back-to-tasks" onClick={() => navigate("/tasks")}>
          ← Back to Tasks
        </button>

        <div className="add-task-header">
          <h1>Add New Task</h1>
          <p>Fill in the details to create a new task.</p>
        </div>

        <div className="add-task-card">
          <form className="add-task-form" onSubmit={handleSubmit}>
            {error && <p className="form-error">{error}</p>}
            <div className="form-group">
              <label htmlFor="title">Task Title*</label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g. Complete project documentation"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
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
                  value={formData.category}
                  onChange={handleChange}
                  placeholder="e.g. Work, Personal"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="priority">Priority *</label>
                <select
                  id="priority"
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled>
                    Select priority
                  </option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="energy_level">Energy Level *</label>
                <select
                  id="energy_level"
                  name="energy_level"
                  value={formData.energy_level}
                  onChange={handleChange}
                  required
                >
                  <option value="low">Low Energy</option>
                  <option value="focus">Focus Mode</option>
                  <option value="high">High Energy</option>
                </select>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="estimated_time">Estimated Time *</label>

                  <div className="estimated-time-input">
                    <input
                      type="number"
                      id="estimated_time"
                      name="estimated_time"
                      value={formData.estimated_time}
                      onChange={handleChange}
                      min="1"
                      placeholder="e.g. 30"
                      required
                    />

                    <select
                      name="time_unit"
                      value={formData.time_unit}
                      onChange={handleChange}
                    >
                      <option value="minutes">Minutes</option>
                      <option value="hours">Hours</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="due_date">Due Date</label>
                  <input
                    type="date"
                    id="due_date"
                    name="due_date"
                    value={formData.due_date}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
            <div className="form-actions">
              <button
                type="submit"
                className="create-task-btn"
                disabled={loading}
              >
                {loading ? "Creating..." : "Create Task"}
              </button>

              <button
                type="button"
                className="cancel-task-btn"
                onClick={() => navigate("/tasks")}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

export default AddTask;
