import { useEffect, useState } from "react";
import API from "../api";
import TaskCard from "../components/TaskCard";
import Pagination from "../components/Pagination";
import { Link } from "react-router-dom";

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchTasks = async () => {
    const res = await API.get(`/tasks?page=${page}`);
    setTasks(res.data.tasks);
    setTotalPages(res.data.totalPages);
  };

  useEffect(() => {
    fetchTasks();
  }, [page]);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Tasks</h2>
        <Link
          to="/tasks/new"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          + New Task
        </Link>
      </div>
      <div className="grid gap-4">
        {tasks.map((task) => (
          <TaskCard key={task._id} task={task} />
        ))}
      </div>
      <Pagination page={page} totalPages={totalPages} setPage={setPage} />
    </div>
  );
};

export default TaskList;