import { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from '../../components/layout/Navbar';
import Button from '../../components/ui/Button';

const TaskList = () => {
  const [tasks, setTasks] = useState<any[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const token = localStorage.getItem('token');

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await axios.get('http://localhost:3000/tasks', {
        headers: { Authorization: `Bearer ${token}` }
      });

      console.log("📥 GET Response:", res.data);

      const taskData = res.data?.data?.data || res.data?.data || res.data || [];
      setTasks(Array.isArray(taskData) ? taskData : []);
    } catch (err: any) {
      console.error("Fetch Error:", err);
      setError('خطا در دریافت تسک‌ها');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchTasks();
  }, [token]);

  const createTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      alert("عنوان تسک را وارد کنید");
      return;
    }

    try {
      console.log("Sending task:", { title, description });
      const res = await axios.post('http://localhost:3000/tasks', 
        { title, description },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      console.log("📤 POST Response:", res.data);

      setTitle('');
      setDescription('');
      fetchTasks(); // بروزرسانی لیست
      alert("تسک با موفقیت اضافه شد!");
    } catch (err: any) {
      console.error("Create Error:", err.response?.data || err);
      alert("خطا در ایجاد تسک");
    }
  };

  return (
    <>
      <Navbar />
      <div className="max-w-4xl mx-auto p-8">
        <h1 className="text-4xl font-bold mb-8 text-center">مدیریت تسک‌های من</h1>

        {error && <p className="text-red-500 text-center mb-6">{error}</p>}

        {/* فرم ایجاد تسک */}
        <div className="bg-white p-8 rounded-3xl shadow-xl mb-10">
          <h2 className="text-2xl font-semibold mb-6">تسک جدید بساز</h2>
          <form onSubmit={createTask} className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder="عنوان تسک را بنویسید..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="flex-1 p-4 border border-gray-300 rounded-2xl focus:outline-none focus:border-blue-500 text-lg"
              required
            />
            <input
              type="text"
              placeholder="توضیحات (اختیاری)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="flex-1 p-4 border border-gray-300 rounded-2xl focus:outline-none focus:border-blue-500"
            />
            <Button type="submit" className="px-10 text-lg">اضافه کردن</Button>
          </form>
        </div>

        {/* لیست تسک‌ها */}
        {loading ? (
          <p className="text-center text-lg">در حال بارگذاری...</p>
        ) : tasks.length === 0 ? (
          <p className="text-center text-gray-500 text-xl py-12">هنوز تسکی ثبت نشده است</p>
        ) : (
          <div className="space-y-4">
            {tasks.map((task: any) => (
              <div key={task.id} className="bg-white p-6 rounded-3xl shadow">
                <h3 className="font-semibold text-2xl">{task.title}</h3>
                {task.description && <p className="text-gray-600 mt-2">{task.description}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default TaskList;