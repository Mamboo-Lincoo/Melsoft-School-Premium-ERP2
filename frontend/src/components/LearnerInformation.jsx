// // "use client"

// // import { useState } from "react"
// // import Box from "@mui/material/Box"
// // import Typography from "@mui/material/Typography"
// // import TextField from "@mui/material/TextField"
// // import MenuItem from "@mui/material/MenuItem"
// // import IconButton from "@mui/material/IconButton"
// // import Tab from "@mui/material/Tab"
// // import Tabs from "@mui/material/Tabs"
// // import Table from "@mui/material/Table"
// // import TableBody from "@mui/material/TableBody"
// // import TableCell from "@mui/material/TableCell"
// // import TableContainer from "@mui/material/TableContainer"
// // import TableHead from "@mui/material/TableHead"
// // import TableRow from "@mui/material/TableRow"
// // import Paper from "@mui/material/Paper"
// // import PersonIcon from "@mui/icons-material/Person"
// // import SettingsIcon from "@mui/icons-material/Settings"
// // import SearchIcon from "@mui/icons-material/Search"
// // import InputAdornment from "@mui/material/InputAdornment"

// // export default function LearnerInformation() {
// //   const [activeTab, setActiveTab] = useState(0)
// //   const [level, setLevel] = useState("")
// //   const [classValue, setClassValue] = useState("")
// //   const [searchQuery, setSearchQuery] = useState("")

// //   const handleTabChange = (event, newValue) => {
// //     setActiveTab(newValue)
// //   }

// //   return (
// //     <Box
// //       sx={{
// //         minHeight: "100vh",
// //         backgroundColor: "#F9FAFB",
// //         display: "flex",
// //         flexDirection: "column",
// //       }}
// //     >
// //       {/* Header */}
// //       <Box
// //         sx={{
// //           display: "flex",
// //           justifyContent: "space-between",
// //           alignItems: "center",
// //           px: 4,
// //           py: 2.5,
// //           backgroundColor: "#FFFFFF",
// //           borderBottom: "1px solid #E5E7EB",
// //         }}
// //       >
// //         <Typography variant="h5" sx={{ fontWeight: 600, color: "#111827" }}>
// //           Learner Information
// //         </Typography>
// //         <Box sx={{ display: "flex", gap: 1 }}>
// //           <IconButton sx={{ color: "#6B7280" }}>
// //             <PersonIcon />
// //           </IconButton>
// //           <IconButton sx={{ color: "#6B7280" }}>
// //             <SettingsIcon />
// //           </IconButton>
// //         </Box>
// //       </Box>

// //       {/* Tabs */}
// //       <Box sx={{ backgroundColor: "#FFFFFF", borderBottom: "1px solid #E5E7EB" }}>
// //         <Tabs
// //           value={activeTab}
// //           onChange={handleTabChange}
// //           sx={{
// //             px: 4,
// //             "& .MuiTab-root": {
// //               textTransform: "none",
// //               fontWeight: 500,
// //               fontSize: "0.9375rem",
// //               color: "#6B7280",
// //               minHeight: 56,
// //               "&.Mui-selected": {
// //                 color: "#111827",
// //                 backgroundColor: "#000000",
// //                 borderRadius: "8px 8px 0 0",
// //               },
// //             },
// //             "& .MuiTabs-indicator": {
// //               display: "none",
// //             },
// //           }}
// //         >
// //           <Tab label="Learner Admission" />
// //           <Tab label="History" />
// //           <Tab label="Details" />
// //           <Tab label="Guardian Report" />
// //         </Tabs>
// //       </Box>

// //       {/* Content */}
// //       <Box sx={{ flexGrow: 1, px: 4, py: 3 }}>
// //         <Paper
// //           elevation={0}
// //           sx={{
// //             p: 3,
// //             borderRadius: 2,
// //             border: "1px solid #E5E7EB",
// //             minHeight: "calc(100vh - 280px)",
// //           }}
// //         >
// //           {/* Filters */}
// //           <Box
// //             sx={{
// //               display: "grid",
// //               gridTemplateColumns: { xs: "1fr", md: "1fr 1fr 2fr" },
// //               gap: 2,
// //               mb: 3,
// //             }}
// //           >
// //             <Box>
// //               <Typography variant="body2" sx={{ mb: 1, color: "#374151", fontWeight: 500 }}>
// //                 Level
// //               </Typography>
// //               <TextField
// //                 select
// //                 fullWidth
// //                 value={level}
// //                 onChange={(e) => setLevel(e.target.value)}
// //                 placeholder="Select Level"
// //                 size="small"
// //                 sx={{
// //                   backgroundColor: "#F3F4F6",
// //                   "& .MuiOutlinedInput-root": {
// //                     "& fieldset": {
// //                       borderColor: "#E5E7EB",
// //                     },
// //                   },
// //                 }}
// //               >
// //                 <MenuItem value="">Select Level</MenuItem>
// //                 <MenuItem value="primary">Primary</MenuItem>
// //                 <MenuItem value="secondary">Secondary</MenuItem>
// //                 <MenuItem value="tertiary">Tertiary</MenuItem>
// //               </TextField>
// //             </Box>

