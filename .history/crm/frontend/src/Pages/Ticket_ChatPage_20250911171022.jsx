import React, { useEffect, useState, useRef } from 'react';
import { io } from 'socket.io-client';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchTicketChat } from '../redux/features/ticketSlice';
import { fetchTicket } from '../redux/features/ticketSlice';
import { updateTicket } from '../redux/features/ticketSlice';
import { Navigate } from 'react-router-dom';
import {toast} from 'react-toastify'
import socket from "../../config/Socket_io_Client"
import { format } from 'date-fns';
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
  console.log(chatMessages)
  const user_Info = useSelector((state) => state.auth.user);
  console.log(user_Info)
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
      avatar:user_Info.imageKit,
      sentAt: new Date(),
    };

    socket.emit('chatMessage', newMsg);
    setMessages((prev) => [...prev, newMsg]);
    setMessage('');
  };

  return (
    <>
   <div className="flex flex-col md:flex-row gap-6 mt-5 h-[calc(100vh-100px)]">
  {/* Chat Section */}
  <div className="flex flex-col flex-1 bg-white border rounded-lg shadow-md">
    {/* Header */}
    <div className="p-4 border-b">
      <button
        onClick={() => navigate('/support')}
        className="text-blue-500 text-sm hover:underline"
      >
        ← Back to Tickets
      </button>
      <h2 className="text-xl font-bold mt-2">{openTicket?.title}</h2>
    </div>

    {/* Messages */}
    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
      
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
          console.log("check msg", msg)
          const isCurrentUser = msg.name === currentUser;
          return (
            <div
              key={idx}
              className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'}`}
            >
       
 {/* Avatar for other users */}
      {/* {!isCurrentUser && (
       
      )} */}
     
              <div
                className={`relative max-w-xs md:max-w-md p-3 rounded-2xl text-sm shadow-md ${
                  isCurrentUser
                    ? 'bg-blue-500 text-white rounded-br-none'
                    : 'bg-gray-200 text-black rounded-bl-none'
                }`}
              >
                <div className='flex items-center gap-3 '>
                             <img
          src={msg.image}
          alt={msg.name}
          className="w-8 h-8 rounded-full"
        />
         <div className="text-l opacity-80 mb-1">
                  {msg.name} 
                </div>
                  </div>
       
               
                <div className='P-2'>{msg.chatMessage}</div>
                <div className='flex items-center justify-end text-xs opacity-80 '>
   
                 {format(new Date(msg.sentAt), "hh:mm a")}
                  </div>
             
              </div>
   
            </div>
          );
        })
      )}
      <div ref={messagesEndRef} />
    </div>

    {/* Input */}
    <div className="p-3 border-t flex gap-2 bg-white">
      <input
        type="text"
        placeholder="Type a message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        className="flex-1 px-4 py-2 rounded-full bg-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        onClick={handleSend}
        className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-full text-white font-medium"
      >
        Send
      </button>
    </div>
  </div>

  {/* Ticket Info Section */}
  <div className="w-full md:w-72 bg-white border rounded-lg shadow-md p-4 space-y-4">
    {/* Actions */}
    <div className="space-y-2">
      <button
        onClick={() => changeTicket_Status('Resolved', ticketId)}
        className="w-full border border-green-500 text-green-600 font-semibold py-2 rounded-lg hover:bg-green-50"
      >
        ✅ Mark as resolved
      </button>
      <button
        onClick={() => changeTicket_Status('Closed', ticketId)}
        className="w-full bg-blue-600 text-white font-medium py-2 rounded-lg hover:bg-blue-700"
      >
        Close the ticket
      </button>
    </div>

    {/* Ticket Info */}
    <div className="bg-gray-50 border rounded-lg p-4 text-sm space-y-2">
      <div className="flex justify-between">
        <span className="text-gray-500">ID</span>
        <span className="font-medium">{openTicket?.ticketNo}</span>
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
        <span className="font-medium">
          {openTicket?.createdAt &&
            new Date(openTicket.createdAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'short',
              day: '2-digit',
            })}
        </span>
      </div>
    </div>
  </div>
</div>

  
    </>
  )}

export default Ticket_ChatPage;
