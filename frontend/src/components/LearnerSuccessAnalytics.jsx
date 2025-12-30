import Card from "@mui/material/Card"
import CardContent from "@mui/material/CardContent"
import CardHeader from "@mui/material/CardHeader"
import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

// Dummy data for attendance vs pass rate comparison
const ATTENDANCE_VS_PASS_DATA = [
  { grade: "Grade 1", attendance: 95, passRate: 92 },
  { grade: "Grade 2", attendance: 88, passRate: 85 },
  { grade: "Grade 3", attendance: 91, passRate: 89 },
  { grade: "Grade 4", attendance: 85, passRate: 82 },
  { grade: "Grade 5", attendance: 93, passRate: 90 },
  { grade: "Grade 6", attendance: 87, passRate: 84 },
]

// Dummy data for health rating and average scores
const HEALTH_SCORE_DATA = [
  { month: "Jan", healthRating: 8.5, avgScore: 75 },
  { month: "Feb", healthRating: 8.2, avgScore: 78 },
  { month: "Mar", healthRating: 8.8, avgScore: 82 },
  { month: "Apr", healthRating: 8.6, avgScore: 79 },
  { month: "May", healthRating: 9.0, avgScore: 85 },
  { month: "Jun", healthRating: 8.7, avgScore: 83 },
]

// Dummy data for dropout vs wellness index
const DROPOUT_WELLNESS_DATA = [
  { term: "Term 1", dropoutRate: 2.5, wellnessIndex: 8.2 },
  { term: "Term 2", dropoutRate: 1.8, wellnessIndex: 8.5 },
  { term: "Term 3", dropoutRate: 2.1, wellnessIndex: 8.3 },
  { term: "Term 4", dropoutRate: 1.5, wellnessIndex: 8.8 },
]

// Dummy data for fees vs uniform compliance
const FEES_UNIFORM_DATA = [
  { category: "Grade 1-2", feesCompliance: 95, uniformCompliance: 88 },
  { category: "Grade 3-4", feesCompliance: 92, uniformCompliance: 85 },
  { category: "Grade 5-6", feesCompliance: 89, uniformCompliance: 90 },
  { category: "Form 1-2", feesCompliance: 87, uniformCompliance: 82 },
  { category: "Form 3-4", feesCompliance: 85, uniformCompliance: 80 },
]

const COLORS = {
  primary: "#2196F3",
  secondary: "#FF9800",
  success: "#4CAF50",
  warning: "#FFC107",
  error: "#F44336",
}

function LearnerSuccessAnalytics() {
  return (
    <Box sx={{ mb: 3 }}>
      <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
        Learner Success Analytics
      </Typography>

      <Box sx={{ display: "flex", gap: 3, mb: 3, flexDirection: { xs: "column", lg: "row" } }}>
        {/* Attendance vs Pass Rate Chart */}
        <Card sx={{ flex: 1 }}>
          <CardHeader title="Attendance vs Pass Rate" />
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={ATTENDANCE_VS_PASS_DATA}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="grade" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="attendance" fill={COLORS.primary} name="Attendance %" />
                <Bar dataKey="passRate" fill={COLORS.success} name="Pass Rate %" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Health Rating vs Average Score */}
        <Card sx={{ flex: 1 }}>
          <CardHeader title="Health Rating vs Average Score" />
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={HEALTH_SCORE_DATA}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis yAxisId="left" domain={[0, 10]} />
                <YAxis yAxisId="right" orientation="right" domain={[0, 100]} />
                <Tooltip />
                <Legend />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="healthRating"
                  stroke={COLORS.error}
                  strokeWidth={2}
                  name="Health Rating (0-10)"
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="avgScore"
                  stroke={COLORS.primary}
                  strokeWidth={2}
                  name="Average Score (%)"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </Box>

      <Box sx={{ display: "flex", gap: 3, flexDirection: { xs: "column", lg: "row" } }}>
        {/* Dropout vs Wellness Index */}
        <Card sx={{ flex: 1 }}>
          <CardHeader title="Dropout Rate vs Wellness Index" />
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={DROPOUT_WELLNESS_DATA}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="term" />
                <YAxis yAxisId="left" domain={[0, 5]} />
                <YAxis yAxisId="right" orientation="right" domain={[0, 10]} />
                <Tooltip />
                <Legend />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="dropoutRate"
                  stroke={COLORS.error}
                  strokeWidth={2}
                  name="Dropout Rate (%)"
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="wellnessIndex"
                  stroke={COLORS.success}
                  strokeWidth={2}
                  name="Wellness Index (0-10)"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Fees vs Uniform Compliance */}
        <Card sx={{ flex: 1 }}>
          <CardHeader title="Fees vs Uniform Compliance" />
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={FEES_UNIFORM_DATA}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Legend />
                <Bar dataKey="feesCompliance" fill={COLORS.primary} name="Fees Compliance %" />
                <Bar dataKey="uniformCompliance" fill={COLORS.secondary} name="Uniform Compliance %" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </Box>
    </Box>
  )
}

export default LearnerSuccessAnalytics
