import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import Button from '../../components/ui/Button';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  
 const handleLogin = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);

  try {
    const res = await axios.post('http://localhost:3000/auth/login', { 
      email, 
      password 
    });

    console.log('Response:', res.data);

    // اصلاح شده برای Interceptor
    const token = res.data.data?.access_token || res.data.access_token;

    if (token) {
      localStorage.setItem('token', token);
      alert('ورود با موفقیت انجام شد!');
      navigate('/dashboard');
    } else {
      alert('توکن دریافت نشد');
    }
  } catch (err: any) {
    console.error(err.response?.data || err);
    alert(err.response?.data?.message || 'ایمیل یا رمز عبور اشتباه است');
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-bold text-center mb-8">ورود به حساب</h2>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <input
            type="email"
            placeholder="ایمیل"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-4 border rounded-xl focus:outline-none focus:border-blue-500"
            required
          />
          <input
            type="password"
            placeholder="رمز عبور"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-4 border rounded-xl focus:outline-none focus:border-blue-500"
            required
          />
          
          <Button type="submit" className="w-full py-4 text-lg" disabled={loading}>
            {loading ? 'در حال ورود...' : 'ورود'}
          </Button>
        </form>

        <p className="text-center mt-6">
          حساب ندارید؟ <Link to="/register" className="text-blue-600">ثبت‌نام کنید</Link>
        </p>
      </div>
    </div>
  );
};


export default Login;