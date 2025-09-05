import React, { useEffect, useState, useRef } from 'react';
import { io } from 'socket.io-client';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchTicketChat } from '../redux/features/ticketSlice';
import { fetchTicket } from '../redux/features/ticketSlice';
import { updateTicket } from '../redux/features/ticketSlice';
import { Navigate } from 'react-router-dom';
import {toast} from 'react-toastify'
import socket from '../../config/socket';
// const socket = io(`${import.meta.env.VITE_API_BASE_URL}`, {
//   withCredentials: true,
// });

const Ticket_ChatPage = () => {
  const { id } = useParams();
  console.log(id)
  const dispatch = useDispatch();
  const tickets = useSelector((state) => state.ticket.tickets);
  console.log(tickets)
  const chatMessages = useSelector((state) => state.ticket.ticketChats);
  const user_Info = useSelector((state) => state.auth.user);
  const openTicket = tickets.find((ticket) => ticket._id === id);
  console.log(openTicket)
  console.log(chatMessages)
  const navigate = useNavigate()

  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const messagesEndRef = useRef(null);

  const ticketId = id;
  const currentUser = user_Info?.name || 'User';

  useEffect(() => {
    if (ticketId) {
        dispatch(fetchTicket())
      dispatch(fetchTicketChat(ticketId));
      socket.emit('joinRoom', ticketId);
    }

    socket.on('newMessage', (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      socket.off('newMessage');
    };
  }, [ticketId]);

useEffect(() => {
  setMessages(chatMessages || []);
}, [chatMessages]);


  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

// change status
const changeTicket_Status = async (status, ticketId)=>{
 
const result = await dispatch(updateTicket({update:status, ticketId}))
if(updateTicket.fulfilled.match(result)){
   toast.success(result.payload?.message)
}else{
    toast.error(result.payload?.message)
}
}

  const handleSend = () => {
    if (!message.trim()) return;

    const newMsg = {
      ticketId,
      chatMessage: message,
      sender: user_Info.id,
      name: user_Info.name,
      role: user_Info.role,
      sentAt: new Date(),
    };

    socket.emit('chatMessage', newMsg);
    setMessages((prev) => [...prev, newMsg]);
    setMessage('');
  };

  return (
    <>
    <div className='flex flex-col md:flex-row items-start  mt-5'>

        {/* left side */}
          <div className="w-full md:w-3xl  p-4 bg-gray-50  rounded-lg shadow-lg text-black">
      <button onClick={()=> navigate('/support')} className="text-blue-400 text-sm mb-2 hover:underline cursor-pointer">&larr; Back to Tickets</button>
      <h2 className="text-2xl font-bold mb-4">{openTicket?.title}</h2>

      <div className="bg-gray-50  h-[400px] overflow-y-auto p-4 rounded-md space-y-4 shadow-inner">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-gray-500 h-full">
            <img
              src="https://cdn-icons-png.flaticon.com/512/4076/4076549.png"
              alt="No messages"
              className="w-20 h-20 mb-4 opacity-60"
            />
            <p className="text-lg font-semibold">No messages yet</p>
            <p className="text-sm">Start the conversation below!</p>
          </div>
        ) : (
          messages.map((msg, idx) => {
            const isCurrentUser = msg.name === currentUser;
            return (
              <div
                key={idx}
                className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs sm:max-w-sm md:max-w-md rounded-lg p-3 text-sm ${
                    isCurrentUser ? 'bg-blue-600 text-white' : 'bg-purple-500 text-white'
                  }`}
                >
                  <div className="font-medium text-xs mb-1 ">
                    {msg.name} • {new Date(msg.sentAt).toLocaleTimeString('en-US', {

  year: 'numeric',
  month: 'numeric',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',

  hour12: true
})}
                  </div>
                  <div>{msg.chatMessage}</div>
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="mt-4 flex items-center gap-2">
        <input
          type="text"
          placeholder="Type your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          className="flex-1 px-4 py-2 rounded-md bg-gray-50 border-1 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
        />
        <button
          onClick={handleSend}
          className="bg-blue-500 border-1  hover:bg-blue-700 px-4 py-2 rounded-md text-white font-medium"
        >
          Send
        </button>
      </div>
    </div>

        {/* right side */}


         <div className="max-w-sm mx-auto p-4 bg-gray-50 border-1 rounded-lg shadow border space-y-4 font-sans">
      {/* Action Buttons */}
      <div className="space-y-2">
        <button onClick={()=>changeTicket_Status("Resolved", ticketId)} className="w-full border border-green-500 text-green-600 font-semibold py-2 rounded-lg hover:bg-green-50 cursor-pointer">
          ✅ Mark as resolved
        </button>
        <button  onClick={()=>changeTicket_Status("Closed", ticketId)} className="w-full  text-white bg-blue-600 font-medium py-2 rounded-lg hover:bg-red-500 cursor-pointer">
          Close the ticket
        </button>
      </div>

      {/* Ticket Info */}
      <div className="bg-gray-50 border rounded-lg p-4 text-sm space-y-2">
        <div className="flex justify-between">
          <span className="text-gray-500">ID</span>
          <span className="font-medium text-black">{openTicket?.ticketNo}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Type</span>
          <span className="font-medium text-blue-600">{openTicket?.type}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Status</span>
          <span className="text-blue-600 font-semibold">{openTicket?.status}</span>
        </div>
      
        <div className="flex justify-between">
          <span className="text-gray-500">Created</span>
          <span className="text-black font-medium">{openTicket?.createdAt && new Date(openTicket.createdAt).toLocaleDateString('en-US', {
     year: 'numeric',
  month: 'short',
  day: '2-digit',
      })}</span>
        </div>
       
      </div>

     
    </div>
      
        
    </div>
  
    </>
  )}

export default Ticket_ChatPage;
