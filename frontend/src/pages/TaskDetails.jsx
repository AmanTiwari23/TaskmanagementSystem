import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import API from "../api";

const TaskDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [updating, setUpdating] = useState(false);

  const fetchTask = async () => {
    try {
      const res = await API.get(`/tasks/${id}`);
      setTask(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTask();
  }, [id]);

  const handleDelete = async () => {
  if (window.confirm("Are you sure you want to delete this task?")) {
    try {
      console.log('Attempting to delete task:', id); 
      const response = await API.delete(`/tasks/${id}`);
      console.log('Delete successful:', response.data);
      navigate('/tasks');
    } catch (err) {
      console.error('Delete failed:', err);
      console.error('Error status:', err.response?.status);
      console.error('Error message:', err.response?.data?.message);
      
      
      if (err.response?.status === 403) {
        alert('Permission denied: You can only delete tasks you created');
      } else {
        alert('Failed to delete task: ' + (err.response?.data?.message || err.message));
      }
    }
  }
};

  const updateField = async (changes) => {
    setUpdating(true);
    try {
      await API.put(`/tasks/${id}`, changes);
      await fetchTask();
    } catch (err) {
      console.error(err);
    } finally {
      setUpdating(false);
    }
  };

  if (!task) return <div className="p-4">Loading...</div>;

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h2 className="text-2xl font-semibold mb-2">{task.title}</h2>
      <p className="mb-2">{task.description}</p>
      <p className="mb-2">Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No due date'}</p>
      <p className="mb-2">Priority: <strong>{task.priority}</strong></p>
      <p className="mb-2">Status: <strong>{task.status}</strong></p>

      <div className="flex gap-2 mt-4">
        <Link to={`/tasks/edit/${task._id}`} className="bg-blue-500 text-white px-4 py-2 rounded">Edit</Link>
        <button onClick={() => updateField({ status: task.status === 'completed' ? 'pending' : 'completed' })} className="bg-yellow-500 text-white px-4 py-2 rounded">
          {updating ? 'Updating...' : task.status === 'completed' ? 'Mark as Pending' : 'Mark as Completed'}
        </button>
        <select value={task.priority} onChange={(e)=>updateField({priority: e.target.value})} className="p-2 border rounded">
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <Link to="/tasks" className="px-4 py-2 border rounded">Back</Link>
        <button
          onClick={handleDelete}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskDetails;