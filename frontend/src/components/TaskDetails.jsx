import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";
import "./TaskDetails.css";

function TaskDetails() {
  const { id } = useParams();

  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const response = await api.get(`/tasks/${id}`);
        setTask(response.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchTask();
  }, [id]);

  return (
    <div className="dashboard">
      <Sidebar />

      <main className="dashboard-content">
        {loading ? (
          <p>Loading task...</p>
        ) : task ? (
          <div className="task-details">
            <div className="task-details-header">
              <h1>{task.title}</h1>
              <p>Review your task details and progress.</p>
            </div>

            <div className="task-details-card">
              <h2>Description</h2>

              <p className="task-details-description">
                {task.description || "No description provided."}
              </p>

              <div className="task-details-info">
                <p>Status: {task.status.replace("_", " ")}</p>
                <p>Priority: {task.priority}</p>
                <p>Category: {task.category}</p>
                <p>Estimated time: {task.estimated_minutes} min</p>
                <p>
                  Due date:{" "}
                  {task.due_date
                    ? new Date(task.due_date).toLocaleDateString("en-IN")
                    : "No due date"}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <p>Task not found</p>
        )}
      </main>
    </div>
  );
}

export default TaskDetails;
