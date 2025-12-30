"use client"

import { useState } from "react"
import Box from "@mui/material/Box"
import Paper from "@mui/material/Paper"
import Typography from "@mui/material/Typography"
import TextField from "@mui/material/TextField"
import Button from "@mui/material/Button"
import List from "@mui/material/List"
import ListItem from "@mui/material/ListItem"
import ListItemButton from "@mui/material/ListItemButton"
import Divider from "@mui/material/Divider"
import Chip from "@mui/material/Chip"
import IconButton from "@mui/material/IconButton"
import Dialog from "@mui/material/Dialog"
import DialogTitle from "@mui/material/DialogTitle"
import DialogContent from "@mui/material/DialogContent"
import DialogActions from "@mui/material/DialogActions"
import SendIcon from "@mui/icons-material/Send"
import CloseIcon from "@mui/icons-material/Close"
import CheckCircleIcon from "@mui/icons-material/CheckCircle"
import CancelIcon from "@mui/icons-material/Cancel"
import ReplyIcon from "@mui/icons-material/Reply"
import MailOutlineIcon from "@mui/icons-material/MailOutline"
import ArrowBackIcon from "@mui/icons-material/ArrowBack"
import { useNavigate } from "react-router-dom"
import { useMessages } from "../context/MessageContext"
import Sidebar from "./Sidebar"
import Header from "./Header"

