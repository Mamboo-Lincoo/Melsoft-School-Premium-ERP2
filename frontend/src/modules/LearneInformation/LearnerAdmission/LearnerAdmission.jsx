// import { useState } from "react"
// import Box from "@mui/material/Box"
// import Typography from "@mui/material/Typography"
// import TextField from "@mui/material/TextField"
// import MenuItem from "@mui/material/MenuItem"
// import Tab from "@mui/material/Tab"
// import Tabs from "@mui/material/Tabs"
// import Paper from "@mui/material/Paper"
// import SearchIcon from "@mui/icons-material/Search"
// import InputAdornment from "@mui/material/InputAdornment"
// import Chip from "@mui/material/Chip"
// import IconButton from "@mui/material/IconButton"
// import MoreVertIcon from "@mui/icons-material/MoreVert"
// import PersonIcon from "@mui/icons-material/Person"
// import SettingsIcon from "@mui/icons-material/Settings"
// import { DataGrid } from "@mui/x-data-grid"
// import Sidebar from "../../../components/Sidebar"
// import Header from "../../../components/Header"

// const DRAWER_WIDTH = 280

// const learnerRows = [
//   {
//     id: 1,
//     studentId: "STU001",
//     name: "John Doe",
//     level: "Primary",
//     class: "Class 1A",
//     enrollmentDate: "2024-01-15",
//     status: "Active",
//   },
//   {
//     id: 2,
//     studentId: "STU002",
//     name: "Jane Smith",
//     level: "Primary",
//     class: "Class 1B",
//     enrollmentDate: "2024-02-20",
//     status: "Active",
//   },
//   {
//     id: 3,
//     studentId: "STU003",
//     name: "Michael Johnson",
//     level: "Secondary",
//     class: "Class 2A",
//     enrollmentDate: "2024-01-10",
//     status: "Active",
//   },
//   {
//     id: 4,
//     studentId: "STU004",
//     name: "Emily Davis",
//     level: "Primary",
//     class: "Class 1A",
//     enrollmentDate: "2024-03-05",
//     status: "Inactive",
//   },
//   {
//     id: 5,
//     studentId: "STU005",
//     name: "David Wilson",
//     level: "Tertiary",
//     class: "Class 3A",
//     enrollmentDate: "2024-02-28",
//     status: "Active",
//   },
//   {
//     id: 6,
//     studentId: "STU006",
//     name: "Sarah Brown",
//     level: "Secondary",
//     class: "Class 2B",
//     enrollmentDate: "2024-01-18",
//     status: "Active",
//   },
// ]

// const columns = [
//   {
//     field: "id",
//     headerName: "ID",
//     width: 140,
//     headerClassName: "data-grid-header",
//   },
//   {
//     field: "studentId",
//     headerName: "Student ID",
//     width: 140,
//     headerClassName: "data-grid-header",
//   },
//   {
//     field: "name",
//     headerName: "Name",
//     width: 180,
//     headerClassName: "data-grid-header",
//   },
//   {
//     field: "level",
//     headerName: "Level",
//     width: 140,
//     headerClassName: "data-grid-header",
//   },
//   {
//     field: "class",
//     headerName: "Class",
//     width: 140,
//     headerClassName: "data-grid-header",
//   },
//   {
//     field: "enrollmentDate",
//     headerName: "Enrollment Date",
//     width: 150,
//     headerClassName: "data-grid-header",
//   },
//   {
//     field: "status",
//     headerName: "Status",
//     width: 140,
//     headerClassName: "data-grid-header",
//     renderCell: (params) => (
//       <Chip
//         label={params.value}
//         size="small"
//         sx={{
//           backgroundColor: params.value === "Active" ? "#D1FAE5" : "#FEE2E2",
//           color: params.value === "Active" ? "#065F46" : "#991B1B",
//           fontWeight: 500,
//           fontSize: "0.75rem",
//         }}
//       />
//     ),
//   },
//   {
//     field: "actions",
//     headerName: "Actions",
//     width: 140,
//     headerClassName: "data-grid-header",
//     sortable: false,
//     renderCell: () => (
//       <IconButton size="small">
//         <MoreVertIcon fontSize="small" />
//       </IconButton>
//     ),
//   },
// ]

