"use client"

import { useState } from "react"
import Box from "@mui/material/Box"
import Sidebar from "./Sidebar"
import Header from "./Header"
import StatsCards from "./StatsCards"
import FinancialPerformanceChart from "./FinancialPerformanceChart"
import UserDistributionChart from "./UserDistributionChart"
import ClassPerformanceChart from "./ClassPerformanceChart"
import LearnerSuccessAnalytics from "./LearnerSuccessAnalytics"
import FinancialAnalytics from "./FinancialAnalytics"
import DailyFeesChart from "./DailyFeesChart"
import SessionFeesChart from "./SessionFeesChart"
import WeeklyCalendar from "./WeeklyCalendar"

const DRAWER_WIDTH = 250

function Dashboard() {
  const [mobileOpen, setMobileOpen] = useState(false)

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
          backgroundColor: "#F9FAFB",
          width: { xs: "100%", md: `calc(100% - ${DRAWER_WIDTH}px)` },
          ml: { xs: 0, md: 0 },
        }}
      >
        <Header onMenuClick={handleDrawerToggle} />

        {/* Dashboard Content */}
        <Box
          sx={{
            p: { xs: 2, sm: 2.5, md: 3 },
          }}
        >
          {/* Statistics Cards Row */}
          <StatsCards />

          {/* Charts Row 1: Financial Performance and User Distribution */}
          <Box
            sx={{
              display: "flex",
              gap: { xs: 2, md: 3 },
              mb: { xs: 2, md: 3 },
              flexDirection: { xs: "column", lg: "row" },
            }}
          >
            <Box sx={{ flex: { lg: 2 }, width: "100%" }}>
              <FinancialPerformanceChart />
            </Box>
            <Box sx={{ flex: { lg: 1 }, width: "100%" }}>
              <UserDistributionChart />
            </Box>
          </Box>

          {/* Charts Row 2: Class Performance */}
          <Box sx={{ mb: { xs: 2, md: 3 } }}>
            <ClassPerformanceChart />
          </Box>

          <Box sx={{ mb: { xs: 2, md: 3 } }}>
            <LearnerSuccessAnalytics />
          </Box>

          <Box sx={{ mb: { xs: 2, md: 3 } }}>
            <FinancialAnalytics />
          </Box>

          <Box sx={{ mb: { xs: 2, md: 3 } }}>
            <DailyFeesChart />
          </Box>

          <Box sx={{ mb: { xs: 2, md: 3 } }}>
            <SessionFeesChart />
          </Box>

          <Box sx={{ mb: { xs: 2, md: 3 } }}>
            <WeeklyCalendar />
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default Dashboard
