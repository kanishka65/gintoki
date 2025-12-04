import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';

export default function PostTask() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [price, setPrice] = useState(20);
  const [category, setCategory] = useState('');
  const [lat, setLat] = useState(null);
  const [lng, setLng] = useState(null);
  const [photos, setPhotos] = useState([]);
  const [photoPreviews, setPhotoPreviews] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isRemote, setIsRemote] = useState(false);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [subtasks, setSubtasks] = useState([]);
  const [currentSubtask, setCurrentSubtask] = useState('');

  const handleAddSubtask = (e) => {
    e.preventDefault();
    if (!currentSubtask.trim()) return;
    setSubtasks([...subtasks, currentSubtask.trim()]);
    setCurrentSubtask('');
  };

  const removeSubtask = (index) => {
    const newSubtasks = [...subtasks];
    newSubtasks.splice(index, 1);
    setSubtasks(newSubtasks);
  };

  const handlePhotoChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length + photos.length > 5) {
      alert('Max 5 photos allowed');
      return;
    }

    setPhotos([...photos, ...files]);

    // Create previews
    const newPreviews = files.map(file => URL.createObjectURL(file));
    setPhotoPreviews([...photoPreviews, ...newPreviews]);
  };

  const removePhoto = (index) => {
    const newPhotos = [...photos];
    newPhotos.splice(index, 1);
    setPhotos(newPhotos);

    const newPreviews = [...photoPreviews];
    newPreviews.splice(index, 1);
    setPhotoPreviews(newPreviews);
  };


  async function handleSubmit(e) {
    e.preventDefault();
    if (!title || !desc || !price) {
      alert('Please fill all fields');
      return;
    }

    try {
      setLoading(true);
      const uid = localStorage.getItem('uid') || 'test-uid';

      // Get location for local tasks
      let taskLat = lat;
      let taskLng = lng;

      if (!isRemote) {
        // Try to get user's current location
        if (!taskLat || !taskLng) {
          try {
            const position = await new Promise((resolve, reject) => {
              navigator.geolocation.getCurrentPosition(resolve, reject, {
                timeout: 3000,
                enableHighAccuracy: false
              });
            });
            taskLat = position.coords.latitude;
            taskLng = position.coords.longitude;
          } catch (geoError) {
            // Use default location (Pune) if geolocation fails or is denied
            console.log('Using default location (Pune)');
            taskLat = 18.5204;
            taskLng = 73.8567;
          }
        }
      }

      // Upload photos first if any
      let photoUrls = [];
      if (photos.length > 0) {
        setUploading(true);
        const formData = new FormData();
        photos.forEach(photo => formData.append('photos', photo));

        const uploadRes = await API.post('/tasks/upload', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        photoUrls = uploadRes.data.urls;
        setUploading(false);
      }

      // Prepare task data
      const taskData = {
        title,
        description: desc,
        price,
        category,
        uid,
        photos: photoUrls,
        isRemote,
        isAnonymous,
        subtasks
      };

      // Only include coordinates for local tasks
      if (!isRemote) {
        taskData.lat = taskLat;
        taskData.lng = taskLng;
      }

      await API.post('/tasks', taskData);

      alert('✅ Task posted successfully!');
      navigate('/feed');
    } catch (err) {
      console.error(err);
      alert('❌ Error posting task. Please try again.');
      setUploading(false);
    } finally {
      setLoading(false);
    }
  }


  return (
    <div className="min-h-screen bg-gray-900 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10 fade-in">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Post a <span className="text-primary">New Task</span>
          </h1>
          <p className="text-white/70 text-lg">Get help from your community</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="glass p-8 rounded-2xl shadow-medium fade-in">
          {/* Title */}
          <div className="mb-6">
            <label className="block text-white font-semibold mb-2 text-lg">Task Title</label>
            <input
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="e.g., Help moving furniture"
              className="w-full bg-gray-800 text-white border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary transition"
              required
            />
          </div>

          {/* Description */}
          <div className="mb-6">
            <label className="block text-white font-semibold mb-2 text-lg">Description</label>
            <textarea
              value={desc}
              onChange={e => setDesc(e.target.value)}
              placeholder="Provide details about what help you need..."
              rows={4}
              className="w-full bg-gray-800 text-white border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary transition resize-none"
              required
            />
          </div>

          {/* Subtasks / Checklist */}
          <div className="mb-6">
            <label className="block text-white font-semibold mb-2 text-lg">Checklist (Optional)</label>
            <div className="flex gap-2 mb-2">
              <input
                value={currentSubtask}
                onChange={e => setCurrentSubtask(e.target.value)}
                placeholder="Add a subtask (e.g., Pickup book)"
                className="flex-1 bg-gray-800 text-white border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary transition"
                onKeyDown={(e) => e.key === 'Enter' && handleAddSubtask(e)}
              />
              <button
                type="button"
                onClick={handleAddSubtask}
                className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-xl transition"
              >
                Add
              </button>
            </div>

            {subtasks.length > 0 && (
              <ul className="space-y-2 mt-2">
                {subtasks.map((task, index) => (
                  <li key={index} className="flex items-center justify-between bg-gray-800/50 px-4 py-2 rounded-lg border border-gray-700">
                    <span className="text-white/90">{task}</span>
                    <button
                      type="button"
                      onClick={() => removeSubtask(index)}
                      className="text-red-400 hover:text-red-300"
                    >
                      ×
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Photos */}
          <div className="mb-6">
            <label className="block text-white font-semibold mb-2 text-lg">Photos (Optional)</label>
            <div className="grid grid-cols-3 gap-4 mb-4">
              {photoPreviews.map((preview, index) => (
                <div key={index} className="relative aspect-square rounded-xl overflow-hidden border border-gray-700 group">
                  <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removePhoto(index)}
                    className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                  >
                    ×
                  </button>
                </div>
              ))}
              {photos.length < 5 && (
                <label className="aspect-square rounded-xl border-2 border-dashed border-gray-700 hover:border-primary flex flex-col items-center justify-center cursor-pointer transition bg-gray-800/50 hover:bg-gray-800">
                  <span className="text-2xl mb-1">📷</span>
                  <span className="text-xs text-white/50">Add Photo</span>
                  <input type="file" accept="image/*" multiple onChange={handlePhotoChange} className="hidden" />
                </label>
              )}
            </div>
          </div>

          {/* Options: Remote & Anonymous */}
          <div className="mb-6 space-y-3">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="isRemote"
                checked={isRemote}
                onChange={e => setIsRemote(e.target.checked)}
                className="w-5 h-5 text-primary rounded focus:ring-primary bg-gray-800 border-gray-700"
              />
              <label htmlFor="isRemote" className="ml-3 text-white font-medium text-lg cursor-pointer">
                This is a Remote Job 🌍
              </label>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="isAnonymous"
                checked={isAnonymous}
                onChange={e => setIsAnonymous(e.target.checked)}
                className="w-5 h-5 text-primary rounded focus:ring-primary bg-gray-800 border-gray-700"
              />
              <label htmlFor="isAnonymous" className="ml-3 text-white font-medium text-lg cursor-pointer">
                Post Anonymously 🕵️
              </label>
            </div>
          </div>

          {/* Category */}
          <div className="mb-6">
            <label className="block text-white font-semibold mb-2 text-lg">Category</label>
            <select
              value={category}
              onChange={e => setCategory(e.target.value)}
              className="w-full bg-gray-800 text-white border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary transition"
            >
              <option value="">Select a category</option>
              <option value="Moving">Moving & Delivery</option>
              <option value="Cleaning">Cleaning</option>
              <option value="Repair">Repair & Maintenance</option>
              <option value="Shopping">Shopping & Errands</option>
              <option value="Tech">Tech Support</option>
              <option value="Education">Education & Tutoring</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Price */}
          <div className="mb-8">
            <label className="block text-white font-semibold mb-2 text-lg">
              Payment <span className="text-accent-coral">(Credits)</span>
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 text-xl">₹</span>
              <input
                type="number"
                value={price}
                onChange={e => setPrice(e.target.value)}
                min="10"
                className="w-full bg-gray-800 text-white border border-gray-700 rounded-xl pl-10 pr-4 py-3 text-xl font-bold focus:outline-none focus:ring-2 focus:ring-primary transition"
                required
              />
            </div>
            <p className="text-white/50 text-sm mt-2">Minimum: ₹10</p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading || uploading}
            className="w-full px-6 py-4 bg-primary hover:bg-primary-dark text-white font-bold text-lg rounded-xl transition-all duration-200 hover:shadow-soft disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {uploading ? 'Uploading Photos...' : loading ? 'Posting...' : (
              <>
                <span>🚀</span> Post Task
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
