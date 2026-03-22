import React, { useEffect, useState, useRef } from "react";
import socket from "../../config/Socket_io_Client";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  fetchTicketChat,
  fetchTicket,
  updateTicket,
} from "../redux/features/ticketSlice";
import { toast } from "react-toastify";
import { format } from "date-fns";

const Ticket_ChatPage = () => {
  const { id: ticketId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();




  const hasReopened = useRef(false);
  const initialStatus = useRef(null);

  const tickets = useSelector((state) => state.ticket.tickets || []);
  const chatMessages = useSelector((state) => state.ticket.ticketChats || []);
  const user = useSelector((state) => state.auth.user);
  // console.log(user)

  const openTicket = tickets.find(
    (ticket) => String(ticket.id) === String(ticketId)
  );

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const messagesEndRef = useRef(null);


  // change status
useEffect(() => {
  if (!ticketId || !openTicket) return;

  // store initial status ONCE
  if (initialStatus.current === null) {
    initialStatus.current = openTicket.status;
  }

  // run only once
  if (hasReopened.current) return;

  // reopen ONLY if ticket was already closed when page opened
  if (
    initialStatus.current === "CLOSED" ||
    initialStatus.current === "RESOLVED"
  ) {
    hasReopened.current = true;
    dispatch(updateTicket({ update: {status:"OPEN"}, ticketId }));
  }
}, [ticketId, openTicket, dispatch]);


  /* ---------------- JOIN ROOM & LISTEN ---------------- */
  useEffect(() => {
    if (!ticketId) return;

    // dispatch(fetchTicket());
    dispatch(fetchTicketChat(ticketId));

    socket.emit("ticket_chat_room", ticketId);

    socket.on("newMessage", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      socket.emit("leave_ticket_room", ticketId);
      socket.off("newMessage");
    };
  }, [ticketId, dispatch]);

  /* ---------------- LOAD DB CHATS ---------------- */
  useEffect(() => {
    setMessages(chatMessages);
  }, [chatMessages]);

  /* ---------------- AUTO SCROLL ---------------- */
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  /* ---------------- SEND MESSAGE ---------------- */
  const handleSend = () => {
    if (!message.trim()) return;

    socket.emit("chatMessage", {
      ticketId,
      senderId: user.id,
      message,
    });

    setMessage("");
  };

  /* ---------------- CHANGE TICKET STATUS ---------------- */
  const changeTicketStatus = async (status) => {
    const result = await dispatch(
      updateTicket({ update: {status}, ticketId })
    );
    console.log(result)
    if (updateTicket.fulfilled.match(result)) {
      toast.success(result.payload?.message);
      navigate('/support_ticket')
    } else {
      toast.error(result.payload?.message);
    }
  };

  /* ---------------- UI ---------------- */
  return (
    <div className="flex flex-col md:flex-row gap-6 mt-5 h-[calc(100vh-100px)]">
      {/* CHAT SECTION */}
      <div className="flex flex-col flex-1 bg-white border rounded-lg shadow-md">
        {/* HEADER */}
        <div className="p-4 border-b">
          <button
            onClick={() => navigate("/support_ticket")}
            className="text-blue-500 text-sm hover:underline"
          >
            ← Back to Tickets
          </button>
          <h2 className="text-xl font-bold mt-2">
            {openTicket?.title || "Ticket Chat"}
          </h2>
        </div>

        {/* MESSAGES */}
        <div className="flex-1 overflow-y-auto p-20 space-y-4 bg-gray-50">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-500">
              <p className="text-lg font-semibold">No messages yet</p>
              <p className="text-sm">Start the conversation below!</p>
            </div>
          ) : (
            messages.map((msg, idx) => {
              const isMe = msg.senderId === user.id;

              return (
                <div
                  key={idx}
                  className={`flex flex-col ${isMe ? "items-end" : "items-start"
                    }`}
                >
                  {/* Header: Name + Time */}
                  <div
                    className={`flex items-center gap-2 mb-1 text-xs text-gray-500 ${isMe ? "flex-row-reverse" : ""
                      }`}
                  >
                    <img
                      src={
                        msg.sender?.details?.imageKitImage ||
                        "/default-avatar.png"
                      }
                      alt={msg.sender?.details?.name}
                      className="w-6 h-6 rounded-full"
                    />

                    <span className="font-medium text-gray-700">
                      {msg.sender?.details?.name}
                    </span>

                    <span>•</span>

                    <span>
                      {msg.createdAt &&
                        format(new Date(msg.createdAt), "hh:mm a")}
                    </span>
                  </div>

                  {/* Message Bubble */}
                  <div
                    className={`max-w-[65%] px-4 py-3 rounded-2xl text-sm shadow-sm ${isMe
                        ? "bg-white text-gray-800 border border-gray-200"
                        : "bg-white text-gray-800 border border-gray-200"
                      }`}
                  >
                    <div className="break-words leading-relaxed">
                      {msg.message}
                    </div>
                  </div>
                </div>
              );
            })

          )}
          <div ref={messagesEndRef} />
        </div>


        {/* INPUT */}
        <div className="p-3 border-t flex gap-2">
          <input
            type="text"
            placeholder="Type a message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            className="flex-1 px-4 py-2 rounded-full bg-gray-100 focus:outline-none"
          />
          <button
            onClick={handleSend}
            className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-full text-white"
          >
            Send
          </button>
        </div>
      </div>

      {/* TICKET INFO */}
      <div className="w-full md:w-72 bg-white border rounded-lg shadow-md p-4 space-y-4">
        <button
          onClick={() => changeTicketStatus("RESOLVED")}
          className="w-full border border-green-500 text-green-600 py-2 rounded-lg hover:bg-green-50 cursor-pointer"
        >
          ✅ Mark as resolved
        </button>

        <button
          onClick={() => changeTicketStatus("CLOSED")}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 cursor-pointer"
        >
          Close the ticket
        </button>

        <div className="bg-gray-50 border rounded-lg p-4 text-sm space-y-2">
          <div className="flex justify-between">
            <span>ID</span>
            <span className="font-medium">{openTicket?.ticketNo}</span>
          </div>
          <div className="flex justify-between">
            <span>Status</span>
            <span className="font-semibold">{openTicket?.status}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Ticket_ChatPage;
