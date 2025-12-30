"use client"

import { Paper, Typography, Box, Button, IconButton } from "@mui/material"
import { ChevronLeft as ChevronLeftIcon, ChevronRight as ChevronRightIcon } from "@mui/icons-material"
import { useState } from "react"

// Time slots for the calendar
const TIME_SLOTS = [
  "all-day",
  "6am",
  "7am",
  "8am",
  "9am",
  "10am",
  "11am",
  "12pm",
  "1pm",
  "2pm",
  "3pm",
  "4pm",
  "5pm",
  "6pm",
]

// Dummy weekly data
const WEEKLY_DATA = [
  { date: "Sun 12/7", isToday: false },
  { date: "Mon 12/8", isToday: false },
  { date: "Tue 12/9", isToday: false },
  { date: "Wed 12/10", isToday: false },
  { date: "Thu 12/11", isToday: false },
  { date: "Fri 12/12", isToday: false },
  { date: "Sat 12/13", isToday: true },
]

function WeeklyCalendar() {
  const [currentWeek] = useState("December 7 – 13 2025")
  const [viewMode, setViewMode] = useState("Week")

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 2,
        border: "1px solid #E5E7EB",
      }}
    >
      {/* Calendar Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
          backgroundColor: "#4B5563",
          p: 1,
          borderRadius: 1,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <IconButton size="small" sx={{ color: "white" }}>
            <ChevronLeftIcon />
          </IconButton>
          <IconButton size="small" sx={{ color: "white" }}>
            <ChevronRightIcon />
          </IconButton>
          <Button
            variant="contained"
            size="small"
            sx={{
              backgroundColor: "#1F2937",
              color: "white",
              textTransform: "none",
              "&:hover": { backgroundColor: "#111827" },
            }}
          >
            Today
          </Button>
        </Box>

        <Typography
          sx={{
            color: "white",
            fontWeight: 600,
            fontSize: "18px",
          }}
        >
          {currentWeek}
        </Typography>

        <Box sx={{ display: "flex", gap: 0 }}>
          <Button
            variant={viewMode === "Month" ? "contained" : "text"}
            size="small"
            onClick={() => setViewMode("Month")}
            sx={{
              backgroundColor: viewMode === "Month" ? "#6B7280" : "transparent",
              color: "white",
              textTransform: "none",
              borderRadius: "4px 0 0 4px",
              "&:hover": { backgroundColor: "#6B7280" },
            }}
          >
            Month
          </Button>
          <Button
            variant={viewMode === "Week" ? "contained" : "text"}
            size="small"
            onClick={() => setViewMode("Week")}
            sx={{
              backgroundColor: viewMode === "Week" ? "#1F2937" : "transparent",
              color: "white",
              textTransform: "none",
              borderRadius: 0,
              "&:hover": { backgroundColor: "#6B7280" },
            }}
          >
            Week
          </Button>
          <Button
            variant={viewMode === "Day" ? "contained" : "text"}
            size="small"
            onClick={() => setViewMode("Day")}
            sx={{
              backgroundColor: viewMode === "Day" ? "#6B7280" : "transparent",
              color: "white",
              textTransform: "none",
              borderRadius: "0 4px 4px 0",
              "&:hover": { backgroundColor: "#6B7280" },
            }}
          >
            Day
          </Button>
        </Box>
      </Box>

      {/* Calendar Grid */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "80px repeat(7, 1fr)",
          border: "1px solid #E5E7EB",
          borderRadius: 1,
          overflow: "hidden",
        }}
      >
        {/* Empty cell for top-left corner */}
        <Box
          sx={{
            borderRight: "1px solid #E5E7EB",
            borderBottom: "1px solid #E5E7EB",
            p: 1,
          }}
        />

        {/* Day headers */}
        {WEEKLY_DATA.map((day, index) => (
          <Box
            key={index}
            sx={{
              borderRight: index < 6 ? "1px solid #E5E7EB" : "none",
              borderBottom: "1px solid #E5E7EB",
              p: 1,
              textAlign: "center",
              backgroundColor: day.isToday ? "#FEF3C7" : "transparent",
              fontWeight: 500,
              fontSize: "14px",
            }}
          >
            {day.date}
          </Box>
        ))}

        {/* Time slots */}
        {TIME_SLOTS.map((time, timeIndex) => (
          <Box key={timeIndex} sx={{ display: "contents" }}>
            {/* Time label */}
            <Box
              sx={{
                borderRight: "1px solid #E5E7EB",
                borderBottom: timeIndex < TIME_SLOTS.length - 1 ? "1px solid #E5E7EB" : "none",
                p: 1,
                fontSize: "12px",
                color: "#6B7280",
                textAlign: "right",
                backgroundColor: "#F9FAFB",
              }}
            >
              {time}
            </Box>

            {/* Day cells */}
            {WEEKLY_DATA.map((day, dayIndex) => (
              <Box
                key={dayIndex}
                sx={{
                  borderRight: dayIndex < 6 ? "1px solid #E5E7EB" : "none",
                  borderBottom: timeIndex < TIME_SLOTS.length - 1 ? "1px solid #E5E7EB" : "none",
                  p: 1,
                  minHeight: "40px",
                  backgroundColor: day.isToday ? "#FFFBEB" : "white",
                }}
              />
            ))}
          </Box>
        ))}
      </Box>
    </Paper>
  )
}

export default WeeklyCalendar
