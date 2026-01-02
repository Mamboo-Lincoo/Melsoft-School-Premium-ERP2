// "use client"

// import { useState } from "react"
// import { useNavigate } from "react-router-dom"
// import Drawer from "@mui/material/Drawer"
// import List from "@mui/material/List"
// import ListItem from "@mui/material/ListItem"
// import ListItemButton from "@mui/material/ListItemButton"
// import ListItemIcon from "@mui/material/ListItemIcon"
// import ListItemText from "@mui/material/ListItemText"
// import Box from "@mui/material/Box"
// import Typography from "@mui/material/Typography"
// import Collapse from "@mui/material/Collapse"
// import ExpandLess from "@mui/icons-material/ExpandLess"
// import ExpandMore from "@mui/icons-material/ExpandMore"
// import DashboardIcon from "@mui/icons-material/Dashboard"
// import PersonIcon from "@mui/icons-material/Person"
// import SchoolIcon from "@mui/icons-material/School"
// import PaymentIcon from "@mui/icons-material/Payment"
// import AttachMoneyIcon from "@mui/icons-material/AttachMoney"
// import AccountBalanceIcon from "@mui/icons-material/AccountBalance"
// import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet"
// import SyncAltIcon from "@mui/icons-material/SyncAlt"
// import BookIcon from "@mui/icons-material/Book"
// import CheckroomIcon from "@mui/icons-material/Checkroom"
// import HotelIcon from "@mui/icons-material/Hotel"
// import AccessTimeIcon from "@mui/icons-material/AccessTime"
// import DirectionsBusIcon from "@mui/icons-material/DirectionsBus"
// import LocalHospitalIcon from "@mui/icons-material/LocalHospital"
// import AssignmentIcon from "@mui/icons-material/Assignment"
// import SportsIcon from "@mui/icons-material/Sports"
// import MenuBookIcon from "@mui/icons-material/MenuBook"
// import InventoryIcon from "@mui/icons-material/Inventory"
// import CloudDownloadIcon from "@mui/icons-material/CloudDownload"
// import MessageIcon from "@mui/icons-material/Message"
// import SecurityIcon from "@mui/icons-material/Security"
// import PeopleIcon from "@mui/icons-material/People"
// import WorkIcon from "@mui/icons-material/Work"
// import BusinessIcon from "@mui/icons-material/Business"
// import AssessmentIcon from "@mui/icons-material/Assessment"
// import PointOfSaleIcon from "@mui/icons-material/PointOfSale"
// import MonetizationOnIcon from "@mui/icons-material/MonetizationOn"
// import InsightsIcon from "@mui/icons-material/Insights"
// import SettingsIcon from "@mui/icons-material/Settings"

// export default function Sidebar({ open, drawerWidth, mobileOpen, handleDrawerToggle }) {
//   const [expandedItems, setExpandedItems] = useState({})
//   const navigate = useNavigate()

//   const handleToggle = (itemText) => {
//     setExpandedItems((prev) => ({
//       ...prev,
//       [itemText]: !prev[itemText],
//     }))
//   }

//   const handleNavigation = (path) => {
//     if (path) {
//       navigate(path)
//       if (mobileOpen && handleDrawerToggle && window.innerWidth < 900) {
//         handleDrawerToggle() 
//       }
//     }
//   }

