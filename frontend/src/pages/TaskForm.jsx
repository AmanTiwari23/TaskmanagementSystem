import { useState, useEffect } from "react";
import API from "../api";
import { useNavigate, useParams } from "react-router-dom";

const TaskForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [form, setForm] = useState({
    title: "",
    description: "",
    dueDate: "",
    priority: "low",
    status: "pending",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) {
      // edit mode - fetch task
      API.get(`/tasks/${id}`).then((res) => {
        const t = res.data;
        setForm({
          title: t.title || "",
          description: t.description || "",
          dueDate: t.dueDate ? new Date(t.dueDate).toISOString().slice(0,10) : "",
          priority: t.priority || "low",
          status: t.status || "pending",
        });
      }).catch(err=>console.error(err));
    }
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (id) {
        await API.put(`/tasks/${id}`, form);
      } else {
        await API.post('/tasks', form);
      }
      navigate('/tasks');
    } catch (err) {
      console.error(err);
      alert('There was an error. Check console.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-4">
      <h2 className="text-2xl font-semibold mb-4">{id ? 'Edit Task' : 'Create Task'}</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Title"
          required
          className="w-full p-2 border rounded"
        />
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Description"
          className="w-full p-2 border rounded"
        />
        <label className="block">
          Due date
          <input
            name="dueDate"
            value={form.dueDate}
            onChange={handleChange}
            type="date"
            className="w-full p-2 border rounded mt-1"
          />
        </label>
        <label className="block">
          Priority
          <select name="priority" value={form.priority} onChange={handleChange} className="w-full p-2 border rounded mt-1">
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>
        <label className="block">
          Status
          <select name="status" value={form.status} onChange={handleChange} className="w-full p-2 border rounded mt-1">
            <option value="pending">Pending</option>
            <option value="in-progress">In-Progress</option>
            <option value="completed">Completed</option>
          </select>
        </label>
        <button disabled={loading} className="bg-green-500 text-white px-4 py-2 rounded w-full">
          {loading ? 'Saving...' : id ? 'Update Task' : 'Create Task'}
        </button>
      </form>
    </div>
  );
};

export default TaskForm;