import Card from "@mui/material/Card"
import CardContent from "@mui/material/CardContent"
import Typography from "@mui/material/Typography"
import Box from "@mui/material/Box"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

// Financial data for the chart
const FINANCIAL_DATA = [
  { month: "Jan", income: 65000, expenses: 28000 },
  { month: "Feb", income: 52000, expenses: 25000 },
  { month: "Mar", income: 78000, expenses: 32000 },
  { month: "Apr", income: 71000, expenses: 29000 },
  { month: "May", income: 95000, expenses: 35000 },
  { month: "Jun", income: 110000, expenses: 38000 },
]

function FinancialPerformanceChart() {
  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 3,
        border: "1px solid #E5E7EB",
        height: "100%",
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
            Financial Performance Overview
          </Typography>

          {/* Legend */}
          <Box sx={{ display: "flex", gap: 3 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Box
                sx={{
                  width: 12,
                  height: 12,
                  backgroundColor: "#2563EB",
                  borderRadius: "50%",
                }}
              />
              <Typography variant="body2" sx={{ color: "#6B7280" }}>
                Income
              </Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Box
                sx={{
                  width: 12,
                  height: 12,
                  backgroundColor: "#EF4444",
                  borderRadius: "50%",
                }}
              />
              <Typography variant="body2" sx={{ color: "#6B7280" }}>
                Expenses
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Bar Chart */}
        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={FINANCIAL_DATA}
            margin={{
              top: 20,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="month" tick={{ fill: "#6B7280", fontSize: 12 }} axisLine={{ stroke: "#E5E7EB" }} />
            <YAxis
              tick={{ fill: "#6B7280", fontSize: 12 }}
              axisLine={{ stroke: "#E5E7EB" }}
              tickFormatter={(value) => `$${value / 1000}k`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#FFFFFF",
                border: "1px solid #E5E7EB",
                borderRadius: 8,
              }}
              formatter={(value) => `$${value.toLocaleString()}`}
            />
            <Bar dataKey="income" fill="#2563EB" radius={[8, 8, 0, 0]} maxBarSize={40} />
            <Bar dataKey="expenses" fill="#EF4444" radius={[8, 8, 0, 0]} maxBarSize={40} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

export default FinancialPerformanceChart
