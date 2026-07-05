import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import Button from '../../components/ui/Button';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post('http://localhost:3000/auth/register', form);
      alert('ثبت‌نام با موفقیت انجام شد!');
      navigate('/login');
    } catch (err) {
      alert('ثبت‌نام ناموفق بود');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-bold text-center mb-8">ثبت‌نام</h2>
        
        <form onSubmit={handleRegister} className="space-y-6">
          <input type="text" placeholder="نام" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} className="w-full p-4 border rounded-xl" required />
          <input type="email" placeholder="ایمیل" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} className="w-full p-4 border rounded-xl" required />
          <input type="password" placeholder="رمز عبور" value={form.password} onChange={(e) => setForm({...form, password: e.target.value})} className="w-full p-4 border rounded-xl" required />
          
          <Button type="submit" className="w-full py-4 text-lg" disabled={loading}>
            {loading ? 'در حال ثبت‌نام...' : 'ثبت‌نام'}
          </Button>
        </form>

        <p className="text-center mt-6">
          حساب دارید؟ <Link to="/login" className="text-blue-600">ورود</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;