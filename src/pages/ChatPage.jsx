import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { socket } from '../services/socket';
import API from '../services/api';

export default function ChatPage(){
  const { id } = useParams(); // chat id
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  useEffect(()=> {
    socket.connect();
    socket.emit('join:task', id);
    socket.on('server:chat:message', (msg) => {
      setMessages(prev => [msg, ...prev]);
    });
    // load messages from API
    API.get(`/chats/${id}`).then(r=> setMessages(r.data.messages)).catch(()=>{});
    return ()=> {
      socket.off('server:chat:message');
      socket.disconnect();
    }
  }, [id]);

  function send() {
    const uid = localStorage.getItem('uid') || 'test-uid';
    socket.emit('client:chat:message', { chatId: id, senderId: uid, text });
    setText('');
  }

  return (
    <div>
      <div className="space-y-2">
        {messages.map(m => (
          <div key={m._id} className="p-2 rounded bg-white dark:bg-gray-800">
            <div className="text-sm">{m.text}</div>
            <div className="text-xs text-gray-500">{new Date(m.createdAt).toLocaleString()}</div>
          </div>
        ))}
      </div>
      <div className="mt-4">
        <input value={text} onChange={e=>setText(e.target.value)} className="w-full border rounded p-2" placeholder="Type..." />
        <button onClick={send} className="mt-2 px-3 py-2 bg-primary text-white rounded">Send</button>
      </div>
    </div>
  );
}
