import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav className="bg-blue-600 text-white p-5 shadow">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <Link to="/dashboard" className="text-3xl font-bold">Task Manager</Link>
        
        <div className="flex items-center gap-8">
          <Link to="/dashboard" className="hover:underline text-lg">تسک‌ها</Link>
          <button 
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 px-6 py-2 rounded-xl text-lg"
          >
            خروج
          </button>
        </div>
      </div>
    </nav>
  );
}