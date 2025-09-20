import { Link } from "react-router-dom";
import API from "../api";
import { useState } from "react";

const TaskCard = ({ task, onUpdated }) => {
  const [localTask, setLocalTask] = useState(task);
  const [saving, setSaving] = useState(false);

  const priorityColors = {
    high: "bg-red-100",
    medium: "bg-yellow-100",
    low: "bg-green-100",
  };

  const toggleComplete = async () => {
    setSaving(true);
    try {
      const newStatus = localTask.status === 'completed' ? 'pending' : 'completed';
      await API.put(`/tasks/${localTask._id}`, { status: newStatus });
      setLocalTask({...localTask, status: newStatus});
      if (onUpdated) onUpdated();
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const changePriority = async (e) => {
    const p = e.target.value;
    setSaving(true);
    try {
      await API.put(`/tasks/${localTask._id}`, { priority: p });
      setLocalTask({...localTask, priority: p});
      if (onUpdated) onUpdated();
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className={`p-4 rounded shadow ${priorityColors[localTask.priority] || ""}`}>
      <div className="flex justify-between items-start">
        <div>
          <Link to={`/tasks/${localTask._id}`} className="font-semibold text-lg">
            {localTask.title}
          </Link>
          <div className="text-sm">{localTask.description && localTask.description.slice(0,100)}</div>
        </div>
        <div className="text-sm text-right">
          <div>{new Date(localTask.createdAt).toLocaleDateString()}</div>
          <div className="mt-2">Status: <strong>{localTask.status}</strong></div>
        </div>
      </div>
      <div className="flex gap-2 mt-3">
        <button onClick={toggleComplete} disabled={saving} className="px-3 py-1 border rounded">
          {localTask.status === 'completed' ? 'Undo' : 'Complete'}
        </button>
        <select value={localTask.priority} onChange={changePriority} className="p-1 border rounded">
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <Link to={`/tasks/edit/${localTask._id}`} className="px-3 py-1 bg-blue-500 text-white rounded">Edit</Link>
      </div>
    </div>
  );
};

export default TaskCard;