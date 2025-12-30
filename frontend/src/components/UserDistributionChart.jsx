import Card from "@mui/material/Card"
import CardContent from "@mui/material/CardContent"
import Typography from "@mui/material/Typography"
import Box from "@mui/material/Box"
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts"

// User distribution data
const USER_DATA = [
  { name: "Total Parents", value: 1575, color: "#F97316" },
  { name: "Total Learners", value: 11200, color: "#10B981" },
  { name: "Teachers", value: 120, color: "#10B981" },
  { name: "Staff", value: 85, color: "#EAB308" },
  { name: "Admin", value: 45, color: "#3B82F6" },
  { name: "Supervisors", value: 25, color: "#8B5CF6" },
]

function UserDistributionChart() {
  // Calculate total users
  const totalUsers = USER_DATA.reduce((sum, item) => sum + item.value, 0)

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
        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            color: "#1F2937",
            mb: 3,
          }}
        >
          User Distribution
        </Typography>

        {/* Donut Chart */}
        <Box sx={{ position: "relative", mb: 3 }}>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={USER_DATA}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
              >
                {USER_DATA.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          {/* Center Total */}
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              textAlign: "center",
            }}
          >
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                color: "#1F2937",
              }}
            >
              {totalUsers.toLocaleString()}
            </Typography>
            <Typography variant="caption" sx={{ color: "#6B7280" }}>
              Total Users
            </Typography>
          </Box>
        </Box>

        {/* Legend */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
          {USER_DATA.map((item, index) => (
            <Box
              key={index}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Box
                  sx={{
                    width: 12,
                    height: 12,
                    backgroundColor: item.color,
                    borderRadius: "50%",
                  }}
                />
                <Typography variant="body2" sx={{ color: "#6B7280" }}>
                  {item.name}
                </Typography>
              </Box>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 600,
                  color: "#1F2937",
                }}
              >
                {item.value.toLocaleString()}
              </Typography>
            </Box>
          ))}
        </Box>
      </CardContent>
    </Card>
  )
}

export default UserDistributionChart
