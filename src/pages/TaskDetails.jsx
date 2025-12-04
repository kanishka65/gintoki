import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../services/api';

export default function TaskDetails() {
  const { id } = useParams();
  const [task, setTask] = useState(null);

  useEffect(() => {
    API.get(`/tasks/${id}`).then(r => setTask(r.data.task)).catch(console.error);
  }, [id]);

  async function acceptTask() {
    const uid = localStorage.getItem('uid') || 'test-uid';
    try {
      const r = await API.post(`/tasks/${id}/accept`, { accepterUid: uid });
      alert('Accepted');
    } catch (err) {
      console.error(err); alert('err');
    }
  }

  if (!task) return <div>Loading...</div>;
  return (
    <div className="p-4 rounded bg-white dark:bg-gray-800 shadow">
      <div className="flex justify-between items-start">
        <h2 className="text-xl font-semibold text-white">{task.title}</h2>
        {task.isAnonymous && (
          <span className="bg-gray-700 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
            🕵️ Anonymous
          </span>
        )}
      </div>

      <div className="mt-2 text-gray-300">{task.description}</div>

      {/* Subtasks / Checklist Display */}
      {task.subtasks && task.subtasks.length > 0 && (
        <div className="mt-4 bg-gray-700/30 p-3 rounded-lg">
          <h3 className="text-sm font-semibold text-white mb-2">Checklist & Value Breakdown</h3>
          <ul className="space-y-1">
            {task.subtasks.map((sub, idx) => (
              <li key={idx} className="flex justify-between text-sm text-gray-300 border-b border-gray-700/50 last:border-0 pb-1 last:pb-0">
                <span>{sub.title}</span>
                <span className="text-accent-coral font-mono">₹{sub.value}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-4 flex items-center justify-between">
        <div className="text-primary font-bold text-xl">₹{task.price}</div>
        {task.isLocationMasked && (
          <div className="text-xs text-gray-400 flex items-center gap-1">
            📍 Location Hidden (Within {task.radiusKm}km)
          </div>
        )}
      </div>

      <div className="mt-4 flex gap-2">
        <button onClick={acceptTask} className="px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg transition font-medium">
          Accept Task
        </button>
      </div>
    </div>
  );
}
