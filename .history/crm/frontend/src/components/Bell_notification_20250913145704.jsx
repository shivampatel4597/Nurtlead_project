import React, { useState, useEffect } from "react";
import { Bell, Clock, X } from "lucide-react";
import { io } from "socket.io-client";
import { useSelector, useDispatch } from "react-redux";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { updateTask } from "../redux/features/taskSlice";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

dayjs.extend(relativeTime);

const socket = io(`${import.meta.env.VITE_API_BASE_URL}`, {
  withCredentials: true,
});

export default function Bell_notification({ allocatedTask }) {
  const User_Auth = useSelector((state) => state.auth.user);
  const userId = User_Auth.id;

  const [tasks, setTasks] = useState([]);
  const [calendarEves, setCalendarEves] = useState([]);
  const [tickets, setTickets] = useState([]);
  const dispatch = useDispatch();

  const totalNotifications = tasks.length + calendarEves.length + tickets.length;

  // Filter unread tasks initially
  useEffect(() => {
    setTasks(allocatedTask.filter((task) => task.isRead === false));
  }, [allocatedTask]);

  // Socket listeners
  useEffect(() => {
    if (!userId) return;

    socket.emit("notification", userId);

    socket.on("receive-notification", (data) => {
      setTasks((prev) => [...prev, data]);
    });

    socket.on("calendarNotification", (data) => {
      setCalendarEves((prev) => [...prev, data]);
    });

    socket.on("receive-ticket", (data, callback) => {
      console.log("receiving ticket", data);
      setTickets((prev) => [...prev, data]);
      if (callback) callback({ received: true });
    });

    // CLEANUP function for useEffect
    return () => {
      socket.off("receive-notification");
      socket.off("calendarNotification");
      socket.off("receive-ticket");
    };
  }, [userId]);

  const clearTask = (id) => {
    dispatch(updateTask({ id, update: { isRead: true } }));
    setTasks((prev) => prev.filter((task) => task._id !== id));
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="relative bg-blue-500 text-white hover:bg-blue-500/60 p-2 rounded-md cursor-pointer">
          <Bell size={20} />
          {totalNotifications > 0 && (
            <span className="absolute top-0 right-0 inline-flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs text-white">
              {totalNotifications}
            </span>
          )}
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="max-w-lg p-0 rounded-lg shadow-lg bg-white text-black">
        <div className="p-4 font-semibold border-b">Notifications</div>

        {totalNotifications > 0 ? (
          <ScrollArea className="max-h-80">
            {tasks.map((notif, index) => (
              <div key={`task-${index}`} className="flex items-start justify-between gap-3 p-4 hover:bg-gray-50">
                <div className="flex gap-3">
                  <Avatar>
                    <AvatarImage src={notif.image} alt={notif.createdByName} />
                    <AvatarFallback>{notif.createdByName?.[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm">
                      <span className="font-semibold text-blue-500">{notif.createdByName}</span> ({notif.createdByRole})
                    </p>
                    <p className="text-sm">{notif.title}</p>
                    <div className="flex items-center text-xs text-gray-500 mt-1">
                      <Clock size={12} className="mr-1" />
                      {notif.createdAt ? dayjs(notif.createdAt).format("MMM D, YYYY h:mm A") : "No time info"}
                    </div>
                  </div>
                </div>
                <X onClick={() => clearTask(notif._id)} size={20} className="bg-red-500 text-white rounded-full cursor-pointer" />
              </div>
            ))}

            <Separator />

            {calendarEves.map((event, index) => (
              <div key={`calendar-${index}`} className="flex gap-3 p-4 hover:bg-gray-50">
                <Avatar>
                  <AvatarFallback>📅</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-semibold text-purple-500">Calendar Event</p>
                  <p className="text-sm text-gray-800">{event.title}</p>
                  <div className="flex items-center text-xs text-gray-500 mt-1">
                    <Clock size={12} className="mr-1" />
                    {dayjs(event.date).fromNow()}
                  </div>
                </div>
              </div>
            ))}

       {tickets.map((ticket, index) => (
   <div
      key={`ticket-${index}`}
      className="flex items-start gap-3 p-4 rounded-xl border hover:bg-gray-50 transition"
    >
      {/* Avatar */}
      <Avatar className="h-10 w-10">
        {ticket.image ? (
          <AvatarImage src={ticket.image} alt={ticket.title} />
        ) : (
          <AvatarFallback className="bg-purple-100 text-purple-600">
            🎫
          </AvatarFallback>
        )}
      </Avatar>

      {/* Content */}
      <div className="flex-1 flex flex-col">
        {/* Name + Role + Close Button */}
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-blue-600">
            {ticket.name}{" "}
            <span className="text-gray-500 font-normal">({ticket.role})</span>
          </p>
          <button className="text-red-500 hover:text-red-600">
            <X size={18} />
          </button>
        </div>

        {/* Title */}
        <p className="text-sm text-gray-800">{ticket.title}</p>

        {/* Timestamp */}
        <div className="flex items-center text-xs text-gray-500 mt-1">
          <Clock size={12} className="mr-1" />
          {ticket.createdAt
            ? dayjs(ticket.createdAt).format("MMM D, YYYY h:mm A")
            : "No time info"}
        </div>
      </div>
    </div>
))}

          </ScrollArea>
        ) : (
          <div className="text-center text-sm text-gray-500 py-4 px-4">No notifications found</div>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