//   const menuItems = [
//     { text: "Dashboard", icon: DashboardIcon, path: "/dashboard" },
//     {
//       text: "Learner Information",
//       icon: PersonIcon,
//       submenu: [
//         { text: "Learner Details", path: "/learner-information" },
//         { text: "Learner Admission", path: "/learner-admission" },
//         { text: "Learner History" },
//         { text: "Learner Login Credential" },
//         { text: "Learner Categories" },
//         { text: "Disabled Learner" },
//       ],
//     },
//     {
//       text: "Academics",
//       icon: SchoolIcon,
//       submenu: [
//         { text: "Learner Time Table" },
//         { text: "Assign Learner Teacher" },
//         { text: "Assign Subjects" },
//         { text: "Promote Learner" },
//         { text: "Subjects" },
//         { text: "Level" },
//         { text: "Class" },
//       ],
//     },
//     {
//       text: "Billing Management",
//       icon: PaymentIcon,
//       submenu: [
//         { text: "Invoicing" },
//         { text: "Receipting" },
//         { text: "Search Bill Payment" },
//         { text: "Search Due Bill" },
//         { text: "Bill Master" },
//         { text: "Bill Group" },
//         { text: "Bill Type" },
//         { text: "Payment" },
//         { text: "Bill Discount" },
//         { text: "Bill Carry Forward" },
//       ],
//     },
//     {
//       text: "Multi-Currency",
//       icon: AttachMoneyIcon,
//       submenu: [
//         { text: "Currency" },
//         { text: "Foreign Currency" },
//         { text: "Home Credentials" },
//         { text: "Daily Rates" },
//         { text: "History Rates" },
//       ],
//     },
//     {
//       text: "General Ledger",
//       icon: AccountBalanceIcon,
//       submenu: [{ text: "Account Type" }, { text: "GL Account" }, { text: "Sub Account" }],
//     },
//     {
//       text: "Cash Book",
//       icon: AccountBalanceWalletIcon,
//       submenu: [
//         { text: "Cash Book Account" },
//         { text: "Cash Book Processing" },
//         { text: "Cash Book Report" },
//         { text: "Make Deposits" },
//         { text: "Undeposited Funds" },
//       ],
//     },
//     {
//       text: "Bank Reconciliation",
//       icon: SyncAltIcon,
//       submenu: [{ text: "Bank Year" }, { text: "Reconcile Statement" }, { text: "Statement Report" }],
//     },
//     {
//       text: "Journal",
//       icon: BookIcon,
//       submenu: [{ text: "Journal Account" }, { text: "Journal Processing" }, { text: "Journal Report" }],
//     },
//     {
//       text: "Uniforms",
//       icon: CheckroomIcon,
//       submenu: [
//         { text: "Types" },
//         { text: "Groups" },
//         { text: "Values" },
//         { text: "Ware House" },
//         { text: "Add Item" },
//         { text: "Uniform POS" },
//         { text: "Uniform Receipting" },
//         { text: "Uniform Statement" },
//       ],
//     },
//     {
//       text: "Dormitory",
//       icon: HotelIcon,
//       submenu: [
//         { text: "Dormitory Rooms" },
//         { text: "Room Type" },
//         { text: "Dormitory" },
//         { text: "Learner Dormitory Report" },
//       ],
//     },
//     {
//       text: "Attendance",
//       icon: AccessTimeIcon,
//       submenu: [{ text: "Learner Attendance" }, { text: "Attendance By Date" }, { text: "Attendance Report" }],
//     },
//     {
//       text: "Transport",
//       icon: DirectionsBusIcon,
//       submenu: [
//         { text: "Routes" },
//         { text: "Vehicles" },
//         { text: "Assign Vehicle" },
//         { text: "Learner Transport Report" },
//       ],
//     },
//     {
//       text: "Medical",
//       icon: LocalHospitalIcon,
//       submenu: [{ text: "Medical Practitioner" }, { text: "Allergies" }, { text: "Medical Details" }],
//     },
//     {
//       text: "Homework",
//       icon: AssignmentIcon,
//       submenu: [{ text: "Homework" }, { text: "Homework Report" }],
//     },
//     { text: "Sport", icon: SportsIcon },
//     { text: "Library", icon: MenuBookIcon },
//     { text: "Inventory", icon: InventoryIcon },
//     { text: "Download Centre", icon: CloudDownloadIcon },
//     { text: "Messages", icon: MessageIcon },
//     { text: "Examinations", icon: SchoolIcon },
//     { text: "Discipline", icon: SecurityIcon },
//     { text: "Certificate", icon: SchoolIcon },
//     { text: "HR & Payroll", icon: PeopleIcon },
//     { text: "Customer", icon: PeopleIcon },
//     { text: "Supplier", icon: WorkIcon },
//     { text: "MV Expenses", icon: AttachMoneyIcon },
//     { text: "Fixed Assets", icon: BusinessIcon },
//     { text: "Reports", icon: AssessmentIcon },
//     { text: "Fixed Assets Reports", icon: PointOfSaleIcon },
//     { text: "Financial Reports", icon: MonetizationOnIcon },
//     { text: "BI Reports", icon: InsightsIcon },
//     { text: "System Settings", icon: SettingsIcon },
//   ]

