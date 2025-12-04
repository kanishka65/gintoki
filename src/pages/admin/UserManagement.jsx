import React, { useEffect, useState } from 'react';
import API from '../../services/api';

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await API.get('/admin/users');
      setUsers(res.data.users);
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleBan = async (userId) => {
    try {
      await API.post(`/admin/users/${userId}/ban`);
      // Update local state
      setUsers(users.map(u => u._id === userId ? { ...u, banned: !u.banned } : u));
    } catch (error) {
      console.error('Error banning user:', error);
      alert('Failed to update user status');
    }
  };

  if (loading) return <div className="text-white">Loading users...</div>;

  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-6">User Management</h2>

      <div className="glass rounded-xl overflow-hidden">
        <table className="w-full text-left text-white">
          <thead className="bg-gray-800/50 text-white/60 uppercase text-sm">
            <tr>
              <th className="p-4">User</th>
              <th className="p-4">Role</th>
              <th className="p-4">Credits</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {users.map((user) => (
              <tr key={user._id} className="hover:bg-white/5 transition">
                <td className="p-4">
                  <div className="font-medium">{user.name || 'Unknown'}</div>
                  <div className="text-sm text-white/50">{user.email || user.uid}</div>
                </td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${user.role === 'admin' ? 'bg-purple-500/20 text-purple-400' : 'bg-blue-500/20 text-blue-400'
                    }`}>
                    {user.role.toUpperCase()}
                  </span>
                </td>
                <td className="p-4 font-mono text-accent-coral">
                  ₹{user.credits}
                </td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${user.banned ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'
                    }`}>
                    {user.banned ? 'BANNED' : 'ACTIVE'}
                  </span>
                </td>
                <td className="p-4">
                  <button
                    onClick={() => toggleBan(user._id)}
                    className={`px-3 py-1 rounded text-sm font-medium transition ${user.banned
                        ? 'bg-green-600 hover:bg-green-500 text-white'
                        : 'bg-red-600 hover:bg-red-500 text-white'
                      }`}
                  >
                    {user.banned ? 'Unban' : 'Ban'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
