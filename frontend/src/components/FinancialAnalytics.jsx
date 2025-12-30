import Card from "@mui/material/Card"
import CardContent from "@mui/material/CardContent"
import CardHeader from "@mui/material/CardHeader"
import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import Table from "@mui/material/Table"
import TableBody from "@mui/material/TableBody"
import TableCell from "@mui/material/TableCell"
import TableContainer from "@mui/material/TableContainer"
import TableHead from "@mui/material/TableHead"
import TableRow from "@mui/material/TableRow"
import Paper from "@mui/material/Paper"
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts"

// Dummy data for outstanding fees by grade
const OUTSTANDING_FEES_DATA = [
  { grade: "Grade 1", outstanding: 15000, collected: 109500 },
  { grade: "Grade 2", outstanding: 22000, collected: 102000 },
  { grade: "Grade 3", outstanding: 18000, collected: 106000 },
  { grade: "Grade 4", outstanding: 25000, collected: 99000 },
  { grade: "Grade 5", outstanding: 20000, collected: 104000 },
  { grade: "Grade 6", outstanding: 17000, collected: 107000 },
]

// Dummy data for outstanding uniforms
const OUTSTANDING_UNIFORMS_DATA = [
  { name: "Grade 1-2", value: 25 },
  { name: "Grade 3-4", value: 35 },
  { name: "Grade 5-6", value: 20 },
  { name: "Form 1-2", value: 30 },
  { name: "Form 3-4", value: 15 },
]

// Dummy data for uniform sales vs collection
const UNIFORM_SALES_DATA = [
  { month: "Jan", sales: 45000, collection: 42000 },
  { month: "Feb", sales: 38000, collection: 36000 },
  { month: "Mar", sales: 52000, collection: 50000 },
  { month: "Apr", sales: 41000, collection: 39000 },
  { month: "May", sales: 48000, collection: 46000 },
  { month: "Jun", sales: 55000, collection: 53000 },
]

// Dummy data for combined collection report
const COMBINED_COLLECTION_DATA = [
  {
    category: "Tuition Fees",
    totalExpected: 750000,
    collected: 695000,
    outstanding: 55000,
    collectionRate: 92.67,
  },
  {
    category: "Uniforms",
    totalExpected: 285000,
    collected: 266000,
    outstanding: 19000,
    collectionRate: 93.33,
  },
  {
    category: "Books & Materials",
    totalExpected: 180000,
    collected: 165000,
    outstanding: 15000,
    collectionRate: 91.67,
  },
  {
    category: "Transport Fees",
    totalExpected: 120000,
    collected: 108000,
    outstanding: 12000,
    collectionRate: 90.0,
  },
  {
    category: "Extra Activities",
    totalExpected: 90000,
    collected: 82000,
    outstanding: 8000,
    collectionRate: 91.11,
  },
]

const COLORS = ["#2196F3", "#FF9800", "#4CAF50", "#F44336", "#9C27B0"]

// Format currency for display
const formatCurrency = (value) => {
  return `$${value.toLocaleString()}`
}

function FinancialAnalytics() {
  return (
    <Box sx={{ mb: 3 }}>
      <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
        Financial Analytics
      </Typography>

      <Box sx={{ display: "flex", gap: 3, mb: 3, flexDirection: { xs: "column", lg: "row" } }}>
        {/* Outstanding Fees Bar Chart */}
        <Card sx={{ flex: 1 }}>
          <CardHeader title="Outstanding Fees vs Collected" />
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={OUTSTANDING_FEES_DATA}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="grade" />
                <YAxis />
                <Tooltip formatter={(value) => formatCurrency(value)} />
                <Legend />
                <Bar dataKey="collected" fill="#4CAF50" name="Collected" />
                <Bar dataKey="outstanding" fill="#F44336" name="Outstanding" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Outstanding Uniforms Pie Chart */}
        <Card sx={{ flex: 1 }}>
          <CardHeader title="Outstanding Uniforms by Grade" />
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={OUTSTANDING_UNIFORMS_DATA}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {OUTSTANDING_UNIFORMS_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </Box>

      {/* Uniform Sales vs Collection Line Chart */}
      <Card sx={{ mb: 3 }}>
        <CardHeader title="Uniform Sales vs Collection" />
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={UNIFORM_SALES_DATA}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => formatCurrency(value)} />
              <Legend />
              <Line type="monotone" dataKey="sales" stroke="#2196F3" strokeWidth={2} name="Sales" />
              <Line type="monotone" dataKey="collection" stroke="#4CAF50" strokeWidth={2} name="Collection" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Combined Collection Report Table */}
      <Card>
        <CardHeader title="Combined Collection Report" />
        <CardContent>
          <TableContainer component={Paper} elevation={0}>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: "#F5F5F5" }}>
                  <TableCell sx={{ fontWeight: 600 }}>Category</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600 }}>
                    Total Expected
                  </TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600 }}>
                    Collected
                  </TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600 }}>
                    Outstanding
                  </TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600 }}>
                    Collection Rate
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {COMBINED_COLLECTION_DATA.map((row) => (
                  <TableRow key={row.category} sx={{ "&:last-child td, &:last-child th": { border: 0 } }}>
                    <TableCell component="th" scope="row">
                      {row.category}
                    </TableCell>
                    <TableCell align="right">{formatCurrency(row.totalExpected)}</TableCell>
                    <TableCell align="right" sx={{ color: "#4CAF50", fontWeight: 500 }}>
                      {formatCurrency(row.collected)}
                    </TableCell>
                    <TableCell align="right" sx={{ color: "#F44336", fontWeight: 500 }}>
                      {formatCurrency(row.outstanding)}
                    </TableCell>
                    <TableCell align="right">
                      <Typography
                        sx={{
                          color: row.collectionRate >= 92 ? "#4CAF50" : "#FF9800",
                          fontWeight: 600,
                        }}
                      >
                        {row.collectionRate.toFixed(2)}%
                      </Typography>
                    </TableCell>
                  </TableRow>
                ))}
                <TableRow sx={{ backgroundColor: "#F5F5F5" }}>
                  <TableCell sx={{ fontWeight: 700 }}>TOTAL</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700 }}>
                    {formatCurrency(COMBINED_COLLECTION_DATA.reduce((sum, row) => sum + row.totalExpected, 0))}
                  </TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700, color: "#4CAF50" }}>
                    {formatCurrency(COMBINED_COLLECTION_DATA.reduce((sum, row) => sum + row.collected, 0))}
                  </TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700, color: "#F44336" }}>
                    {formatCurrency(COMBINED_COLLECTION_DATA.reduce((sum, row) => sum + row.outstanding, 0))}
                  </TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700 }}>
                    {(
                      (COMBINED_COLLECTION_DATA.reduce((sum, row) => sum + row.collected, 0) /
                        COMBINED_COLLECTION_DATA.reduce((sum, row) => sum + row.totalExpected, 0)) *
                      100
                    ).toFixed(2)}
                    %
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Box>
  )
}

export default FinancialAnalytics
