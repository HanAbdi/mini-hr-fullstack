import React, { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../store/useAuthStore';

const Dashboard = () => {
  const [employees, setEmployees] = useState([]);
  const [formData, setFormData] = useState({ name: '', position: '', department: '', status: 'Aktif' });
  const [editingId, setEditingId] = useState(null); 
  
  const token = useAuthStore((state) => state.token);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  const fetchEmployees = useCallback(async () => {
    try {
      const response = await axios.get('http://localhost:3000/api/employees', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setEmployees(response.data.data);
    } catch (error) {
      console.error('Gagal mengambil data:', error);
    }
  }, [token]);

  useEffect(() => {
    if (!token) {
      navigate('/');
      return;
    }
    fetchEmployees();
  }, [token, navigate, fetchEmployees]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:3000/api/employees/${editingId}`, formData, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } else {
        await axios.post('http://localhost:3000/api/employees', formData, {
          headers: { Authorization: `Bearer ${token}` }
        });
      }
      setFormData({ name: '', position: '', department: '', status: 'Aktif' });
      setEditingId(null); 
      fetchEmployees(); 
    } catch (error) {
      alert('Gagal menyimpan data!');
      console.error(error);
    }
  };

  const handleEditClick = (emp) => {
    setFormData({ name: emp.name, position: emp.position, department: emp.department, status: emp.status });
    setEditingId(emp.id);
  };

  const handleCancelEdit = () => {
    setFormData({ name: '', position: '', department: '', status: 'Aktif' });
    setEditingId(null);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm('Yakin ingin menghapus data ini?');
    if (!confirmDelete) return;
    try {
      await axios.delete(`http://localhost:3000/api/employees/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchEmployees();
    } catch (error) {
      alert('Gagal menghapus karyawan!');
      console.error(error);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Header Section */}
        <div className="flex justify-between items-center bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Dashboard</h2>
          </div>
          <button 
            onClick={handleLogout} 
            className="px-5 py-2.5 bg-red-50 text-red-600 hover:bg-red-100 font-semibold rounded-lg transition-colors border border-red-200"
          >
            Keluar Sistem
          </button>
        </div>

        {/* Form Section */}
        <div className={`p-6 rounded-xl shadow-sm border transition-all duration-300 ${editingId ? 'bg-amber-50 border-amber-200' : 'bg-white border-gray-100'}`}>
          <h3 className="text-lg font-semibold mb-4 text-gray-800">
            {editingId ? ' Edit Data Karyawan' : ' Tambah Karyawan Baru'}
          </h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <input 
              type="text" placeholder="Nama Lengkap" required value={formData.name} 
              onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
              className="col-span-1 md:col-span-1 p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" 
            />
            <input 
              type="text" placeholder="Posisi" required value={formData.position} 
              onChange={(e) => setFormData({ ...formData, position: e.target.value })} 
              className="col-span-1 md:col-span-1 p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all" 
            />
            <input 
              type="text" placeholder="Departemen" required value={formData.department} 
              onChange={(e) => setFormData({ ...formData, department: e.target.value })} 
              className="col-span-1 md:col-span-1 p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all" 
            />
            <select 
              value={formData.status} 
              onChange={(e) => setFormData({ ...formData, status: e.target.value })} 
              className="col-span-1 md:col-span-1 p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white transition-all"
            >
              <option value="Aktif">Aktif</option>
              <option value="Non-Aktif">Non-Aktif</option>
            </select>
            
            <div className="col-span-1 md:col-span-1 flex gap-2">
              <button 
                type="submit" 
                className={`flex-1 py-2.5 font-semibold text-white rounded-lg transition-colors shadow-sm ${editingId ? 'bg-amber-500 hover:bg-amber-600' : 'bg-blue-600 hover:bg-blue-700'}`}
              >
                {editingId ? 'Simpan' : 'Tambah'}
              </button>
              {editingId && (
                <button 
                  type="button" onClick={handleCancelEdit} 
                  className="px-4 py-2.5 bg-gray-500 hover:bg-gray-600 text-white font-semibold rounded-lg transition-colors shadow-sm"
                >
                  Batal
                </button>
              )}
            </div>
          </form>
        </div>
        
        {/* Table Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="p-4 text-sm font-semibold text-gray-600 uppercase tracking-wider">Nama</th>
                  <th className="p-4 text-sm font-semibold text-gray-600 uppercase tracking-wider">Posisi</th>
                  <th className="p-4 text-sm font-semibold text-gray-600 uppercase tracking-wider">Departemen</th>
                  <th className="p-4 text-sm font-semibold text-gray-600 uppercase tracking-wider">Status</th>
                  <th className="p-4 text-sm font-semibold text-gray-600 uppercase tracking-wider text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {employees.length > 0 ? (
                  employees.map((emp) => (
                    <tr key={emp.id} className={`hover:bg-gray-50 transition-colors ${editingId === emp.id ? 'bg-amber-50/50' : ''}`}>
                      <td className="p-4 text-gray-800 font-medium">{emp.name}</td>
                      <td className="p-4 text-gray-600">{emp.position}</td>
                      <td className="p-4 text-gray-600">{emp.department}</td>
                      <td className="p-4">
                        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${emp.status === 'Aktif' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          {emp.status}
                        </span>
                      </td>
                      <td className="p-4 flex justify-center gap-2">
                        <button 
                          onClick={() => handleEditClick(emp)} 
                          className="px-3 py-1.5 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 font-medium rounded-md transition-colors"
                        >
                          Edit
                        </button>
                        <button 
                          onClick={() => handleDelete(emp.id)} 
                          className="px-3 py-1.5 bg-red-50 text-red-600 hover:bg-red-100 font-medium rounded-md transition-colors"
                        >
                          Hapus
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="p-8 text-center text-gray-500">
                      Belum ada karyawan terdaftar. Mulai tambahkan data di atas!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;