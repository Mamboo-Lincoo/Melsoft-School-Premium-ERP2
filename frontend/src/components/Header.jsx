// // "use client"

// // import AppBar from "@mui/material/AppBar"
// // import Toolbar from "@mui/material/Toolbar"
// // import InputBase from "@mui/material/InputBase"
// // import IconButton from "@mui/material/IconButton"
// // import Badge from "@mui/material/Badge"
// // import Avatar from "@mui/material/Avatar"
// // import Box from "@mui/material/Box"
// // import Typography from "@mui/material/Typography"
// // import Menu from "@mui/material/Menu"
// // import MenuItem from "@mui/material/MenuItem"
// // import SearchIcon from "@mui/icons-material/Search"
// // import CalendarTodayIcon from "@mui/icons-material/CalendarToday"
// // import ViewModuleIcon from "@mui/icons-material/ViewModule"
// // import NotificationsIcon from "@mui/icons-material/Notifications"
// // import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown"
// // import LogoutIcon from "@mui/icons-material/Logout"
// // import MenuIcon from "@mui/icons-material/Menu"
// // import { useNavigate } from "react-router-dom"
// // import { useMessages } from "../context/MessageContext"
// // import { useState } from "react"

// // function Header({ onMenuClick }) {
// //   const navigate = useNavigate()
// //   const { unreadCount } = useMessages()
// //   const [anchorEl, setAnchorEl] = useState(null)
// //   const openMenu = Boolean(anchorEl)

// //   const handleNotificationClick = () => {
// //     navigate("/chat")
// //   }

// //   const handleUserMenuClick = (event) => {
// //     setAnchorEl(event.currentTarget)
// //   }

// //   const handleUserMenuClose = () => {
// //     setAnchorEl(null)
// //   }

// //   const handleLogout = () => {
// //     // Clear authentication from localStorage
// //     localStorage.removeItem("isAuthenticated")
// //     localStorage.removeItem("userEmail")

// //     // Close menu
// //     handleUserMenuClose()

// //     // Redirect to login page
// //     navigate("/login")
// //   }

// //   return (
// //     <AppBar
// //       position="sticky"
// //       elevation={0}
// //       sx={{
// //         backgroundColor: "#10B981", // Green background
// //         borderBottom: "2px solid #059669", // Darker green border
// //       }}
// //     >
// //       <Toolbar
// //         sx={{
// //           justifyContent: "space-between",
// //           py: { xs: 0.5, md: 1 },
// //           px: { xs: 1, sm: 2 },
// //           minHeight: { xs: 56, sm: 64 },
// //         }}
// //       >
// //         <IconButton
// //           color="inherit"
// //           aria-label="open drawer"
// //           edge="start"
// //           onClick={onMenuClick}
// //           sx={{
// //             mr: 2,
// //             display: { md: "none" },
// //             color: "#FFFFFF", // White icon
// //           }}
// //         >
// //           <MenuIcon />
// //         </IconButton>

// //         {/* Search Bar */}
// //         <Box
// //           sx={{
// //             display: "flex",
// //             alignItems: "center",
// //             backgroundColor: "#059669", // Darker green for contrast
// //             borderRadius: 2,
// //             px: { xs: 1.5, sm: 2 },
// //             py: { xs: 0.75, sm: 1 },
// //             width: "100%",
// //             maxWidth: { xs: 200, sm: 300, md: 400 },
// //           }}
// //         >
// //           <SearchIcon sx={{ color: "#FFFFFF", mr: { xs: 0.5, sm: 1 } }} />
// //           <InputBase
// //             placeholder="Search modules, students..."
// //             sx={{
// //               flex: 1,
// //               color: "#FFFFFF", // White text
// //               fontSize: { xs: "0.75rem", sm: "0.875rem" },
// //               "& input::placeholder": {
// //                 fontSize: { xs: "0.7rem", sm: "0.875rem" },
// //                 color: "#D1FAE5", // Light green placeholder
// //                 opacity: 0.8,
// //               },
// //             }}
// //           />
// //         </Box>

// //         {/* Right Side Icons and User Profile */}
// //         <Box sx={{ display: "flex", alignItems: "center", gap: { xs: 0.5, sm: 1, md: 2 } }}>
// //           <IconButton size="small" sx={{ display: { xs: "none", sm: "inline-flex" } }}>
// //             <CalendarTodayIcon sx={{ color: "#FFFFFF", fontSize: { sm: 20, md: 24 } }} />
// //           </IconButton>

