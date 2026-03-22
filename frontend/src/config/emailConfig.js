import {
  Inbox,
  Star,
  Send,
  FileText,
  Trash2,
  Info,
} from "lucide-react";

export const emailMenuItems = [
  {
    label: "Inbox",
    icon: Inbox,
    count: 56,
    highlight: true,
  },
  {
    label: "Starred",
    icon: Star,
    count: 46,
  },
  {
    label: "Sent",
    icon: Send,
    count: 14,
  },
  {
    label: "Drafts",
    icon: FileText,
    count: 12,
  },
  {
    label: "Deleted",
    icon: Trash2,
    count: 8,
  },
  {
    label: "Spam",
    icon: Info,
    count: 0,
  },
];