// export default function LearnerAdmission() {
//   const [activeTab, setActiveTab] = useState(0)
//   const [level, setLevel] = useState("")
//   const [classValue, setClassValue] = useState("")
//   const [searchQuery, setSearchQuery] = useState("")
//   const [mobileOpen, setMobileOpen] = useState(false)

//   const handleTabChange = (event, newValue) => {
//     setActiveTab(newValue)
//   }

//   const handleDrawerToggle = () => {
//     setMobileOpen(!mobileOpen)
//   }

//   return (
//     <Box sx={{ display: "flex", width: "100%" }}>
//       <Sidebar mobileOpen={mobileOpen} handleDrawerToggle={handleDrawerToggle} drawerWidth={DRAWER_WIDTH} />

//       {/* Main Content Area */}
//       <Box
//         component="main"
//         sx={{
//           flexGrow: 1,
//           minHeight: "100vh",
//           backgroundColor: "#ffffff",
//           width: { xs: "100%", md: `calc(100% - ${DRAWER_WIDTH}px)` },
//           ml: { xs: 0, md: 0 },
//         }}
//       >
//         <Header onMenuClick={handleDrawerToggle} />

//         {/* Page Title */}
//         <Box sx={{ px: 4, py: 3, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
//           <Typography variant="h4" sx={{ fontWeight: 600, color: "#6B7280" }}>
//             Learner Information
//           </Typography>
//           <Box sx={{ display: "flex", gap: 1 }}>
//             <IconButton sx={{ color: "#6B7280" }}>
//               {/* <PersonIcon /> */}
//             </IconButton>
//             <IconButton sx={{ color: "#6B7280" }}>
//               {/* <SettingsIcon /> */}
//             </IconButton>
//           </Box>
//         </Box>

//         {/* Tabs */}
//         <Box sx={{ backgroundColor: "#FFFFFF", borderBottom: "1px solid #E5E7EB" }}>
//           <Tabs
//             value={activeTab}
//             onChange={handleTabChange}
//             sx={{
//               px: 4,
//               "& .MuiTab-root": {
//                 textTransform: "none",
//                 fontWeight: 500,
//                 fontSize: "0.9375rem",
//                 color: "#6B7280",
//                 minHeight: 56,
//                 "&.Mui-selected": {
//                   color: "#FFFFFF",
//                   backgroundColor: "#57a34dff",
//                   borderRadius: "8px 8px 0 0",
//                 },
//               },
//               "& .MuiTabs-indicator": {
//                 display: "none",
//               },
//             }}
//           >
//             <Tab label="Learner Admission" />
//             <Tab label="History" />
//             <Tab label="Details" />
//             <Tab label="Guardian Report" />
//           </Tabs>
//         </Box>

//         {/* Content */}
//         <Box sx={{ flexGrow: 1, px: 4, py: 3 }}>
//           <Paper
//             elevation={0}
//             sx={{
//               p: 3,
//               borderRadius: 2,
//               border: "1px solid #E5E7EB",
//               minHeight: "calc(100vh - 280px)",
//             }}
//           >
//             {/* Filters */}
//             <Box
//               sx={{
//                 display: "grid",
//                 gridTemplateColumns: { xs: "1fr", md: "1fr 1fr 2fr" },
//                 gap: 2,
//                 mb: 3,
//               }}
//             >
//               <Box>
//                 <Typography variant="body2" sx={{ mb: 1, color: "#374151", fontWeight: 500 }}>
//                   Level
//                 </Typography>
//                 <TextField
//                   select
//                   fullWidth
//                   value={level}
//                   onChange={(e) => setLevel(e.target.value)}
//                   placeholder="Select Level"
//                   size="small"
//                   sx={{
//                     backgroundColor: "#F3F4F6",
//                     "& .MuiOutlinedInput-root": {
//                       "& fieldset": {
//                         borderColor: "#E5E7EB",
//                       },
//                     },
//                   }}
//                 >
//                   <MenuItem value="">Select Level</MenuItem>
//                   <MenuItem value="primary">Primary</MenuItem>
//                   <MenuItem value="secondary">Secondary</MenuItem>
//                   <MenuItem value="tertiary">Tertiary</MenuItem>
//                 </TextField>
//               </Box>