// //           <IconButton size="small" sx={{ display: { xs: "none", sm: "inline-flex" } }}>
// //             <ViewModuleIcon sx={{ color: "#FFFFFF", fontSize: { sm: 20, md: 24 } }} />
// //           </IconButton>

// //           {/* Notifications with Badge */}
// //           <IconButton
// //             size="small"
// //             onClick={handleNotificationClick}
// //             sx={{
// //               cursor: "pointer",
// //               "&:hover": {
// //                 backgroundColor: "rgba(255, 255, 255, 0.1)", // Light white hover
// //               },
// //             }}
// //           >
// //             <Badge
// //               badgeContent={unreadCount}
// //               color="error"
// //               sx={{
// //                 "& .MuiBadge-badge": {
// //                   fontSize: "0.625rem",
// //                   height: { xs: 16, sm: 18 },
// //                   minWidth: { xs: 16, sm: 18 },
// //                 },
// //               }}
// //             >
// //               <NotificationsIcon sx={{ color: "#FFFFFF", fontSize: { xs: 20, md: 24 } }} />
// //             </Badge>
// //           </IconButton>

// //           {/* User Profile */}
// //           <Box
// //             sx={{
// //               display: "flex",
// //               alignItems: "center",
// //               gap: { xs: 0.5, sm: 1, md: 1.5 },
// //               cursor: "pointer",
// //               "&:hover": {
// //                 opacity: 0.9,
// //               },
// //             }}
// //             onClick={handleUserMenuClick}
// //           >
// //             <Avatar
// //               src="https://i.pravatar.cc/150?img=12"
// //               sx={{ width: { xs: 32, sm: 36, md: 40 }, height: { xs: 32, sm: 36, md: 40 } }}
// //             />
// //             <Box sx={{ display: { xs: "none", sm: "block" } }}>
// //               <Typography
// //                 variant="body2"
// //                 sx={{
// //                   fontWeight: 600,
// //                   color: "#FFFFFF", // White text
// //                   lineHeight: 1.2,
// //                   fontSize: { sm: "0.8rem", md: "0.875rem" },
// //                 }}
// //               >
// //                 Admin User
// //               </Typography>
// //               <Typography
// //                 variant="caption"
// //                 sx={{
// //                   color: "#D1FAE5", // Light green text
// //                   fontSize: { sm: "0.7rem", md: "0.75rem" },
// //                 }}
// //               >
// //                 Administrator
// //               </Typography>
// //             </Box>
// //             <KeyboardArrowDownIcon sx={{ color: "#FFFFFF", fontSize: { xs: 18, md: 20 } }} />
// //           </Box>

// //           <Menu
// //             anchorEl={anchorEl}
// //             open={openMenu}
// //             onClose={handleUserMenuClose}
// //             transformOrigin={{ horizontal: "right", vertical: "top" }}
// //             anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
// //             PaperProps={{
// //               sx: {
// //                 mt: 1,
// //                 minWidth: 200,
// //               },
// //             }}
// //           >
// //             <MenuItem onClick={handleLogout}>
// //               <LogoutIcon sx={{ mr: 1, fontSize: 20 }} />
// //               Logout
// //             </MenuItem>
// //           </Menu>
// //         </Box>
// //       </Toolbar>
// //     </AppBar>
// //   )
// // }

// // export default Header
// "use client"

// import AppBar from "@mui/material/AppBar"
// import Toolbar from "@mui/material/Toolbar"
// import InputBase from "@mui/material/InputBase"
// import IconButton from "@mui/material/IconButton"
// import Badge from "@mui/material/Badge"
// import Avatar from "@mui/material/Avatar"
// import Box from "@mui/material/Box"
// import Typography from "@mui/material/Typography"
// import Menu from "@mui/material/Menu"
// import MenuItem from "@mui/material/MenuItem"
// import SearchIcon from "@mui/icons-material/Search"
// import CalendarTodayIcon from "@mui/icons-material/CalendarToday"
// import ViewModuleIcon from "@mui/icons-material/ViewModule"
// import NotificationsIcon from "@mui/icons-material/Notifications"
// import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown"
// import LogoutIcon from "@mui/icons-material/Logout"
// import MenuIcon from "@mui/icons-material/Menu"
// import { useNavigate } from "react-router-dom"
// import { useState } from "react"

