import React, { useState, useEffect } from 'react';
import { Send, MessageSquare } from 'lucide-react';
import axios from 'axios';
import { io } from 'socket.io-client';

const CommunicationPage = () => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [socket, setSocket] = useState(null);

  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const fetchMessages = async () => {
    try {
      const res = await axios.get('http://localhost:3000/messages');
      setMessages(res.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchMessages();

    const socketIo = io('http://localhost:3000');
    setSocket(socketIo);

    socketIo.on('receive_message', (data) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => {
      socketIo.disconnect();
    };
  }, []);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const msgData = {
      sender: user.name || 'Anonymous User',
      senderRole: user.role || 'User',
      text: newMessage,
      channel: 'General'
    };

    try {
      const res = await axios.post('http://localhost:3000/messages', msgData);
      if (socket) {
        socket.emit('send_message', res.data);
      } else {
        setMessages((prev) => [...prev, res.data]);
      }
      setNewMessage('');
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-white border border-slate-200 p-6 space-y-4 shadow-sm">
        <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-cyan-600" />
              <span>Exhibitor & Admin Live Communication Hub</span>
            </h2>
            <p className="text-xs text-slate-500">Message event organizers or collaborate with neighboring booth exhibitors in real-time</p>
          </div>
          <span className="text-xs text-emerald-700 font-bold">● Real-Time Sync Active</span>
        </div>

        <div className="h-96 overflow-y-auto p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 custom-scrollbar">
          {messages.length === 0 && (
            <p className="text-center text-xs text-slate-400 py-12">No messages sent yet. Send a message to start the channel!</p>
          )}

          {messages.map((msg, idx) => {
            const isSelf = msg.sender === user.name;
            return (
              <div
                key={msg._id || idx}
                className={`max-w-md p-3.5 rounded-2xl text-xs space-y-1 ${
                  isSelf
                    ? 'ml-auto bg-gradient-to-r from-cyan-500 to-blue-600 text-white'
                    : 'mr-auto bg-white border border-slate-200 text-slate-800 shadow-xs'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] opacity-80 mb-1 font-bold">
                  <span>{msg.sender} ({msg.senderRole || 'User'})</span>
                  <span>{msg.createdAt ? new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Just now'}</span>
                </div>
                <p>{msg.text}</p>
              </div>
            );
          })}
        </div>

        <form onSubmit={handleSendMessage} className="flex gap-3">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type your message to organizers or exhibitors..."
            className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
          />
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-bold shadow-md shadow-cyan-500/20 flex items-center gap-2"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Send</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default CommunicationPage;