//   const drawerContent = (
//     <Box
//       sx={{
//         backgroundColor: "#10B981",
//         height: "100%",
//         overflowY: "auto",
//       }}
//     >
//       {/* Header */}
//       <Box
//         sx={{
//           p: { xs: 2, md: 3 },
//           display: "flex",
//           alignItems: "center",
//           gap: 1,
//           borderBottom: "2px solid #059669",
//         }}
//       >
//         {/* <Box
//           sx={{
//             width: { xs: 20, sm: 30 },
//             height: { xs: 20, sm: 30 },
//             borderRadius: "50%",
//             background: "#FFFFFF",
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//           }}
//         >
//           <img src="s-favican.png" alt="School Logo" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
//         </Box> */}
//         <Typography
//           variant="h6"
//           sx={{
//             fontWeight: "bold",
//             color: "#FFFFFF",
//             fontSize: { xs: "1.1rem", md: "1.25rem" },
//           }}
//         >
//           Melsoft School
//         </Typography>
//         <Typography
//           variant="body2"
//           sx={{
//             color: "#FFFFFF",
//             fontWeight: "bold",
//             fontSize: { xs: "1.1rem", md: "1.25rem" },
//           }}
//         >
//           Premium
//         </Typography>
//       </Box>

//       {/* Menu Items */}
//       <List sx={{ px: 1, py: 2 }}>
//         {menuItems.map((item, index) => (
//           <div key={index}>
//             <ListItem disablePadding sx={{ mb: 0.5 }}>
//               <ListItemButton
//                 sx={{
//                   borderRadius: 2,
//                   backgroundColor: "transparent",
//                   "&:hover": {
//                     backgroundColor: "rgba(0, 0, 0, 0.2)",
//                     "& .MuiListItemIcon-root": {
//                       color: "#FF6B35",
//                     },
//                     "& .MuiListItemText-primary": {
//                       color: "#FF6B35",
//                     },
//                   },
//                   py: 1.5,
//                 }}
//                 onClick={() => {
//                   if (item.submenu) {
//                     handleToggle(item.text)
//                   } else {
//                     handleNavigation(item.path)
//                   }
//                 }}
//               >
//                 <ListItemIcon
//                   sx={{
//                     minWidth: 40,
//                     color: "#FFFFFF",
//                   }}
//                 >
//                   <item.icon fontSize="small" />
//                 </ListItemIcon>
//                 <ListItemText
//                   primary={item.text}
//                   primaryTypographyProps={{
//                     fontSize: "0.875rem",
//                     fontWeight: 400,
//                     color: "#FFFFFF",
//                   }}
//                 />
//                 {item.submenu && (
//                   <Box sx={{ color: "#FFFFFF" }}>{expandedItems[item.text] ? <ExpandLess /> : <ExpandMore />}</Box>
//                 )}
//               </ListItemButton>
//             </ListItem>

//             {/* Submenu */}
//             {item.submenu && (
//               <Collapse in={expandedItems[item.text]} timeout="auto" unmountOnExit>
//                 <List component="div" disablePadding>
//                   {item.submenu.map((subItem, subIndex) => (
//                     <ListItem key={subIndex} disablePadding sx={{ mb: 0.5 }}>
//                       <ListItemButton
//                         sx={{
//                           borderRadius: 2,
//                           pl: 7,
//                           backgroundColor: "transparent",
//                           "&:hover": {
//                             backgroundColor: "rgba(0, 0, 0, 0.2)",
//                             "& .MuiListItemText-primary": {
//                               color: "#FF6B35",
//                             },
//                           },
//                           py: 1,
//                         }}
//                         onClick={() => handleNavigation(subItem.path)}
//                       >
//                         <ListItemText
//                           primary={subItem.text}
//                           primaryTypographyProps={{
//                             fontSize: "0.8125rem",
//                             fontWeight: 400,
//                             color: "#FFFFFF",
//                           }}
//                         />
//                       </ListItemButton>
//                     </ListItem>
//                   ))}
//                 </List>
//               </Collapse>
//             )}
//           </div>
//         ))}
//       </List>
//     </Box>
//   )