//               <Box>
//                 <Typography variant="body2" sx={{ mb: 1, color: "#374151", fontWeight: 500 }}>
//                   Class
//                 </Typography>
//                 <TextField
//                   select
//                   fullWidth
//                   value={classValue}
//                   onChange={(e) => setClassValue(e.target.value)}
//                   placeholder="Select Class"
//                   size="small"
//                   sx={{
//                     backgroundColor: "#F3F4F6",
//                     "& .MuiOutlinedInput-root": {
//                       "& fieldset": {
//                         borderColor: "#E5E7EB",
//                       },
//                     },
//                   }}
//                 >
//                   <MenuItem value="">Select Class</MenuItem>
//                   <MenuItem value="1a">Class 1A</MenuItem>
//                   <MenuItem value="1b">Class 1B</MenuItem>
//                   <MenuItem value="2a">Class 2A</MenuItem>
//                 </TextField>
//               </Box>

//               <Box>
//                 <Typography variant="body2" sx={{ mb: 1, color: "#374151", fontWeight: 500 }}>
//                   Search
//                 </Typography>
//                 <TextField
//                   fullWidth
//                   value={searchQuery}
//                   onChange={(e) => setSearchQuery(e.target.value)}
//                   placeholder="Local ID, National ID, Enroll Number, Student name, Roll Number"
//                   size="small"
//                   InputProps={{
//                     startAdornment: (
//                       <InputAdornment position="start">
//                         <SearchIcon sx={{ color: "#9CA3AF" }} />
//                       </InputAdornment>
//                     ),
//                   }}
//                   sx={{
//                     backgroundColor: "#F3F4F6",
//                     "& .MuiOutlinedInput-root": {
//                       "& fieldset": {
//                         borderColor: "#E5E7EB",
//                       },
//                     },
//                   }}
//                 />
//               </Box>
//             </Box>

//             <Box sx={{ height: 450, width: "100%" }}>
//               <DataGrid
//                 rows={learnerRows}
//                 columns={columns}
//                 initialState={{
//                   pagination: {
//                     paginationModel: { page: 0, pageSize: 10 },
//                   },
//                 }}
//                 pageSizeOptions={[5, 10, 25]}
//                 checkboxSelection
//                 disableRowSelectionOnClick
//                 sx={{
//                   border: "none",
//                   "& .data-grid-header": {
//                     backgroundColor: "#41a527ff",
//                     color: "#374151",
//                     fontWeight: 600,
//                   },
//                   "& .MuiDataGrid-cell": {
//                     borderBottom: "1px solid #E5E7EB",
//                   },
//                   "& .MuiDataGrid-columnHeaders": {
//                     borderBottom: "2px solid #E5E7EB",
//                   },
//                   "& .MuiDataGrid-footerContainer": {
//                     borderTop: "2px solid #E5E7EB",
//                   },
//                 }}
//               />
//             </Box>
//           </Paper>
//         </Box>

//         {/* Footer */}
//         <Box
//           sx={{
//             py: 2,
//             textAlign: "center",
//             backgroundColor: "#F9FAFB",
//             borderTop: "1px solid #E5E7EB",
//           }}
//         >
//           <Typography variant="body2" sx={{ color: "#6B7280" }}>
//             © 2025 Melsoft Education Management System
//           </Typography>
//         </Box>
//       </Box>
//     </Box>
//   )
// }

"use client"

import { useState } from "react"
import {
  Box,
  Typography,
  TextField,
  Button,
  MenuItem,
  Paper,
  Stepper,
  Step,
  StepLabel,
  Grid,
  RadioGroup,
  FormControlLabel,
  Radio,
  FormControl,
  FormLabel,
  Checkbox,
} from "@mui/material"
import CloudUploadIcon from "@mui/icons-material/CloudUpload"
import AddIcon from "@mui/icons-material/Add"

const steps = [
  "Learner Admission Section",
  "Father's Information",
  "Mother's Information",
  "Guardian & Address Details",
]

