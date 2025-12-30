"use client"

import { createContext, useContext, useState } from "react"

// Create context for managing messages and notifications
const MessageContext = createContext()

// Initial dummy messages data
const INITIAL_MESSAGES = [
  {
    id: 1,
    from: "john.doe@school.com",
    subject: "Request for Grade Review",
    message:
      "Hello, I would like to request a review of my grade for the Mathematics exam. I believe there might be an error in the calculation.",
    timestamp: new Date("2024-01-15T10:30:00"),
    status: "pending",
    isRead: false,
    replies: [],
  },
  {
    id: 2,
    from: "sarah.smith@school.com",
    subject: "Permission for Field Trip",
    message:
      "Dear Admin, I am writing to request permission for our class to attend the Science Museum field trip next month.",
    timestamp: new Date("2024-01-14T14:20:00"),
    status: "pending",
    isRead: false,
    replies: [],
  },
  {
    id: 3,
    from: "mike.johnson@school.com",
    subject: "Equipment Request",
    message:
      "We need additional laboratory equipment for the upcoming chemistry experiments. Please approve the budget.",
    timestamp: new Date("2024-01-13T09:15:00"),
    status: "approved",
    isRead: true,
    replies: [
      {
        id: 1,
        message: "Your request has been approved. The equipment will arrive next week.",
        timestamp: new Date("2024-01-13T15:30:00"),
        isAdmin: true,
      },
    ],
  },
  {
    id: 4,
    from: "emma.wilson@school.com",
    subject: "Leave Application",
    message: "I need to take leave from January 20-25 for personal reasons. Please approve my leave application.",
    timestamp: new Date("2024-01-12T11:45:00"),
    status: "declined",
    isRead: true,
    replies: [
      {
        id: 1,
        message: "Unfortunately, we cannot approve leave during examination period. Please reschedule.",
        timestamp: new Date("2024-01-12T16:20:00"),
        isAdmin: true,
      },
    ],
  },
]

export function MessageProvider({ children }) {
  const [messages, setMessages] = useState(INITIAL_MESSAGES)
  const [unreadCount, setUnreadCount] = useState(INITIAL_MESSAGES.filter((msg) => !msg.isRead).length)

  // Add new message
  const addMessage = (messageData) => {
    const newMessage = {
      id: messages.length + 1,
      from: messageData.from || "user@school.com",
      subject: messageData.subject,
      message: messageData.message,
      timestamp: new Date(),
      status: "pending",
      isRead: false,
      replies: [],
    }

    setMessages((prev) => [newMessage, ...prev])
    setUnreadCount((prev) => prev + 1)
    return newMessage
  }

  // Mark message as read
  const markAsRead = (messageId) => {
    setMessages((prev) => prev.map((msg) => (msg.id === messageId ? { ...msg, isRead: true } : msg)))
    setUnreadCount((prev) => Math.max(0, prev - 1))
  }

  // Update message status (approve/decline)
  const updateMessageStatus = (messageId, status) => {
    setMessages((prev) => prev.map((msg) => (msg.id === messageId ? { ...msg, status } : msg)))
  }

  // Add reply to message
  const addReply = (messageId, replyText) => {
    const newReply = {
      id: Date.now(),
      message: replyText,
      timestamp: new Date(),
      isAdmin: true,
    }

    setMessages((prev) =>
      prev.map((msg) => (msg.id === messageId ? { ...msg, replies: [...msg.replies, newReply] } : msg)),
    )
  }

  const value = {
    messages,
    unreadCount,
    addMessage,
    markAsRead,
    updateMessageStatus,
    addReply,
  }

  return <MessageContext.Provider value={value}>{children}</MessageContext.Provider>
}

// Custom hook to use message context
export function useMessages() {
  const context = useContext(MessageContext)
  if (!context) {
    throw new Error("useMessages must be used within MessageProvider")
  }
  return context
}