//   return (
//     <Box
//       component="nav"
//       sx={{
//         width: { md: drawerWidth },
//         flexShrink: { md: 0 },
//       }}
//     >
//       {/* Mobile Drawer */}
//       <Drawer
//         variant="temporary"
//         open={mobileOpen}
//         onClose={handleDrawerToggle}
//         ModalProps={{
//           keepMounted: true,
//         }}
//         sx={{
//           display: { xs: "block", md: "none" },
//           "& .MuiDrawer-paper": {
//             width: drawerWidth,
//             boxSizing: "border-box",
//             backgroundColor: "#10B981",
//             borderRight: "2px solid #059669",
//           },
//         }}
//       >
//         {drawerContent}
//       </Drawer>

//       {/* Desktop Drawer */}
//       <Drawer
//         variant="permanent"
//         sx={{
//           display: { xs: "none", md: "block" },
//           "& .MuiDrawer-paper": {
//             width: drawerWidth,
//             boxSizing: "border-box",
//             backgroundColor: "#10B981",
//             borderRight: "2px solid #059669",
//           },
//         }}
//         open
//       >
//         {drawerContent}
//       </Drawer>
//     </Box>
//   )
// }

"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import Drawer from "@mui/material/Drawer"
import List from "@mui/material/List"
import ListItem from "@mui/material/ListItem"
import ListItemButton from "@mui/material/ListItemButton"
import ListItemIcon from "@mui/material/ListItemIcon"
import ListItemText from "@mui/material/ListItemText"
import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import Collapse from "@mui/material/Collapse"
import ExpandLess from "@mui/icons-material/ExpandLess"
import ExpandMore from "@mui/icons-material/ExpandMore"
import DashboardIcon from "@mui/icons-material/Dashboard"
import PersonIcon from "@mui/icons-material/Person"
import SchoolIcon from "@mui/icons-material/School"
import PaymentIcon from "@mui/icons-material/Payment"
import AttachMoneyIcon from "@mui/icons-material/AttachMoney"
import AccountBalanceIcon from "@mui/icons-material/AccountBalance"
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet"
import SyncAltIcon from "@mui/icons-material/SyncAlt"
import BookIcon from "@mui/icons-material/Book"
import CheckroomIcon from "@mui/icons-material/Checkroom"
import HotelIcon from "@mui/icons-material/Hotel"
import AccessTimeIcon from "@mui/icons-material/AccessTime"
import DirectionsBusIcon from "@mui/icons-material/DirectionsBus"
import LocalHospitalIcon from "@mui/icons-material/LocalHospital"
import AssignmentIcon from "@mui/icons-material/Assignment"
import SportsIcon from "@mui/icons-material/Sports"
import MenuBookIcon from "@mui/icons-material/MenuBook"
import InventoryIcon from "@mui/icons-material/Inventory"
import CloudDownloadIcon from "@mui/icons-material/CloudDownload"
import MessageIcon from "@mui/icons-material/Message"
import SecurityIcon from "@mui/icons-material/Security"
import PeopleIcon from "@mui/icons-material/People"
import WorkIcon from "@mui/icons-material/Work"
import BusinessIcon from "@mui/icons-material/Business"
import AssessmentIcon from "@mui/icons-material/Assessment"
import PointOfSaleIcon from "@mui/icons-material/PointOfSale"
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn"
import InsightsIcon from "@mui/icons-material/Insights"
import SettingsIcon from "@mui/icons-material/Settings"