function ChatWithMe() {
  const navigate = useNavigate()
  const { messages, addMessage, markAsRead, updateMessageStatus, addReply } = useMessages()
  const [selectedMessage, setSelectedMessage] = useState(null)
  const [newMessageOpen, setNewMessageOpen] = useState(false)
  const [replyText, setReplyText] = useState("")
  const [mobileOpen, setMobileOpen] = useState(false)
  const [newMessageForm, setNewMessageForm] = useState({ subject: "", message: "", from: "" })

  const DRAWER_WIDTH = 250

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen)
  }

  const handleOpenMessage = (message) => {
    setSelectedMessage(message)
    if (!message.isRead) {
      markAsRead(message.id)
    }
  }

  const handleCloseMessage = () => {
    setSelectedMessage(null)
    setReplyText("")
  }

  const handleSendNewMessage = () => {
    if (newMessageForm.subject && newMessageForm.message) {
      addMessage(newMessageForm)
      setNewMessageForm({ subject: "", message: "", from: "" })
      setNewMessageOpen(false)
    }
  }

  const handleReply = () => {
    if (replyText.trim() && selectedMessage) {
      addReply(selectedMessage.id, replyText)
      setReplyText("")
    }
  }

  const handleApprove = () => {
    if (selectedMessage) {
      updateMessageStatus(selectedMessage.id, "approved")
      setSelectedMessage({ ...selectedMessage, status: "approved" })
    }
  }

  const handleDecline = () => {
    if (selectedMessage) {
      updateMessageStatus(selectedMessage.id, "declined")
      setSelectedMessage({ ...selectedMessage, status: "declined" })
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "approved":
        return "success"
      case "declined":
        return "error"
      default:
        return "warning"
    }
  }

  const formatTime = (timestamp) => {
    const date = new Date(timestamp)
    return date.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <Box sx={{ display: "flex", width: "100%" }}>
      <Sidebar mobileOpen={mobileOpen} handleDrawerToggle={handleDrawerToggle} drawerWidth={DRAWER_WIDTH} />

      <Box sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}>
        <Header onMenuClick={handleDrawerToggle} />

        <Box sx={{ p: { xs: 2, md: 3 }, flexGrow: 1, overflow: "hidden" }}>
          {/* Header Section */}
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              justifyContent: "space-between",
              alignItems: { xs: "flex-start", sm: "center" },
              mb: 3,
              gap: 2,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <IconButton onClick={() => navigate("/")} sx={{ color: "#6B7280" }}>
                <ArrowBackIcon />
              </IconButton>
              <Box>
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 700,
                    color: "#1F2937",
                    mb: 0.5,
                    fontSize: { xs: "1.5rem", md: "2.125rem" },
                  }}
                >
                  Messages
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: "#6B7280",
                    display: { xs: "none", sm: "block" },
                  }}
                >
                  Manage your communications and requests
                </Typography>
              </Box>
            </Box>
            <Button
              variant="contained"
              startIcon={<SendIcon />}
              onClick={() => setNewMessageOpen(true)}
              sx={{
                backgroundColor: "#2563EB",
                textTransform: "none",
                width: { xs: "100%", sm: "auto" },
                px: 3,
                "&:hover": {
                  backgroundColor: "#1D4ED8",
                },
              }}
            >
              New Message
            </Button>
          </Box>

          {/* Messages Layout */}
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              gap: 3,
              height: { xs: "auto", md: "calc(100vh - 250px)" },
            }}
          >
            {/* Messages List */}
            <Paper
              sx={{
                flex: 1,
                maxWidth: { xs: "100%", md: 400 },
                height: { xs: "400px", md: "auto" },
                overflow: "auto",
                borderRadius: 2,
              }}
            >
              <Box sx={{ p: 2, borderBottom: "1px solid #E5E7EB" }}>
                <Typography variant="h6" sx={{ fontWeight: 600, color: "#1F2937" }}>
                  Inbox ({messages.length})
                </Typography>
              </Box>
              <List sx={{ p: 0 }}>
                {messages.map((message, index) => (
                  <Box key={message.id}>
                    <ListItem disablePadding>
                      <ListItemButton
                        onClick={() => handleOpenMessage(message)}
                        selected={selectedMessage?.id === message.id}
                        sx={{
                          py: 2,
                          px: 2,
                          backgroundColor: !message.isRead ? "#F0F9FF" : "transparent",
                        }}
                      >
                        <Box sx={{ width: "100%" }}>
                          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
                            <Typography
                              variant="subtitle2"
                              sx={{
                                fontWeight: !message.isRead ? 700 : 500,
                                color: "#1F2937",
                                fontSize: { xs: "0.875rem", md: "1rem" },
                              }}
                            >
                              {message.from}
                            </Typography>
                            <Chip
                              label={message.status}
                              size="small"
                              color={getStatusColor(message.status)}
                              sx={{ height: 20, fontSize: "0.7rem" }}
                            />
                          </Box>
                          <Typography
                            variant="body2"
                            sx={{
                              fontWeight: !message.isRead ? 600 : 400,
                              color: "#374151",
                              mb: 0.5,
                            }}
                          >
                            {message.subject}
                          </Typography>
                          <Typography
                            variant="caption"
                            sx={{
                              color: "#6B7280",
                              display: "block",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {message.message}
                          </Typography>
                          <Typography variant="caption" sx={{ color: "#9CA3AF", mt: 0.5, display: "block" }}>
                            {formatTime(message.timestamp)}
                          </Typography>
                        </Box>
                      </ListItemButton>
                    </ListItem>
                    {index < messages.length - 1 && <Divider />}
                  </Box>
                ))}
              </List>
            </Paper>

            {/* Message Detail */}
            <Paper
              sx={{
                flex: 2,
                display: "flex",
                flexDirection: "column",
                borderRadius: 2,
                overflow: "hidden",
                minHeight: { xs: "500px", md: "auto" },
              }}
            >
              {selectedMessage ? (
                <>
                  {/* Message Header */}
                  <Box
                    sx={{
                      p: { xs: 2, md: 3 },
                      borderBottom: "1px solid #E5E7EB",
                      backgroundColor: "#F9FAFB",
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: { xs: "column", sm: "row" },
                        justifyContent: "space-between",
                        alignItems: { xs: "flex-start", sm: "start" },
                        mb: 2,
                        gap: 2,
                      }}
                    >
                      <Box>
                        <Typography
                          variant="h6"
                          sx={{
                            fontWeight: 600,
                            color: "#1F2937",
                            mb: 0.5,
                            fontSize: { xs: "1rem", md: "1.25rem" },
                          }}
                        >
                          {selectedMessage.subject}
                        </Typography>
                        <Typography variant="body2" sx={{ color: "#6B7280" }}>
                          From: {selectedMessage.from}
                        </Typography>
                        <Typography variant="caption" sx={{ color: "#9CA3AF" }}>
                          {formatTime(selectedMessage.timestamp)}
                        </Typography>
                      </Box>
                      <Chip
                        label={selectedMessage.status}
                        color={getStatusColor(selectedMessage.status)}
                        sx={{ fontWeight: 600 }}
                      />
                    </Box>

                    {/* Action Buttons */}
                    <Box
                      sx={{
                        display: "flex",
                        gap: 1,
                        flexWrap: "wrap",
                      }}
                    >
                      <Button
                        variant="outlined"
                        size="small"
                        startIcon={<ReplyIcon />}
                        sx={{
                          textTransform: "none",
                          flex: { xs: "1 1 100%", sm: "0 1 auto" },
                        }}
                      >
                        Reply
                      </Button>
                      {selectedMessage.status === "pending" && (
                        <>
                          <Button
                            variant="contained"
                            size="small"
                            startIcon={<CheckCircleIcon />}
                            color="success"
                            onClick={handleApprove}
                            sx={{
                              textTransform: "none",
                              flex: { xs: "1 1 calc(50% - 4px)", sm: "0 1 auto" },
                            }}
                          >
                            Approve
                          </Button>
                          <Button
                            variant="contained"
                            size="small"
                            startIcon={<CancelIcon />}
                            color="error"
                            onClick={handleDecline}
                            sx={{
                              textTransform: "none",
                              flex: { xs: "1 1 calc(50% - 4px)", sm: "0 1 auto" },
                            }}
                          >
                            Decline
                          </Button>
                        </>
                      )}
                    </Box>
                  </Box>

                  {/* Message Content */}
                  <Box
                    sx={{
                      flex: 1,
                      overflow: "auto",
                      p: { xs: 2, md: 3 },
                    }}
                  >
                    {/* Original Message */}
                    <Paper
                      sx={{
                        p: { xs: 2, md: 3 },
                        mb: 3,
                        backgroundColor: "#F9FAFB",
                      }}
                    >
                      <Typography
                        variant="body1"
                        sx={{
                          color: "#374151",
                          lineHeight: 1.6,
                          fontSize: { xs: "0.875rem", md: "1rem" },
                        }}
                      >
                        {selectedMessage.message}
                      </Typography>
                    </Paper>

                    {/* Replies */}
                    {selectedMessage.replies.map((reply) => (
                      <Paper
                        key={reply.id}
                        sx={{
                          p: { xs: 2, md: 3 },
                          mb: 2,
                          ml: reply.isAdmin ? 0 : { xs: 2, md: 6 },
                          mr: reply.isAdmin ? { xs: 2, md: 6 } : 0,
                          backgroundColor: reply.isAdmin ? "#EFF6FF" : "#F9FAFB",
                        }}
                      >
                        <Typography variant="caption" sx={{ color: "#6B7280", mb: 1, display: "block" }}>
                          {reply.isAdmin ? "Admin" : selectedMessage.from} • {formatTime(reply.timestamp)}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            color: "#374151",
                            fontSize: { xs: "0.875rem", md: "1rem" },
                          }}
                        >
                          {reply.message}
                        </Typography>
                      </Paper>
                    ))}
                  </Box>

                  {/* Reply Input */}
                  <Box
                    sx={{
                      p: { xs: 2, md: 3 },
                      borderTop: "1px solid #E5E7EB",
                      backgroundColor: "#F9FAFB",
                    }}
                  >
                    <TextField
                      fullWidth
                      multiline
                      rows={{ xs: 2, md: 3 }}
                      placeholder="Type your reply..."
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      sx={{ mb: 2, backgroundColor: "#FFFFFF" }}
                    />
                    <Button
                      variant="contained"
                      endIcon={<SendIcon />}
                      onClick={handleReply}
                      disabled={!replyText.trim()}
                      sx={{
                        backgroundColor: "#2563EB",
                        textTransform: "none",
                        width: { xs: "100%", sm: "auto" },
                        "&:hover": {
                          backgroundColor: "#1D4ED8",
                        },
                      }}
                    >
                      Send Reply
                    </Button>
                  </Box>
                </>
              ) : (
                // Empty State
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    height: "100%",
                    color: "#9CA3AF",
                    p: { xs: 2, md: 0 },
                  }}
                >
                  <MailOutlineIcon
                    sx={{
                      fontSize: { xs: 60, md: 80 },
                      mb: 2,
                    }}
                  />
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 500,
                      fontSize: { xs: "1rem", md: "1.25rem" },
                    }}
                  >
                    Select a message to view
                  </Typography>
                </Box>
              )}
            </Paper>
          </Box>

          {/* New Message Dialog */}
          <Dialog
            open={newMessageOpen}
            onClose={() => setNewMessageOpen(false)}
            fullScreen={{ xs: true, sm: false }}
            maxWidth="sm"
            fullWidth
          >
            <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                New Message
              </Typography>
              <IconButton onClick={() => setNewMessageOpen(false)} size="small">
                <CloseIcon />
              </IconButton>
            </DialogTitle>
            <DialogContent dividers>
              <TextField
                fullWidth
                label="From Email"
                placeholder="your.email@school.com"
                value={newMessageForm.from}
                onChange={(e) => setNewMessageForm({ ...newMessageForm, from: e.target.value })}
                sx={{ mb: 2 }}
              />
              <TextField
                fullWidth
                label="Subject"
                placeholder="Enter message subject"
                value={newMessageForm.subject}
                onChange={(e) => setNewMessageForm({ ...newMessageForm, subject: e.target.value })}
                sx={{ mb: 2 }}
              />
              <TextField
                fullWidth
                multiline
                rows={{ xs: 4, sm: 6 }}
                label="Message"
                placeholder="Type your message here..."
                value={newMessageForm.message}
                onChange={(e) => setNewMessageForm({ ...newMessageForm, message: e.target.value })}
              />
            </DialogContent>
            <DialogActions sx={{ p: 2 }}>
              <Button onClick={() => setNewMessageOpen(false)} sx={{ textTransform: "none" }}>
                Cancel
              </Button>
              <Button
                variant="contained"
                onClick={handleSendNewMessage}
                disabled={!newMessageForm.subject || !newMessageForm.message}
                startIcon={<SendIcon />}
                sx={{
                  backgroundColor: "#2563EB",
                  textTransform: "none",
                  "&:hover": {
                    backgroundColor: "#1D4ED8",
                  },
                }}
              >
                Send Message
              </Button>
            </DialogActions>
          </Dialog>
        </Box>
      </Box>
    </Box>
  )
}

export default ChatWithMe
