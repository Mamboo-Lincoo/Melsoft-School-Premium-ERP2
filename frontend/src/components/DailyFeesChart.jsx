import Paper from "@mui/material/Paper"
import Typography from "@mui/material/Typography"
import Box from "@mui/material/Box"
import IconButton from "@mui/material/IconButton"
import { Minimize as MinimizeIcon, Close as CloseIcon } from "@mui/icons-material"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"

// Dummy data for daily fees collection in December 2025
const DAILY_FEES_DATA = [
  { day: "01", collection: 0.1, expenses: 0.08 },
  { day: "02", collection: 0.15, expenses: 0.12 },
  { day: "03", collection: 0.2, expenses: 0.18 },
  { day: "04", collection: 0.12, expenses: 0.1 },
  { day: "05", collection: 0.18, expenses: 0.15 },
  { day: "06", collection: 0.22, expenses: 0.2 },
  { day: "07", collection: 0.16, expenses: 0.14 },
  { day: "08", collection: 0.14, expenses: 0.12 },
  { day: "09", collection: 0.19, expenses: 0.16 },
  { day: "10", collection: 0.21, expenses: 0.19 },
  { day: "11", collection: 0.17, expenses: 0.15 },
  { day: "12", collection: 0.13, expenses: 0.11 },
  { day: "13", collection: 0.2, expenses: 0.17 },
  { day: "14", collection: 0.18, expenses: 0.16 },
  { day: "15", collection: 0.22, expenses: 0.2 },
  { day: "16", collection: 0.15, expenses: 0.13 },
  { day: "17", collection: 0.19, expenses: 0.17 },
  { day: "18", collection: 0.16, expenses: 0.14 },
  { day: "19", collection: 0.14, expenses: 0.12 },
  { day: "20", collection: 0.2, expenses: 0.18 },
  { day: "21", collection: 0.17, expenses: 0.15 },
  { day: "22", collection: 0.21, expenses: 0.19 },
  { day: "23", collection: 0.19, expenses: 0.17 },
  { day: "24", collection: 0.15, expenses: 0.13 },
  { day: "25", collection: 0.18, expenses: 0.16 },
  { day: "26", collection: 0.2, expenses: 0.18 },
  { day: "27", collection: 0.16, expenses: 0.14 },
  { day: "28", collection: 0.22, expenses: 0.2 },
  { day: "29", collection: 0.14, expenses: 0.12 },
  { day: "30", collection: 0.19, expenses: 0.17 },
  { day: "31", collection: 0.17, expenses: 0.15 },
]

function DailyFeesChart() {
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
          Fees Collection & Expenses For December 2025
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
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={DAILY_FEES_DATA}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
          <XAxis dataKey="day" tick={{ fill: "#6B7280", fontSize: 12 }} tickLine={false} />
          <YAxis domain={[0, 1]} tick={{ fill: "#6B7280", fontSize: 12 }} tickLine={false} />
          <Line type="monotone" dataKey="collection" stroke="#EC4899" strokeWidth={2} dot={{ r: 2, fill: "#EC4899" }} />
          <Line type="monotone" dataKey="expenses" stroke="#10B981" strokeWidth={2} dot={{ r: 2, fill: "#10B981" }} />
        </LineChart>
      </ResponsiveContainer>
    </Paper>
  )
}

export default DailyFeesChart
