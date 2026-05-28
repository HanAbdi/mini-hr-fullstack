import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../store/useAuthStore';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  
  const navigate = useNavigate(); 
  const setToken = useAuthStore((state) => state.setToken); 

  const handleLogin = async (e) => {
    e.preventDefault(); 
    setErrorMsg(''); 

    try {
      const response = await axios.post('http://localhost:3000/api/auth/login', {
        email,
        password
      });

      setToken(response.data.token);
      navigate('/dashboard');
    } catch (error) {
      console.error("Misteri terpecahkan! Error aslinya adalah:", error);
      setErrorMsg(error.response?.data?.message || 'Terjadi kesalahan saat login.');
    }
  };

  return (
    // Background abu-abu terang, menggunakan Flexbox untuk menaruh form tepat di tengah layar
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4 font-sans">
      
      {/* Kotak Card Login */}
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        
        {/* Judul & Deskripsi */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800"> Portal Admin</h2>
          <p className="text-sm text-gray-500 mt-2">Silakan masuk menggunakan akun admin Anda.</p>
        </div>
        
        {/* Kotak Error (Muncul kalau gagal login) */}
        {errorMsg && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg font-medium text-center">
            {errorMsg}
          </div>
        )}

        {/* Form Login */}
        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email Akses</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
              placeholder="xyz@gmail.com"
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Kata Sandi</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
              placeholder="••••••••"
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>
          
          <button 
            type="submit" 
            className="w-full mt-2 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors shadow-sm focus:ring-4 focus:ring-blue-200"
          >
            Masuk
          </button>
        </form>
        
      </div>
    </div>
  );
};

export default Login;