// function Header({ onMenuClick }) {
//   const navigate = useNavigate()
//   const unreadCount = 0
//   const [anchorEl, setAnchorEl] = useState(null)
//   const openMenu = Boolean(anchorEl)

//   const handleNotificationClick = () => {
//     navigate("/chat")
//   }

//   const handleUserMenuClick = (event) => {
//     setAnchorEl(event.currentTarget)
//   }

//   const handleUserMenuClose = () => {
//     setAnchorEl(null)
//   }

//   const handleLogout = () => {
//     // Clear authentication from localStorage
//     localStorage.removeItem("isAuthenticated")
//     localStorage.removeItem("userEmail")

//     // Close menu
//     handleUserMenuClose()

//     // Redirect to login page
//     navigate("/login")
//   }

//   return (
//     <AppBar
//       position="sticky"
//       elevation={0}
//       sx={{
//         backgroundColor: "#10B981",
//         borderBottom: "2px solid #059669",
//       }}
//     >
//       <Toolbar
//         sx={{
//           justifyContent: "space-between",
//           py: { xs: 0.5, md: 1 },
//           px: { xs: 1, sm: 2 },
//           minHeight: { xs: 56, sm: 64 },
//         }}
//       >
//         <IconButton
//           color="inherit"
//           aria-label="open drawer"
//           edge="start"
//           onClick={onMenuClick}
//           sx={{
//             mr: 2,
//             display: { md: "none" },
//             color: "#FFFFFF",
//           }}
//         >
//           <MenuIcon />
//         </IconButton>
//         <Typography
//           variant="body2"
//           sx={{
//             fontWeight: 'bold',
//             color: "#FFFFFF",
//             lineHeight: 1.2,
//             fontSize: { sm: "0.8rem", md: "1.5rem" },
//           }}
//         >
//           Melsoft School Premium ERP
//         </Typography>

//         {/* Search Bar */}
//         <Box
//           sx={{
//             display: "flex",
//             alignItems: "center",
//             backgroundColor: "#059669",
//             borderRadius: 2,
//             px: { xs: 1.5, sm: 2 },
//             py: { xs: 0.75, sm: 1 },
//             width: "100%",
//             maxWidth: { xs: 200, sm: 300, md: 400 },
//           }}
//         >
//           <SearchIcon sx={{ color: "#FFFFFF", mr: { xs: 0.5, sm: 1 } }} />
//           <InputBase
//             placeholder="Search modules, students..."
//             sx={{
//               flex: 1,
//               color: "#FFFFFF",
//               fontSize: { xs: "0.75rem", sm: "0.875rem" },
//               "& input::placeholder": {
//                 fontSize: { xs: "0.7rem", sm: "0.875rem" },
//                 color: "#D1FAE5",
//                 opacity: 0.8,
//               },
//             }}
//           />
//         </Box>

//         {/* Right Side Icons and User Profile */}
//         <Box sx={{ display: "flex", alignItems: "center", gap: { xs: 0.5, sm: 1, md: 2 } }}>
//           <IconButton size="small" sx={{ display: { xs: "none", sm: "inline-flex" } }}>
//             <CalendarTodayIcon sx={{ color: "#FFFFFF", fontSize: { sm: 20, md: 24 } }} />
//           </IconButton>

//           <IconButton size="small" sx={{ display: { xs: "none", sm: "inline-flex" } }}>
//             <ViewModuleIcon sx={{ color: "#FFFFFF", fontSize: { sm: 20, md: 24 } }} />
//           </IconButton>

//           {/* Notifications with Badge */}
//           <IconButton
//             size="small"
//             onClick={handleNotificationClick}
//             sx={{
//               cursor: "pointer",
//               "&:hover": {
//                 backgroundColor: "rgba(255, 255, 255, 0.1)",
//               },
//             }}
//           >
//             <Badge
//               badgeContent={unreadCount}
//               color="error"
//               sx={{
//                 "& .MuiBadge-badge": {
//                   fontSize: "0.625rem",
//                   height: { xs: 16, sm: 18 },
//                   minWidth: { xs: 16, sm: 18 },
//                 },
//               }}
//             >
//               <NotificationsIcon sx={{ color: "#FFFFFF", fontSize: { xs: 20, md: 24 } }} />
//             </Badge>
//           </IconButton>

