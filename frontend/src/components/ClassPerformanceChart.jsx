"use client"

import { useState } from "react"
import Card from "@mui/material/Card"
import CardContent from "@mui/material/CardContent"
import Typography from "@mui/material/Typography"
import Box from "@mui/material/Box"
import Select from "@mui/material/Select"
import MenuItem from "@mui/material/MenuItem"
import FormControl from "@mui/material/FormControl"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

// Class performance data
const PERFORMANCE_DATA = [
  { grade: "Grade 1", score: 85 },
  { grade: "Grade 2", score: 82 },
  { grade: "Grade 3", score: 88 },
  { grade: "Grade 4", score: 79 },
  { grade: "Grade 5", score: 92 },
  { grade: "Grade 6", score: 84 },
  { grade: "Form 1", score: 76 },
  { grade: "Form 2", score: 73 },
  { grade: "Form 3", score: 80 },
  { grade: "Form 4", score: 87 },
]

function ClassPerformanceChart() {
  const [selectedTerm, setSelectedTerm] = useState("Term 1")

  // Handle term selection change
  const handleTermChange = (event) => {
    setSelectedTerm(event.target.value)
  }

  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 3,
        border: "1px solid #E5E7EB",
      }}
    >
      <CardContent sx={{ p: 3 }}>
        {/* Chart Header */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              color: "#1F2937",
            }}
          >
            Average Class Performance - {selectedTerm}
          </Typography>

          {/* Term Selector */}
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <Select
              value={selectedTerm}
              onChange={handleTermChange}
              sx={{
                borderRadius: 2,
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#E5E7EB",
                },
              }}
            >
              <MenuItem value="Term 1">Term 1</MenuItem>
              <MenuItem value="Term 2">Term 2</MenuItem>
              <MenuItem value="Term 3">Term 3</MenuItem>
            </Select>
          </FormControl>
        </Box>

        {/* Bar Chart */}
        <ResponsiveContainer width="100%" height={350}>
          <BarChart
            data={PERFORMANCE_DATA}
            margin={{
              top: 20,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="grade" tick={{ fill: "#6B7280", fontSize: 12 }} axisLine={{ stroke: "#E5E7EB" }} />
            <YAxis tick={{ fill: "#6B7280", fontSize: 12 }} axisLine={{ stroke: "#E5E7EB" }} domain={[0, 100]} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#FFFFFF",
                border: "1px solid #E5E7EB",
                borderRadius: 8,
              }}
              formatter={(value) => `${value}%`}
            />
            <Bar dataKey="score" fill="#2563EB" radius={[8, 8, 0, 0]} maxBarSize={60} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

export default ClassPerformanceChart
