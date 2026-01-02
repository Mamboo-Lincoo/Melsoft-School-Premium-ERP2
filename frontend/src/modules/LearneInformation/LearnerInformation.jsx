import { useState } from "react"
import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import TextField from "@mui/material/TextField"
import MenuItem from "@mui/material/MenuItem"
import Tab from "@mui/material/Tab"
import Tabs from "@mui/material/Tabs"
import Paper from "@mui/material/Paper"
import SearchIcon from "@mui/icons-material/Search"
import InputAdornment from "@mui/material/InputAdornment"
import Chip from "@mui/material/Chip"
import IconButton from "@mui/material/IconButton"
import MoreVertIcon from "@mui/icons-material/MoreVert"
import PersonIcon from "@mui/icons-material/Person"
import SettingsIcon from "@mui/icons-material/Settings"
import { DataGrid } from "@mui/x-data-grid"
import Sidebar from "../../components/Sidebar"
import Header from "../../components/Header"
import getLearnerRows from "../../services/learnerRows"
// import LearnerAdmission from "./LearnerAdmission/LearnerAdmission"

const DRAWER_WIDTH = 280

const columns = [
  {
    field: "id",
    headerName: "ID",
    width: 140,
    headerClassName: "data-grid-header",
  },
  {
    field: "studentId",
    headerName: "Student ID",
    width: 140,
    headerClassName: "data-grid-header",
  },
  {
    field: "name",
    headerName: "Name",
    width: 180,
    headerClassName: "data-grid-header",
  },
  {
    field: "level",
    headerName: "Level",
    width: 140,
    headerClassName: "data-grid-header",
  },
  {
    field: "class",
    headerName: "Class",
    width: 140,
    headerClassName: "data-grid-header",
  },
  {
    field: "enrollmentDate",
    headerName: "Enrollment Date",
    width: 150,
    headerClassName: "data-grid-header",
  },
  {
    field: "status",
    headerName: "Status",
    width: 140,
    headerClassName: "data-grid-header",
    renderCell: (params) => (
      <Chip
        label={params.value}
        size="small"
        sx={{
          backgroundColor: params.value === "Active" ? "#D1FAE5" : "#FEE2E2",
          color: params.value === "Active" ? "#065F46" : "#991B1B",
          fontWeight: 500,
          fontSize: "0.75rem",
        }}
      />
    ),
  },
  {
    field: "actions",
    headerName: "Actions",
    width: 140,
    headerClassName: "data-grid-header",
    sortable: false,
    renderCell: () => (
      <IconButton size="small">
        <MoreVertIcon fontSize="small" />
      </IconButton>
    ),
  },
]