//           {/* User Profile */}
//           <Box
//             sx={{
//               display: "flex",
//               alignItems: "center",
//               gap: { xs: 0.5, sm: 1, md: 1.5 },
//               cursor: "pointer",
//               "&:hover": {
//                 opacity: 0.9,
//               },
//             }}
//             onClick={handleUserMenuClick}
//           >
//             <Avatar
//               src="https://i.pravatar.cc/150?img=12"
//               sx={{ width: { xs: 32, sm: 36, md: 40 }, height: { xs: 32, sm: 36, md: 40 } }}
//             />
//             <Box sx={{ display: { xs: "none", sm: "block" } }}>
//               <Typography
//                 variant="body2"
//                 sx={{
//                   fontWeight: 600,
//                   color: "#FFFFFF",
//                   lineHeight: 1.2,
//                   fontSize: { sm: "0.8rem", md: "0.875rem" },
//                 }}
//               >
//                 Admin User
//               </Typography>
//               <Typography
//                 variant="caption"
//                 sx={{
//                   color: "#D1FAE5",
//                   fontSize: { sm: "0.7rem", md: "0.75rem" },
//                 }}
//               >
//                 LINCOLN   CHATIKOBO
//               </Typography>
//             </Box>
//             <KeyboardArrowDownIcon sx={{ color: "#FFFFFF", fontSize: { xs: 18, md: 20 } }} />
//           </Box>

//           <Menu
//             anchorEl={anchorEl}
//             open={openMenu}
//             onClose={handleUserMenuClose}
//             transformOrigin={{ horizontal: "right", vertical: "top" }}
//             anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
//             PaperProps={{
//               sx: {
//                 mt: 1,
//                 minWidth: 200,
//               },
//             }}
//           >
//             <MenuItem onClick={handleLogout}>
//               <LogoutIcon sx={{ mr: 1, fontSize: 20 }} />
//               Logout
//             </MenuItem>
//           </Menu>
//         </Box>
//       </Toolbar>
//     </AppBar>
//   )
// }

// export default Header
"use client"

import AppBar from "@mui/material/AppBar"
import Toolbar from "@mui/material/Toolbar"
import InputBase from "@mui/material/InputBase"
import IconButton from "@mui/material/IconButton"
import Badge from "@mui/material/Badge"
import Avatar from "@mui/material/Avatar"
import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import Menu from "@mui/material/Menu"
import MenuItem from "@mui/material/MenuItem"
import SearchIcon from "@mui/icons-material/Search"
import CalendarTodayIcon from "@mui/icons-material/CalendarToday"
import ViewModuleIcon from "@mui/icons-material/ViewModule"
import NotificationsIcon from "@mui/icons-material/Notifications"
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown"
import LogoutIcon from "@mui/icons-material/Logout"
import MenuIcon from "@mui/icons-material/Menu"
import { useNavigate } from "react-router-dom"
import { useState } from "react"