// //             <Box>
// //               <Typography variant="body2" sx={{ mb: 1, color: "#374151", fontWeight: 500 }}>
// //                 Class
// //               </Typography>
// //               <TextField
// //                 select
// //                 fullWidth
// //                 value={classValue}
// //                 onChange={(e) => setClassValue(e.target.value)}
// //                 placeholder="Select Class"
// //                 size="small"
// //                 sx={{
// //                   backgroundColor: "#F3F4F6",
// //                   "& .MuiOutlinedInput-root": {
// //                     "& fieldset": {
// //                       borderColor: "#E5E7EB",
// //                     },
// //                   },
// //                 }}
// //               >
// //                 <MenuItem value="">Select Class</MenuItem>
// //                 <MenuItem value="1a">Class 1A</MenuItem>
// //                 <MenuItem value="1b">Class 1B</MenuItem>
// //                 <MenuItem value="2a">Class 2A</MenuItem>
// //               </TextField>
// //             </Box>

// //             <Box>
// //               <Typography variant="body2" sx={{ mb: 1, color: "#374151", fontWeight: 500 }}>
// //                 Search
// //               </Typography>
// //               <TextField
// //                 fullWidth
// //                 value={searchQuery}
// //                 onChange={(e) => setSearchQuery(e.target.value)}
// //                 placeholder="Local ID, National ID, Enroll Number, Student name, Roll Number"
// //                 size="small"
// //                 InputProps={{
// //                   startAdornment: (
// //                     <InputAdornment position="start">
// //                       <SearchIcon sx={{ color: "#9CA3AF" }} />
// //                     </InputAdornment>
// //                   ),
// //                 }}
// //                 sx={{
// //                   backgroundColor: "#F3F4F6",
// //                   "& .MuiOutlinedInput-root": {
// //                     "& fieldset": {
// //                       borderColor: "#E5E7EB",
// //                     },
// //                   },
// //                 }}
// //               />
// //             </Box>
// //           </Box>

// //           {/* Table */}
// //           <TableContainer>
// //             <Table>
// //               <TableHead>
// //                 <TableRow sx={{ backgroundColor: "#F9FAFB" }}>
// //                   <TableCell sx={{ fontWeight: 600, color: "#374151" }}>Student ID</TableCell>
// //                   <TableCell sx={{ fontWeight: 600, color: "#374151" }}>Name</TableCell>
// //                   <TableCell sx={{ fontWeight: 600, color: "#374151" }}>Level</TableCell>
// //                   <TableCell sx={{ fontWeight: 600, color: "#374151" }}>Class</TableCell>
// //                   <TableCell sx={{ fontWeight: 600, color: "#374151" }}>Enrollment Date</TableCell>
// //                   <TableCell sx={{ fontWeight: 600, color: "#374151" }}>Status</TableCell>
// //                   <TableCell sx={{ fontWeight: 600, color: "#374151" }}>Actions</TableCell>
// //                 </TableRow>
// //               </TableHead>
// //               <TableBody>
// //                 <TableRow>
// //                   <TableCell colSpan={7}>
// //                     <Box
// //                       sx={{
// //                         display: "flex",
// //                         flexDirection: "column",
// //                         alignItems: "center",
// //                         justifyContent: "center",
// //                         py: 8,
// //                       }}
// //                     >
// //                       <Box
// //                         sx={{
// //                           width: 120,
// //                           height: 120,
// //                           mb: 3,
// //                           display: "flex",
// //                           alignItems: "center",
// //                           justifyContent: "center",
// //                         }}
// //                       >
// //                         <svg
// //                           width="120"
// //                           height="120"
// //                           viewBox="0 0 120 120"
// //                           fill="none"
// //                           xmlns="http://www.w3.org/2000/svg"
// //                         >
// //                           <circle cx="60" cy="60" r="50" fill="#F3F4F6" />
// //                           <path
// //                             d="M60 35C48.954 35 40 43.954 40 55C40 66.046 48.954 75 60 75C71.046 75 80 66.046 80 55C80 43.954 71.046 35 60 35ZM60 45C64.418 45 68 48.582 68 53C68 57.418 64.418 61 60 61C55.582 61 52 57.418 52 53C52 48.582 55.582 45 60 45Z"
// //                             fill="#D1D5DB"
// //                           />
// //                           <path
// //                             d="M60 85C45.088 85 32.5 72.412 32.5 57.5V52.5C32.5 50.567 34.067 49 36 49H84C85.933 49 87.5 50.567 87.5 52.5V57.5C87.5 72.412 74.912 85 60 85Z"
// //                             fill="#D1D5DB"
// //                           />
// //                         </svg>
// //                       </Box>
// //                       <Typography variant="h6" sx={{ color: "#374151", fontWeight: 600, mb: 1 }}>
// //                         No learners found
// //                       </Typography>
// //                       <Typography variant="body2" sx={{ color: "#6B7280" }}>
// //                         Use filters above to search for students
// //                       </Typography>
// //                     </Box>
// //                   </TableCell>
// //                 </TableRow>
// //               </TableBody>
// //             </Table>
// //           </TableContainer>
// //         </Paper>
// //       </Box>

// //       {/* Footer */}
// //       <Box
// //         sx={{
// //           py: 2,
// //           textAlign: "center",
// //           backgroundColor: "#F9FAFB",
// //           borderTop: "1px solid #E5E7EB",
// //         }}
// //       >
// //         <Typography variant="body2" sx={{ color: "#6B7280" }}>
// //           © 2025 Education Management System
// //         </Typography>
// //       </Box>
// //     </Box>
// //   )
// // }
// "use client"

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
// import Sidebar from "./Sidebar"
// import Header from "./Header"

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

// export default function LearnerInformation() {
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
