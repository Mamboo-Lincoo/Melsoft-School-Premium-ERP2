// import { ThemeProvider, createTheme } from "@mui/material/styles"
// import CssBaseline from "@mui/material/CssBaseline"
// import Box from "@mui/material/Box"
// import { BrowserRouter, Routes, Route } from "react-router-dom"
// import Dashboard from "./components/Dashboard"
// import ChatWithMe from "./components/ChatWithMe"
// import { MessageProvider } from "./context/MessageContext"
// import Login from "./components/Login"
// import PrivateRoute from "./components/PrivateRoute"

// // Create custom Material-UI theme matching the design
// const THEME = createTheme({
//   palette: {
//     primary: {
//       main: "#2563EB", // Blue color for primary elements
//       light: "#60A5FA",
//       dark: "#1E40AF",
//     },
//     secondary: {
//       main: "#F97316", // Orange accent color
//       light: "#FB923C",
//       dark: "#EA580C",
//     },
//     success: {
//       main: "#10B981", // Green for positive indicators
//     },
//     error: {
//       main: "#EF4444", // Red for expenses
//     },
//     background: {
//       default: "#F9FAFB",
//       paper: "#FFFFFF",
//     },
//     text: {
//       primary: "#1F2937",
//       secondary: "#6B7280",
//     },
//   },
//   typography: {
//     fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
//     h4: {
//       fontWeight: 700,
//     },
//     h6: {
//       fontWeight: 600,
//     },
//   },
//   shape: {
//     borderRadius: 12,
//   },
// })

// const BASE_PATH = process.env.PUBLIC_URL || ""

// console.log("[v0] PUBLIC_URL:", process.env.PUBLIC_URL)
// console.log("[v0] BASE_PATH:", BASE_PATH)
// console.log("[v0] Current Location:", window.location.pathname)

// function App() {
//   return (
//     <BrowserRouter basename={BASE_PATH}>
//       <MessageProvider>
//         <ThemeProvider theme={THEME}>
//           <CssBaseline />
//           <Routes>
//             <Route path="/login" element={<Login />} />

//             <Route
//               path="/"
//               element={
//                 <PrivateRoute>
//                   <Box sx={{ display: "flex", minHeight: "100vh" }}>
//                     <Dashboard />
//                   </Box>
//                 </PrivateRoute>
//               }
//             />
//             <Route
//               path="/chat"
//               element={
 //                 <PrivateRoute>
//                   <Box sx={{ display: "flex", minHeight: "100vh" }}>
//                     <ChatWithMe />
//                   </Box>
//                 </PrivateRoute>
//               }
//             />
//           </Routes>
//         </ThemeProvider>
//       </MessageProvider>
//     </BrowserRouter>
//   )
// }

// export default App
import { ThemeProvider, createTheme } from "@mui/material/styles"
import CssBaseline from "@mui/material/CssBaseline"
import Box from "@mui/material/Box"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Dashboard from "./components/Dashboard"
import ChatWithMe from "./components/ChatWithMe"
import LearnerInformation from "./modules/LearneInformation/LearnerInformation"
import LearnerAdmission from "./modules/LearneInformation/LearnerAdmission/LearnerAdmission"
import { MessageProvider } from "./context/MessageContext"
import Login from "./components/Login"
import PrivateRoute from "./components/PrivateRoute"

// Create custom Material-UI theme matching the design
const THEME = createTheme({
  palette: {
    primary: {
      main: "#2563EB", // Blue color for primary elements
      light: "#60A5FA",
      dark: "#1E40AF",
    },
    secondary: {
      main: "#F97316", // Orange accent color
      light: "#FB923C",
      dark: "#EA580C",
    },
    success: {
      main: "#10B981", // Green for positive indicators
    },
    error: {
      main: "#EF4444", // Red for expenses
    },
    background: {
      default: "#F9FAFB",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#1F2937",
      secondary: "#6B7280",
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 700,
    },
    h6: {
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 12,
  },
})

const BASE_PATH = process.env.PUBLIC_URL || ""

console.log("[v0] PUBLIC_URL:", process.env.PUBLIC_URL)
console.log("[v0] BASE_PATH:", BASE_PATH)
console.log("[v0] Current Location:", window.location.pathname)

function App() {
  return (
    <BrowserRouter basename={BASE_PATH}>
      <MessageProvider>
        <ThemeProvider theme={THEME}>
          <CssBaseline />
          <Routes>
            <Route path="/login" element={<Login />} />

            <Route
              path="/"
              element={
                <PrivateRoute>
                  <Box sx={{ display: "flex", minHeight: "100vh" }}>
                    <Dashboard />
                  </Box>
                </PrivateRoute>
              }
            />
            <Route
              path="/chat"
              element={
                <PrivateRoute>
                  <Box sx={{ display: "flex", minHeight: "100vh" }}>
                    <ChatWithMe />
                  </Box>
                </PrivateRoute>
              }
            />
            <Route
              path="/learner-information"
              element={
                <PrivateRoute>
                  <Box sx={{ display: "flex", minHeight: "100vh" }}>
                    <LearnerInformation />
                  </Box>
                </PrivateRoute>
              }
            />
            <Route
              path="/learner-admission"
              element={
                <PrivateRoute>
                  <Box sx={{ display: "flex", minHeight: "100vh" }}>
                    <LearnerAdmission />
                  </Box>
                </PrivateRoute>
              }
            />
          </Routes>
        </ThemeProvider>
      </MessageProvider>
    </BrowserRouter>
  )
}

export default App