function Header({ onMenuClick }) {
  const navigate = useNavigate()
  const unreadCount = 0
  const [anchorEl, setAnchorEl] = useState(null)
  const openMenu = Boolean(anchorEl)

  const handleNotificationClick = () => {
    navigate("/chat")
  }

  const handleUserMenuClick = (event) => {
    setAnchorEl(event.currentTarget)
  }

  const handleUserMenuClose = () => {
    setAnchorEl(null)
  }

  const handleLogout = () => {
    // Clear authentication from localStorage
    localStorage.removeItem("isAuthenticated")
    localStorage.removeItem("userEmail")

    // Close menu
    handleUserMenuClose()

    // Redirect to login page
    navigate("/login")
  }

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: "#10B981",
        borderBottom: "2px solid #059669",
      }}
    >
      <Toolbar
        sx={{
          justifyContent: "space-between",
          py: { xs: 0.5, md: 1 },
          px: { xs: 1, sm: 2 },
          minHeight: { xs: 56, sm: 64 },
        }}
      >
        <IconButton
          color="inherit"
          aria-label="open drawer"
          edge="start"
          onClick={onMenuClick}
          sx={{
            mr: 2,
            display: { md: "none" },
            color: "#FFFFFF",
          }}
        >
          <MenuIcon />
        </IconButton>
        <Typography
          variant="body2"
          sx={{
            fontWeight: "bold",
            color: "#FFFFFF",
            lineHeight: 1.2,
            fontSize: { sm: "0.8rem", md: "1.5rem" },
          }}
        >
          Melsoft School Premium ERP
        </Typography>

        {/* Search Bar */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            backgroundColor: "#059669",
            borderRadius: 2,
            px: { xs: 1.5, sm: 2 },
            py: { xs: 0.75, sm: 1 },
            width: "100%",
            maxWidth: { xs: 200, sm: 300, md: 400 },
          }}
        >
          <SearchIcon sx={{ color: "#FFFFFF", mr: { xs: 0.5, sm: 1 } }} />
          <InputBase
            placeholder="Search modules, students..."
            sx={{
              flex: 1,
              color: "#FFFFFF",
              fontSize: { xs: "0.75rem", sm: "0.875rem" },
              "& input::placeholder": {
                fontSize: { xs: "0.7rem", sm: "0.875rem" },
                color: "#D1FAE5",
                opacity: 0.8,
              },
            }}
          />
        </Box>

        {/* Right Side Icons and User Profile */}
        <Box sx={{ display: "flex", alignItems: "center", gap: { xs: 0.5, sm: 1, md: 2 } }}>
          <IconButton size="small" sx={{ display: { xs: "none", sm: "inline-flex" } }}>
            <CalendarTodayIcon sx={{ color: "#FFFFFF", fontSize: { sm: 20, md: 24 } }} />
          </IconButton>

          <IconButton size="small" sx={{ display: { xs: "none", sm: "inline-flex" } }}>
            <ViewModuleIcon sx={{ color: "#FFFFFF", fontSize: { sm: 20, md: 24 } }} />
          </IconButton>

          {/* Notifications with Badge */}
          <IconButton
            size="small"
            onClick={handleNotificationClick}
            sx={{
              cursor: "pointer",
              "&:hover": {
                backgroundColor: "rgba(255, 255, 255, 0.1)",
              },
            }}
          >
            <Badge
              badgeContent={unreadCount}
              color="error"
              sx={{
                "& .MuiBadge-badge": {
                  fontSize: "0.625rem",
                  height: { xs: 16, sm: 18 },
                  minWidth: { xs: 16, sm: 18 },
                },
              }}
            >
              <NotificationsIcon sx={{ color: "#FFFFFF", fontSize: { xs: 20, md: 24 } }} />
            </Badge>
          </IconButton>

          {/* User Profile */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: { xs: 0.5, sm: 1, md: 1.5 },
              cursor: "pointer",
              "&:hover": {
                opacity: 0.9,
              },
            }}
            onClick={handleUserMenuClick}
          >
            <Avatar
              src="https://i.pravatar.cc/150?img=12"
              sx={{ width: { xs: 32, sm: 36, md: 40 }, height: { xs: 32, sm: 36, md: 40 } }}
            />
            <Box sx={{ display: { xs: "none", sm: "block" } }}>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 600,
                  color: "#FFFFFF",
                  lineHeight: 1.2,
                  fontSize: { sm: "0.8rem", md: "0.875rem" },
                }}
              >
                Admin User
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: "#D1FAE5",
                  fontSize: { sm: "0.7rem", md: "0.75rem" },
                }}
              >
                LINCOLN CHATIKOBO
              </Typography>
            </Box>
            <KeyboardArrowDownIcon sx={{ color: "#FFFFFF", fontSize: { xs: 18, md: 20 } }} />
          </Box>

          <Menu
            anchorEl={anchorEl}
            open={openMenu}
            onClose={handleUserMenuClose}
            transformOrigin={{ horizontal: "right", vertical: "top" }}
            anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
            PaperProps={{
              sx: {
                mt: 1,
                minWidth: 200,
              },
            }}
          >
            <MenuItem onClick={handleLogout}>
              <LogoutIcon sx={{ mr: 1, fontSize: 20 }} />
              Logout
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  )
}

export default Header