export default function Sidebar({ open, drawerWidth, mobileOpen, handleDrawerToggle }) {
  const [expandedItems, setExpandedItems] = useState({})
  const navigate = useNavigate()

  const handleToggle = (itemText) => {
    setExpandedItems((prev) => ({
      ...prev,
      [itemText]: !prev[itemText],
    }))
  }

  const handleNavigation = (path) => {
    if (path) {
      navigate(path)
      if (mobileOpen && handleDrawerToggle && window.innerWidth < 900) {
        handleDrawerToggle()
      }
    }
  }

  const menuItems = [
    { text: "Dashboard", icon: DashboardIcon, path: "/dashboard" },
    {
      text: "Learner Information",
      icon: PersonIcon,
      submenu: [
        { text: "Learner Details", path: "/learner-information" },
        { text: "Learner Admission", path: "/learner-admission" },
        { text: "Learner History" },
        { text: "Learner Login Credential" },
        { text: "Learner Categories" },
        { text: "Disabled Learner" },
      ],
    },
    {
      text: "Academics",
      icon: SchoolIcon,
      submenu: [
        { text: "Learner Time Table" },
        { text: "Assign Learner Teacher" },
        { text: "Assign Subjects" },
        { text: "Promote Learner" },
        { text: "Subjects" },
        { text: "Level" },
        { text: "Class" },
      ],
    },
    {
      text: "Billing Management",
      icon: PaymentIcon,
      submenu: [
        { text: "Invoicing" },
        { text: "Receipting" },
        { text: "Search Bill Payment" },
        { text: "Search Due Bill" },
        { text: "Bill Master" },
        { text: "Bill Group" },
        { text: "Bill Type" },
        { text: "Payment" },
        { text: "Bill Discount" },
        { text: "Bill Carry Forward" },
      ],
    },
    {
      text: "Multi-Currency",
      icon: AttachMoneyIcon,
      submenu: [
        { text: "Currency" },
        { text: "Foreign Currency" },
        { text: "Home Credentials" },
        { text: "Daily Rates" },
        { text: "History Rates" },
      ],
    },
    {
      text: "General Ledger",
      icon: AccountBalanceIcon,
      submenu: [{ text: "Account Type" }, { text: "GL Account" }, { text: "Sub Account" }],
    },
    {
      text: "Cash Book",
      icon: AccountBalanceWalletIcon,
      submenu: [
        { text: "Cash Book Account" },
        { text: "Cash Book Processing" },
        { text: "Cash Book Report" },
        { text: "Make Deposits" },
        { text: "Undeposited Funds" },
      ],
    },
    {
      text: "Bank Reconciliation",
      icon: SyncAltIcon,
      submenu: [{ text: "Bank Year" }, { text: "Reconcile Statement" }, { text: "Statement Report" }],
    },
    {
      text: "Journal",
      icon: BookIcon,
      submenu: [{ text: "Journal Account" }, { text: "Journal Processing" }, { text: "Journal Report" }],
    },
    {
      text: "Uniforms",
      icon: CheckroomIcon,
      submenu: [
        { text: "Types" },
        { text: "Groups" },
        { text: "Values" },
        { text: "Ware House" },
        { text: "Add Item" },
        { text: "Uniform POS" },
        { text: "Uniform Receipting" },
        { text: "Uniform Statement" },
      ],
    },
    {
      text: "Dormitory",
      icon: HotelIcon,
      submenu: [
        { text: "Dormitory Rooms" },
        { text: "Room Type" },
        { text: "Dormitory" },
        { text: "Learner Dormitory Report" },
      ],
    },
    {
      text: "Attendance",
      icon: AccessTimeIcon,
      submenu: [{ text: "Learner Attendance" }, { text: "Attendance By Date" }, { text: "Attendance Report" }],
    },
    {
      text: "Transport",
      icon: DirectionsBusIcon,
      submenu: [
        { text: "Routes" },
        { text: "Vehicles" },
        { text: "Assign Vehicle" },
        { text: "Learner Transport Report" },
      ],
    },
    {
      text: "Medical",
      icon: LocalHospitalIcon,
      submenu: [{ text: "Medical Practitioner" }, { text: "Allergies" }, { text: "Medical Details" }],
    },
    {
      text: "Homework",
      icon: AssignmentIcon,
      submenu: [{ text: "Homework" }, { text: "Homework Report" }],
    },
    { text: "Sport", icon: SportsIcon },
    { text: "Library", icon: MenuBookIcon },
    { text: "Inventory", icon: InventoryIcon },
    { text: "Download Centre", icon: CloudDownloadIcon },
    { text: "Messages", icon: MessageIcon },
    { text: "Examinations", icon: SchoolIcon },
    { text: "Discipline", icon: SecurityIcon },
    { text: "Certificate", icon: SchoolIcon },
    { text: "HR & Payroll", icon: PeopleIcon },
    { text: "Customer", icon: PeopleIcon },
    { text: "Supplier", icon: WorkIcon },
    { text: "MV Expenses", icon: AttachMoneyIcon },
    { text: "Fixed Assets", icon: BusinessIcon },
    { text: "Reports", icon: AssessmentIcon },
    { text: "Fixed Assets Reports", icon: PointOfSaleIcon },
    { text: "Financial Reports", icon: MonetizationOnIcon },
    { text: "BI Reports", icon: InsightsIcon },
    { text: "System Settings", icon: SettingsIcon },
  ]

  const drawerContent = (
    <Box
      sx={{
        backgroundColor: "#10B981",
        height: "100%",
        overflowY: "auto",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          p: { xs: 2, md: 3 },
          display: "flex",
          alignItems: "center",
          gap: 1,
          borderBottom: "2px solid #059669",
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontWeight: "bold",
            color: "#FFFFFF",
            fontSize: { xs: "1.1rem", md: "1.25rem" },
          }}
        >
          Melsoft School
        </Typography>
        <Typography
          variant="body2"
          sx={{
            color: "#FFFFFF",
            fontWeight: "bold",
            fontSize: { xs: "1.1rem", md: "1.25rem" },
          }}
        >
          Premium
        </Typography>
      </Box>

      {/* Menu Items */}
      <List sx={{ px: 1, py: 2 }}>
        {menuItems.map((item, index) => (
          <div key={index}>
            <ListItem disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                sx={{
                  borderRadius: 2,
                  backgroundColor: "transparent",
                  "&:hover": {
                    backgroundColor: "rgba(0, 0, 0, 0.2)",
                    "& .MuiListItemIcon-root": {
                      color: "#FF6B35",
                    },
                    "& .MuiListItemText-primary": {
                      color: "#FF6B35",
                    },
                  },
                  py: 1.5,
                }}
                onClick={() => {
                  if (item.submenu) {
                    handleToggle(item.text)
                  } else {
                    handleNavigation(item.path)
                  }
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 40,
                    color: "#FFFFFF",
                  }}
                >
                  <item.icon fontSize="small" />
                </ListItemIcon>
                <ListItemText
                  primary={item.text}
                  primaryTypographyProps={{
                    fontSize: "0.875rem",
                    fontWeight: 400,
                    color: "#FFFFFF",
                  }}
                />
                {item.submenu && (
                  <Box sx={{ color: "#FFFFFF" }}>{expandedItems[item.text] ? <ExpandLess /> : <ExpandMore />}</Box>
                )}
              </ListItemButton>
            </ListItem>

            {/* Submenu */}
            {item.submenu && (
              <Collapse in={expandedItems[item.text]} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                  {item.submenu.map((subItem, subIndex) => (
                    <ListItem key={subIndex} disablePadding sx={{ mb: 0.5 }}>
                      <ListItemButton
                        sx={{
                          borderRadius: 2,
                          pl: 7,
                          backgroundColor: "transparent",
                          "&:hover": {
                            backgroundColor: "rgba(0, 0, 0, 0.2)",
                            "& .MuiListItemText-primary": {
                              color: "#FF6B35",
                            },
                          },
                          py: 1,
                        }}
                        onClick={() => handleNavigation(subItem.path)}
                      >
                        <ListItemText
                          primary={subItem.text}
                          primaryTypographyProps={{
                            fontSize: "0.8125rem",
                            fontWeight: 400,
                            color: "#FFFFFF",
                          }}
                        />
                      </ListItemButton>
                    </ListItem>
                  ))}
                </List>
              </Collapse>
            )}
          </div>
        ))}
      </List>
    </Box>
  )

  return (
    <Box
      component="nav"
      sx={{
        width: { md: drawerWidth },
        flexShrink: { md: 0 },
      }}
    >
      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            backgroundColor: "#10B981",
            borderRight: "2px solid #059669",
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Desktop Drawer */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", md: "block" },
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            backgroundColor: "#10B981",
            borderRight: "2px solid #059669",
          },
        }}
        open
      >
        {drawerContent}
      </Drawer>
    </Box>
  )
}