const learnerRows = getLearnerRows();
export default function LearnerInformation() {
  const [activeTab, setActiveTab] = useState(0)
  const [level, setLevel] = useState("")
  const [classValue, setClassValue] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue)
  }

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen)
  }

  return (
    <Box sx={{ display: "flex", width: "100%" }}>
      <Sidebar mobileOpen={mobileOpen} handleDrawerToggle={handleDrawerToggle} drawerWidth={DRAWER_WIDTH} />

      {/* Main Content Area */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minHeight: "100vh",
          backgroundColor: "#ffffff",
          width: { xs: "100%",  md: `calc(100% - ${DRAWER_WIDTH}px)` },
          ml: { xs: 0, md: 0 },
        }}
      >
        <Header onMenuClick={handleDrawerToggle} />

        {/* Page Title */}
        <Box sx={{ px: 4, py: 3, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Typography variant="h4" sx={{ fontWeight: 600, color: "#6B7280" }}>
            Learner Information
          </Typography>
          <Box sx={{ display: "flex", gap: 1 }}>
            <IconButton sx={{ color: "#6B7280" }}>
              {/* <PersonIcon /> */}
            </IconButton>
            <IconButton sx={{ color: "#6B7280" }}>
              {/* <SettingsIcon /> */}
            </IconButton>
          </Box>
        </Box>

        {/* Tabs */}
        <Box sx={{ backgroundColor: "#FFFFFF", borderBottom: "1px solid #E5E7EB" }}>
          <Tabs
            value={activeTab}
            onChange={handleTabChange}
            sx={{
              px: 4,
              "& .MuiTab-root": {
                textTransform: "none",
                fontWeight: 500,
                fontSize: "0.9375rem",
                color: "#6B7280",
                minHeight: 56,
                "&.Mui-selected": {
                  color: "#FFFFFF",
                  backgroundColor: "#57a34dff",
                  borderRadius: "8px 8px 0 0",
                },
              },
              "& .MuiTabs-indicator": {
                display: "none",
              },
            }}
          >
            <Tab label="Learner Admission" />
            <Tab label="History" />
            <Tab label="Details" />
            <Tab label="Guardian Report" />
          </Tabs>
        </Box>

        {/* Content */}
        <Box sx={{ flexGrow: 1, px: 4, py: 3 }}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 2,
              border: "1px solid #E5E7EB",
              minHeight: "calc(100vh - 280px)",
            }}
          >
            {/* Filters */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "1fr 1fr 2fr" },
                gap: 2,
                mb: 3,
              }}
            >
              <Box>
                <Typography variant="body2" sx={{ mb: 1, color: "#374151", fontWeight: 500 }}>
                  Level
                </Typography>
                <TextField
                  select
                  fullWidth
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                  placeholder="Select Level"
                  size="small"
                  sx={{
                    backgroundColor: "#F3F4F6",
                    "& .MuiOutlinedInput-root": {
                      "& fieldset": {
                        borderColor: "#E5E7EB",
                      },
                    },
                  }}
                >
                  <MenuItem value="">Select Level</MenuItem>
                  <MenuItem value="primary">Primary</MenuItem>
                  <MenuItem value="secondary">Secondary</MenuItem>
                  <MenuItem value="tertiary">Tertiary</MenuItem>
                </TextField>
              </Box>

              <Box>
                <Typography variant="body2" sx={{ mb: 1, color: "#374151", fontWeight: 500 }}>
                  Class
                </Typography>
                <TextField
                  select
                  fullWidth
                  value={classValue}
                  onChange={(e) => setClassValue(e.target.value)}
                  placeholder="Select Class"
                  size="small"
                  sx={{
                    backgroundColor: "#F3F4F6",
                    "& .MuiOutlinedInput-root": {
                      "& fieldset": {
                        borderColor: "#E5E7EB",
                      },
                    },
                  }}
                >
                  <MenuItem value="">Select Class</MenuItem>
                  <MenuItem value="1a">Class 1A</MenuItem>
                  <MenuItem value="1b">Class 1B</MenuItem>
                  <MenuItem value="2a">Class 2A</MenuItem>
                </TextField>
              </Box>

              <Box>
                <Typography variant="body2" sx={{ mb: 1, color: "#374151", fontWeight: 500 }}>
                  Search
                </Typography>
                <TextField
                  fullWidth
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Local ID, National ID, Enroll Number, Student name, Roll Number"
                  size="small"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon sx={{ color: "#9CA3AF" }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    backgroundColor: "#F3F4F6",
                    "& .MuiOutlinedInput-root": {
                      "& fieldset": {
                        borderColor: "#E5E7EB",
                      },
                    },
                  }}
                />
              </Box>
            </Box>

            <Box sx={{ height: 450, width: "100%" }}>
              <DataGrid
                rows={learnerRows}
                columns={columns}
                initialState={{
                  pagination: {
                    paginationModel: { page: 0, pageSize: 10 },
                  },
                }}
                pageSizeOptions={[5, 10, 25]}
                checkboxSelection
                disableRowSelectionOnClick
                sx={{
                  border: "none",
                  "& .data-grid-header": {
                    backgroundColor: "#41a527ff",
                    color: "#374151",
                    fontWeight: 600,
                  },
                  "& .MuiDataGrid-cell": {
                    borderBottom: "1px solid #E5E7EB",
                  },
                  "& .MuiDataGrid-columnHeaders": {
                    borderBottom: "2px solid #E5E7EB",
                  },
                  "& .MuiDataGrid-footerContainer": {
                    borderTop: "2px solid #E5E7EB",
                  },
                }}
              />
            </Box>
          </Paper>
        </Box>

        {/* Footer */}
        <Box
          sx={{
            py: 2,
            textAlign: "center",
            backgroundColor: "#F9FAFB",
            borderTop: "1px solid #E5E7EB",
          }}
        >
          <Typography variant="body2" sx={{ color: "#6B7280" }}>
            © 2025 Melsoft Education Management System
          </Typography>
        </Box>
      </Box>
    </Box>
  )
}