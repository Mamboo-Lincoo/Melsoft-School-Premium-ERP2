import Paper from "@mui/material/Paper"
import Typography from "@mui/material/Typography"
import Box from "@mui/material/Box"
import IconButton from "@mui/material/IconButton"
import { Minimize as MinimizeIcon, Close as CloseIcon } from "@mui/icons-material"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts"

// Dummy data for session fees collection and expenses 2025
const SESSION_FEES_DATA = [
  { month: "Jan", collection: 0, expenses: 0 },
  { month: "Feb", collection: 0, expenses: 0 },
  { month: "Mar", collection: 0, expenses: 0 },
  { month: "Apr", collection: 0, expenses: 0 },
  { month: "May", collection: 0, expenses: 0 },
  { month: "Jun", collection: 0, expenses: 0 },
  { month: "Jul", collection: 0, expenses: 0 },
  { month: "Aug", collection: 0, expenses: 0 },
  { month: "Sep", collection: 145, expenses: 85 },
  { month: "Oct", collection: 375, expenses: 125 },
  { month: "Nov", collection: 0, expenses: 0 },
  { month: "Dec", collection: 0, expenses: 0 },
]

function SessionFeesChart() {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 2,
        border: "1px solid #E5E7EB",
      }}
    >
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
            fontSize: "18px",
            color: "#111827",
          }}
        >
          Fees Collection & Expenses For Session 2025
        </Typography>
        <Box>
          <IconButton size="small" sx={{ mr: 1 }}>
            <MinimizeIcon fontSize="small" />
          </IconButton>
          <IconButton size="small">
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>
      </Box>

      {/* Chart Area */}
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={SESSION_FEES_DATA}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
          <XAxis dataKey="month" tick={{ fill: "#6B7280", fontSize: 12 }} tickLine={false} />
          <YAxis domain={[0, 400]} tick={{ fill: "#6B7280", fontSize: 12 }} tickLine={false} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#FFFFFF",
              border: "1px solid #E5E7EB",
              borderRadius: "8px",
            }}
          />
          <Line
            type="monotone"
            dataKey="expenses"
            stroke="#EF4444"
            strokeWidth={3}
            dot={{ r: 4, fill: "#EF4444" }}
            name="Expenses"
          />
          <Line
            type="monotone"
            dataKey="collection"
            stroke="#84CC16"
            strokeWidth={3}
            dot={{ r: 4, fill: "#84CC16" }}
            name="Collection"
          />
        </LineChart>
      </ResponsiveContainer>
    </Paper>
  )
}

export default SessionFeesChart
