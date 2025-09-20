import { Link, useNavigate } from "react-router-dom";

const Header = () => {
  const user = localStorage.getItem('user');
  const navigate = useNavigate();
  const handleLogout = ()=>{
    localStorage.removeItem('user');
    navigate('/login');
  }
  return (
    <header className="bg-purple-400 p-4 mb-4">
      <div className="max-w-4xl mx-auto flex justify-between items-center">
        <div className="text-xl font-bold"><Link to="/tasks">Task Management Syatem</Link></div>
        <nav className="flex gap-3 items-center">
          <Link to="/tasks" className="px-3 py-1 border rounded">Tasks</Link>
          <Link to="/tasks/new" className="px-3 py-1 border rounded">New Task</Link>
          {user ? <button onClick={handleLogout} className="px-3 py-1 border rounded">Logout</button> : <Link to="/login" className="px-3 py-1 border rounded">Login</Link>}
        </nav>
      </div>
    </header>
  );
};

export default Header;