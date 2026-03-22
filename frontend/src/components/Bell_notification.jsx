import React, { useState, useEffect, useRef } from "react";
import { Bell, Clock, X } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { updateTask } from "../redux/features/taskSlice";
import { updateTicket } from "../redux/features/ticketSlice";
import { useNavigate } from "react-router-dom";
import useSound from "use-sound";
import beepSound from "../assets/beep.mp3";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import socket from "../../config/Socket_io_Client";

dayjs.extend(relativeTime);

export default function Bell_notification({ allocatedTask, ticket }) {

  const user = useSelector((state) => state.auth.user);
  const userId = user?.id;
  const dispatch = useDispatch();
  const navigate = useNavigate();

  /* 🔊 SOUND (STABLE) */
  const playRef = useRef(null);
  const [playSound] = useSound(beepSound, {
    volume: 0.6,
    interrupt: true,
  });

  useEffect(() => {
    playRef.current = playSound;
  }, [playSound]);

  /* 🔓 Resume audio after browser suspension */
  useEffect(() => {
    const resumeAudio = () => {
      if (window.Howler?.ctx?.state === "suspended") {
        window.Howler.ctx.resume();
      }
    };

    window.addEventListener("click", resumeAudio);
    return () => window.removeEventListener("click", resumeAudio);
  }, []);

  const [tasks, setTasks] = useState([]);
  const [tickets, setTickets] = useState([]);

  
  const totalNotifications = tasks.length + tickets.length;

  /* ---------- TASKS ---------- */
  useEffect(() => {
    if (Array.isArray(allocatedTask) ) {
      setTasks(allocatedTask.filter((task) => task.isRead === false));
    }
    if(Array.isArray(ticket)){

      setTickets(ticket)
      
    }
  }, [allocatedTask, ticket]);

  /* ---------- SOCKET ---------- */
  useEffect(() => {
    if (!userId) return;

    socket.emit("notification", userId);

    const handleTicket = (data) => {
      console.log("receiving ticket", data);
      setTickets((prev) => [data, ...prev]);
      playRef.current?.(); // ✅ always works
    };

    socket.off("receive-ticket");
    socket.on("receive-ticket", handleTicket);

    return () => {
      socket.off("receive-ticket", handleTicket);
    };
  }, [userId]);

  /* ---------- CLEAR FUNCTIONS ---------- */
  const clearTask = (id) => {
    dispatch(updateTask({ id, update: { isRead: true } }));
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const clearTicket = (id) => {
      dispatch(updateTicket({ ticketId:id, update: { isRead: true } }));
    setTickets((prev) => prev.filter((t) => t.id !== id));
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

      <DropdownMenuContent
        align="end"
        className="max-w-lg p-0 rounded-lg shadow-lg bg-white text-black"
      >
        <div className="p-4 font-semibold border-b">Notifications</div>

        {totalNotifications > 0 ? (
          <ScrollArea className="max-h-80">
            {/* -------- TASK NOTIFICATIONS -------- */}
            {tasks.map((notif) => (
              <div
                key={notif.id}
                className="flex items-start justify-between gap-3 p-4 hover:bg-gray-50"
                onClick={() => navigate(`/alloted_task`)}
              >
                <div className="flex gap-3">
                  <Avatar>
                    <AvatarImage src={notif?.createdBy?.details?.userImage || notif.createdBy?.details?.imageKitImage} />
                    <AvatarFallback>
                      {notif?.createdBy?.details?.name}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm">
                      <span className="font-semibold text-blue-500">
                        {notif?.createdBy?.details?.name}
                      </span>{" "}
                      ({notif?.createdBy?.details?.role})
                    </p>
                    <p className="text-sm">{notif.title}</p>
                    <div className="flex items-center text-xs text-gray-500 mt-1">
                      <Clock size={12} className="mr-1" />
                      {dayjs(notif.createdAt).format(
                        "MMM D, YYYY h:mm A"
                      )}
                    </div>
                  </div>
                </div>
                <X
                  onClick={() => clearTask(notif.id)}
                  size={18}
                  className="bg-red-500 text-white rounded-full cursor-pointer"
                />
              </div>
            ))}

            <Separator />

            {/* -------- TICKET NOTIFICATIONS -------- */}
            {[...tickets].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).map((ticket) => (
              <div
                key={ticket.id}
                onClick={() => navigate(`/support/${ticket.id}`)}
                className="flex items-start justify-between gap-3 p-4 hover:bg-gray-50 cursor-pointer"
              >
                <div className="flex gap-3">
                  <Avatar>
                    <AvatarImage src={  ticket?.user?.details?.imageKitImage || ticket?.image} />
                    <AvatarFallback>
                      {ticket.createdBy?.[0]}
                    </AvatarFallback>
                  </Avatar> 
                  <div>
                    <p className="text-sm font-semibold text-blue-500">
                      {  ticket.company?.companyName || ticket.company} (Ticket)
                    </p>
                    <p className="text-sm">{ticket.subject}</p>
                    <div className="flex items-center text-xs text-gray-500 mt-1">
                      <Clock size={12} className="mr-1" />
                      {dayjs(ticket.createdAt).format(
                        "MMM D, YYYY h:mm A"
                      )}
                    </div>
                  </div>
                </div>

                <X
                  onClick={(e) => {
                    e.stopPropagation();
                    clearTicket(ticket.id);
                  }}
                  size={18}
                  className="bg-red-500 text-white rounded-full cursor-pointer"
                />
              </div>
            ))}
          </ScrollArea>
        ) : (
          <div className="text-center text-sm text-gray-500 py-4 px-4">
            No notifications found
          </div>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