export default function LearnerAdmission() {
  const [activeStep, setActiveStep] = useState(0)
  const [formData, setFormData] = useState({
    admissionNumber: "",
    rollNumber: "",
    level: "",
    class: "",
    gender: "",
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    category: "",
    religion: "",
    caste: "",
    mobileNumber: "",
    email: "",
    admissionDate: "",
    bloodGroup: "",
    learnerHouse: "",
    height: "",
    weight: "",
    asOnDate: "",
    fatherName: "",
    fatherPhone: "",
    fatherOccupation: "",
    motherName: "",
    motherPhone: "",
    motherOccupation: "",
    guardianType: "father",
    guardianName: "",
    guardianRelation: "",
    guardianPhone: "",
    guardianEmail: "",
    guardianOccupation: "",
    guardianAddress: "",
    currentAddress: "",
    permanentAddress: "",
    guardianAddressIsCurrent: false,
    permanentAddressIsCurrent: false,
    documentTitle: "",
  })

  const [learnerPhoto, setLearnerPhoto] = useState(null)
  const [fatherPhoto, setFatherPhoto] = useState(null)
  const [motherPhoto, setMotherPhoto] = useState(null)
  const [guardianPhoto, setGuardianPhoto] = useState(null)
  const [documents, setDocuments] = useState([null, null, null, null])

  const handleChange = (field) => (event) => {
    setFormData({ ...formData, [field]: event.target.value })
  }

  const handleCheckboxChange = (field) => (event) => {
    setFormData({ ...formData, [field]: event.target.checked })
  }

  const handleFileUpload = (setter) => (event) => {
    const file = event.target.files[0]
    if (file) {
      setter(file)
    }
  }

  const handleDocumentUpload = (index) => (event) => {
    const file = event.target.files[0]
    if (file) {
      const newDocuments = [...documents]
      newDocuments[index] = file
      setDocuments(newDocuments)
    }
  }

  const handleNext = () => {
    setActiveStep((prevStep) => prevStep + 1)
  }

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1)
  }

  const handleSaveAsDraft = () => {
    console.log("[v0] Saving as draft:", formData)
    alert("Form saved as draft")
  }

  const handleSubmit = () => {
    console.log("[v0] Submitting form:", formData)
    alert("Application submitted successfully")
  }

  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Box>
            {/* Learner Admission Section */}
            <Box sx={{ mb: 4 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                <Box
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    backgroundColor: "#FEF3C7",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.2rem",
                  }}
                >
                  🎓
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Learner Admission Section
                </Typography>
              </Box>
              <Typography variant="body2" sx={{ color: "#6B7280", mb: 3 }}>
                Capture the learner's personal and academic details
              </Typography>

              <Grid container spacing={2}>
                <Grid item xs={12} md={4}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    Admission Number
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Enter admission number"
                    value={formData.admissionNumber}
                    onChange={handleChange("admissionNumber")}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    Roll Number
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Enter roll number"
                    value={formData.rollNumber}
                    onChange={handleChange("rollNumber")}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    Level
                  </Typography>
                  <TextField
                    select
                    fullWidth
                    size="small"
                    placeholder="Select level"
                    value={formData.level}
                    onChange={handleChange("level")}
                  >
                    <MenuItem value="">Select level</MenuItem>
                    <MenuItem value="primary">Primary</MenuItem>
                    <MenuItem value="secondary">Secondary</MenuItem>
                  </TextField>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    Class
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Enter class"
                    value={formData.class}
                    onChange={handleChange("class")}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    Gender
                  </Typography>
                  <TextField
                    select
                    fullWidth
                    size="small"
                    placeholder="Select gender"
                    value={formData.gender}
                    onChange={handleChange("gender")}
                  >
                    <MenuItem value="">Select gender</MenuItem>
                    <MenuItem value="male">Male</MenuItem>
                    <MenuItem value="female">Female</MenuItem>
                    <MenuItem value="other">Other</MenuItem>
                  </TextField>
                </Grid>

                <Grid item xs={12} md={4}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    First Name
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Enter first name"
                    value={formData.firstName}
                    onChange={handleChange("firstName")}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    Last Name
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Enter last name"
                    value={formData.lastName}
                    onChange={handleChange("lastName")}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    Learner Photo
                  </Typography>
                  <Button
                    component="label"
                    fullWidth
                    variant="outlined"
                    startIcon={<CloudUploadIcon />}
                    sx={{ textTransform: "none", height: 40 }}
                  >
                    {learnerPhoto ? learnerPhoto.name : "Upload Learner Photo"}
                    <input type="file" hidden accept="image/*" onChange={handleFileUpload(setLearnerPhoto)} />
                  </Button>
                  <Typography variant="caption" sx={{ color: "#9CA3AF" }}>
                    PNG, JPG (max 5MB)
                  </Typography>
                </Grid>

                <Grid item xs={12} md={4}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    Date of Birth
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={handleChange("dateOfBirth")}
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    Category
                  </Typography>
                  <TextField
                    select
                    fullWidth
                    size="small"
                    placeholder="Select category"
                    value={formData.category}
                    onChange={handleChange("category")}
                  >
                    <MenuItem value="">Select category</MenuItem>
                    <MenuItem value="general">General</MenuItem>
                    <MenuItem value="obc">OBC</MenuItem>
                  </TextField>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    Religion
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Enter religion"
                    value={formData.religion}
                    onChange={handleChange("religion")}
                  />
                </Grid>

                <Grid item xs={12} md={4}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    Caste
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Enter caste"
                    value={formData.caste}
                    onChange={handleChange("caste")}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    Mobile Number
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Enter mobile number"
                    value={formData.mobileNumber}
                    onChange={handleChange("mobileNumber")}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    Email
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    type="email"
                    placeholder="Enter email"
                    value={formData.email}
                    onChange={handleChange("email")}
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    Admission Date
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    type="date"
                    value={formData.admissionDate}
                    onChange={handleChange("admissionDate")}
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    Blood Group
                  </Typography>
                  <TextField
                    select
                    fullWidth
                    size="small"
                    placeholder="Select blood group"
                    value={formData.bloodGroup}
                    onChange={handleChange("bloodGroup")}
                  >
                    <MenuItem value="">Select blood group</MenuItem>
                    <MenuItem value="A+">A+</MenuItem>
                    <MenuItem value="B+">B+</MenuItem>
                    <MenuItem value="O+">O+</MenuItem>
                    <MenuItem value="AB+">AB+</MenuItem>
                  </TextField>
                </Grid>

                <Grid item xs={12}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    Learner House
                  </Typography>
                  <TextField
                    select
                    fullWidth
                    size="small"
                    placeholder="Select house"
                    value={formData.learnerHouse}
                    onChange={handleChange("learnerHouse")}
                  >
                    <MenuItem value="">Select house</MenuItem>
                    <MenuItem value="red">Red House</MenuItem>
                    <MenuItem value="blue">Blue House</MenuItem>
                  </TextField>
                </Grid>

                <Grid item xs={12} md={4}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    Height (cm)
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Enter height"
                    value={formData.height}
                    onChange={handleChange("height")}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    Weight (kg)
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Enter weight"
                    value={formData.weight}
                    onChange={handleChange("weight")}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    As On Date
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    type="date"
                    value={formData.asOnDate}
                    onChange={handleChange("asOnDate")}
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>

                <Grid item xs={12}>
                  <Button startIcon={<AddIcon />} sx={{ textTransform: "none", color: "#10B981" }}>
                    Add Sibling
                  </Button>
                </Grid>
              </Grid>
            </Box>
          </Box>
        )

      case 1:
        return (
          <Box>
            {/* Father's Information */}
            <Box sx={{ mb: 4 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                <Box
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    backgroundColor: "#FEF3C7",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.2rem",
                  }}
                >
                  👨
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Father's Information
                </Typography>
              </Box>
              <Typography variant="body2" sx={{ color: "#6B7280", mb: 3 }}>
                Provide father's details for communication
              </Typography>

              <Grid container spacing={2}>
                <Grid item xs={12} md={8}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    Father Name
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Enter father's full name"
                    value={formData.fatherName}
                    onChange={handleChange("fatherName")}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    Father Photo
                  </Typography>
                  <Button
                    component="label"
                    fullWidth
                    variant="outlined"
                    startIcon={<CloudUploadIcon />}
                    sx={{ textTransform: "none", height: 40 }}
                  >
                    {fatherPhoto ? fatherPhoto.name : "Upload Photo"}
                    <input type="file" hidden accept="image/*" onChange={handleFileUpload(setFatherPhoto)} />
                  </Button>
                  <Typography variant="caption" sx={{ color: "#9CA3AF" }}>
                    PNG, JPG
                  </Typography>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    Father Phone
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Enter phone number"
                    value={formData.fatherPhone}
                    onChange={handleChange("fatherPhone")}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    Father Occupation
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Enter occupation"
                    value={formData.fatherOccupation}
                    onChange={handleChange("fatherOccupation")}
                  />
                </Grid>
              </Grid>
            </Box>
          </Box>
        )

      case 2:
        return (
          <Box>
            {/* Mother's Information */}
            <Box sx={{ mb: 4 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                <Box
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    backgroundColor: "#FEF3C7",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.2rem",
                  }}
                >
                  👩
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Mother's Information
                </Typography>
              </Box>
              <Typography variant="body2" sx={{ color: "#6B7280", mb: 3 }}>
                Provide mother's details for communication
              </Typography>

              <Grid container spacing={2}>
                <Grid item xs={12} md={8}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    Mother Name
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Enter mother's full name"
                    value={formData.motherName}
                    onChange={handleChange("motherName")}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    Mother Photo
                  </Typography>
                  <Button
                    component="label"
                    fullWidth
                    variant="outlined"
                    startIcon={<CloudUploadIcon />}
                    sx={{ textTransform: "none", height: 40 }}
                  >
                    {motherPhoto ? motherPhoto.name : "Upload Photo"}
                    <input type="file" hidden accept="image/*" onChange={handleFileUpload(setMotherPhoto)} />
                  </Button>
                  <Typography variant="caption" sx={{ color: "#9CA3AF" }}>
                    PNG, JPG
                  </Typography>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    Mother Phone
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Enter phone number"
                    value={formData.motherPhone}
                    onChange={handleChange("motherPhone")}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    Mother Occupation
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Enter occupation"
                    value={formData.motherOccupation}
                    onChange={handleChange("motherOccupation")}
                  />
                </Grid>
              </Grid>
            </Box>
          </Box>
        )

      case 3:
        return (
          <Box>
            {/* Guardian Information */}
            <Box sx={{ mb: 4 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                <Box
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    backgroundColor: "#DBEAFE",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.2rem",
                  }}
                >
                  🛡️
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Guardian Information
                </Typography>
              </Box>
              <Typography variant="body2" sx={{ color: "#6B7280", mb: 3 }}>
                Complete if learner is under guardian care
              </Typography>

              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <FormControl component="fieldset">
                    <FormLabel component="legend" sx={{ mb: 1, fontWeight: 500, color: "#374151" }}>
                      Guardian Type
                    </FormLabel>
                    <RadioGroup row value={formData.guardianType} onChange={handleChange("guardianType")}>
                      <FormControlLabel value="father" control={<Radio />} label="Father" />
                      <FormControlLabel value="mother" control={<Radio />} label="Mother" />
                      <FormControlLabel value="other" control={<Radio />} label="Other" />
                    </RadioGroup>
                  </FormControl>
                </Grid>

                <Grid item xs={12} md={4}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    Guardian Name
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Enter guardian's name"
                    value={formData.guardianName}
                    onChange={handleChange("guardianName")}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    Guardian Relation
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Enter relation"
                    value={formData.guardianRelation}
                    onChange={handleChange("guardianRelation")}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    Guardian Photo
                  </Typography>
                  <Button
                    component="label"
                    fullWidth
                    variant="outlined"
                    startIcon={<CloudUploadIcon />}
                    sx={{ textTransform: "none", height: 40 }}
                  >
                    {guardianPhoto ? guardianPhoto.name : "Upload Photo"}
                    <input type="file" hidden accept="image/*" onChange={handleFileUpload(setGuardianPhoto)} />
                  </Button>
                  <Typography variant="caption" sx={{ color: "#9CA3AF" }}>
                    PNG, JPG
                  </Typography>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    Guardian Phone
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Enter phone number"
                    value={formData.guardianPhone}
                    onChange={handleChange("guardianPhone")}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    Guardian Email
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    type="email"
                    placeholder="Enter email"
                    value={formData.guardianEmail}
                    onChange={handleChange("guardianEmail")}
                  />
                </Grid>

                <Grid item xs={12}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    Guardian Occupation
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Enter occupation"
                    value={formData.guardianOccupation}
                    onChange={handleChange("guardianOccupation")}
                  />
                </Grid>

                <Grid item xs={12}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    Guardian Address
                  </Typography>
                  <TextField
                    fullWidth
                    multiline
                    rows={3}
                    placeholder="Enter residential address"
                    value={formData.guardianAddress}
                    onChange={handleChange("guardianAddress")}
                  />
                </Grid>
              </Grid>
            </Box>

            {/* Learner Address Details */}
            <Box sx={{ mb: 4 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                <Box
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    backgroundColor: "#DBEAFE",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.2rem",
                  }}
                >
                  🏠
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Learner Address Details
                </Typography>
              </Box>
              <Typography variant="body2" sx={{ color: "#6B7280", mb: 3 }}>
                Record the learner's residential information
              </Typography>

              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={formData.guardianAddressIsCurrent}
                        onChange={handleCheckboxChange("guardianAddressIsCurrent")}
                      />
                    }
                    label="If Guardian Address is Current Address"
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={formData.permanentAddressIsCurrent}
                        onChange={handleCheckboxChange("permanentAddressIsCurrent")}
                      />
                    }
                    label="If Permanent Address is Current Address"
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    Current Address
                  </Typography>
                  <TextField
                    fullWidth
                    multiline
                    rows={4}
                    placeholder="Enter learner's current residential address"
                    value={formData.currentAddress}
                    onChange={handleChange("currentAddress")}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    Permanent Address
                  </Typography>
                  <TextField
                    fullWidth
                    multiline
                    rows={4}
                    placeholder="Enter learner's permanent home address"
                    value={formData.permanentAddress}
                    onChange={handleChange("permanentAddress")}
                  />
                </Grid>
              </Grid>
            </Box>

            {/* Document Upload */}
            <Box sx={{ mb: 4 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                <Box
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    backgroundColor: "#DBEAFE",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.2rem",
                  }}
                >
                  📄
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Document Upload
                </Typography>
              </Box>
              <Typography variant="body2" sx={{ color: "#6B7280", mb: 3 }}>
                Upload required learner documents
              </Typography>

              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    Document Title
                  </Typography>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Enter document title or description"
                    value={formData.documentTitle}
                    onChange={handleChange("documentTitle")}
                  />
                </Grid>

                {[0, 1, 2, 3].map((index) => (
                  <Grid item xs={12} md={6} key={index}>
                    <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                      Document {index + 1}
                    </Typography>
                    <Paper
                      sx={{
                        border: "2px dashed #E5E7EB",
                        borderRadius: 2,
                        p: 3,
                        textAlign: "center",
                        cursor: "pointer",
                        "&:hover": {
                          backgroundColor: "#F9FAFB",
                        },
                      }}
                      component="label"
                    >
                      <CloudUploadIcon sx={{ fontSize: 40, color: "#9CA3AF", mb: 1 }} />
                      <Typography variant="body2" sx={{ fontWeight: 500, mb: 0.5 }}>
                        {documents[index] ? documents[index].name : "Upload Document"}
                      </Typography>
                      <Typography variant="caption" sx={{ color: "#9CA3AF" }}>
                        PDF, DOC, JPG (max 5MB)
                      </Typography>
                      <input
                        type="file"
                        hidden
                        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                        onChange={handleDocumentUpload(index)}
                      />
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Box>
        )

      default:
        return null
    }
  }

  return (
    <Box sx={{ p: 3 }}>
      {/* Stepper */}
      <Box sx={{ mb: 4 }}>
        <Stepper activeStep={activeStep} alternativeLabel>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
      </Box>

      {/* Step Content */}
      <Paper elevation={0} sx={{ p: 3, border: "1px solid #E5E7EB", borderRadius: 2 }}>
        {renderStepContent(activeStep)}

        {/* Navigation Buttons */}
        <Box sx={{ display: "flex", justifyContent: "space-between", mt: 4, pt: 3, borderTop: "1px solid #E5E7EB" }}>
          <Button
            variant="outlined"
            onClick={handleSaveAsDraft}
            sx={{ textTransform: "none", color: "#6B7280", borderColor: "#E5E7EB" }}
          >
            Save as Draft
          </Button>

          <Box sx={{ display: "flex", gap: 2 }}>
            <Button
              variant="outlined"
              onClick={handleBack}
              disabled={activeStep === 0}
              sx={{ textTransform: "none", color: "#6B7280", borderColor: "#E5E7EB" }}
            >
              Back
            </Button>

            {activeStep === steps.length - 1 ? (
              <Button
                variant="contained"
                onClick={handleSubmit}
                sx={{
                  textTransform: "none",
                  backgroundColor: "#000000",
                  "&:hover": { backgroundColor: "#1F2937" },
                }}
              >
                Submit Application
              </Button>
            ) : (
              <Button
                variant="contained"
                onClick={handleNext}
                sx={{
                  textTransform: "none",
                  backgroundColor: "#000000",
                  "&:hover": { backgroundColor: "#1F2937" },
                }}
              >
                Continue
              </Button>
            )}
          </Box>
        </Box>
      </Paper>
    </Box>
  )
}
