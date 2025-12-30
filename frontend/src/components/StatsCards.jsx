import Grid from "@mui/material/Grid"
import Card from "@mui/material/Card"
import CardContent from "@mui/material/CardContent"
import Typography from "@mui/material/Typography"
import Box from "@mui/material/Box"
import TrendingUpIcon from "@mui/icons-material/TrendingUp"
import AttachMoneyIcon from "@mui/icons-material/AttachMoney"
import TrendingDownIcon from "@mui/icons-material/TrendingDown"
import PeopleIcon from "@mui/icons-material/People"
import MoneyOffIcon from "@mui/icons-material/MoneyOff"
import PaymentIcon from "@mui/icons-material/Payment"
import ReceiptIcon from "@mui/icons-material/Receipt"
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet"

const STATS_DATA = [
  {
    title: "Monthly Total Fees",
    value: "$206,800",
    subtitle: "Total fees for month",
    icon: AccountBalanceWalletIcon,
    iconBg: "#D1FAE5",
    iconColor: "#10B981",
    trend: null,
  },
  {
    title: "Monthly Fees Collection",
    value: "$124,500",
    subtitle: "+12% vs last month",
    icon: AttachMoneyIcon,
    iconBg: "#DBEAFE",
    iconColor: "#2563EB",
    trend: "up",
  },
  {
    title: "Outstanding Fees",
    value: "$82,300",
    subtitle: "Unpaid student fees",
    icon: ReceiptIcon,
    iconBg: "#FEF3C7",
    iconColor: "#F59E0B",
    trend: null,
  },
  {
    title: "Monthly Sales",
    value: "$22,750",
    subtitle: "Payments to suppliers",
    icon: PaymentIcon,
    iconBg: "#FEE2E2",
    iconColor: "#EF4444",
    trend: null,
  },
  {
    title: "Monthly Sales Collection",
    value: "$39,750",
    subtitle: "Total Monthly Revenue",
    icon: PaymentIcon,
    iconBg: "#FEE2E2",
    iconColor: "#EF4444",
    trend: null,
  },
  {
    title: "Outstanding Sales",
    value: "$38,750",
    subtitle: "Outstanding Sales Amount",
    icon: PaymentIcon,
    iconBg: "#FEE2E2",
    iconColor: "#EF4444",
    trend: null,
  },
  {
    title: "Monthly Purchases",
    value: "$20,750",
    subtitle: "Operational Costs",
    icon: PaymentIcon,
    iconBg: "#FEE2E2",
    iconColor: "#EF4444",
    trend: null,
  },
  {
    title: "Monthly Payments",
    value: "$38,750",
    subtitle: "Payments to suppliers",
    icon: PaymentIcon,
    iconBg: "#FEE2E2",
    iconColor: "#EF4444",
    trend: null,
  },
  {
    title: "Outstanding Payments",
    value: "$15,200",
    subtitle: "Due to suppliers",
    icon: MoneyOffIcon,
    iconBg: "#FECACA",
    iconColor: "#DC2626",
    trend: null,
  },
  // {
  //   title: "Monthly Total Expenses",
  //   value: "$45,200",
  //   subtitle: "Operational costs",
  //   icon: TrendingDownIcon,
  //   iconBg: "#FEE2E2",
  //   iconColor: "#EF4444",
  //   trend: null,
  // },
  {
    title: "Total Learners",
    value: "3,408",
    subtitle: "Active students enrolled",
    icon: PeopleIcon,
    iconBg: "#FED7AA",
    iconColor: "#F97316",
    trend: null,
  },
]

function StatsCards() {
  return (
    <Grid container spacing={3} sx={{ mb: 3 }}>
      {STATS_DATA.map((stat, index) => (
        <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
          <Card
            elevation={0}
            sx={{
              borderRadius: 3,
              border: "1px solid #E5E7EB",
              height: "100%",
            }}
          >
            <CardContent sx={{ p: 3 }}>
              {/* Header with Title and Icon */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  mb: 2,
                }}
              >
                <Typography
                  variant="body2"
                  sx={{
                    color: "#6B7280",
                    fontWeight: 500,
                  }}
                >
                  {stat.title}
                </Typography>
                <Box
                  sx={{
                    backgroundColor: stat.iconBg,
                    borderRadius: 2,
                    p: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <stat.icon
                    sx={{
                      fontSize: 20,
                      color: stat.iconColor,
                    }}
                  />
                </Box>
              </Box>

              {/* Value */}
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 700,
                  color: "#1F2937",
                  mb: 1,
                }}
              >
                {stat.value}
              </Typography>

              {/* Subtitle with optional trend */}
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                {stat.trend === "up" && (
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      backgroundColor: "#D1FAE5",
                      borderRadius: 1,
                      px: 1,
                      py: 0.5,
                    }}
                  >
                    <TrendingUpIcon
                      sx={{
                        fontSize: 14,
                        color: "#10B981",
                        mr: 0.5,
                      }}
                    />
                    <Typography
                      variant="caption"
                      sx={{
                        color: "#10B981",
                        fontWeight: 600,
                      }}
                    >
                      {stat.subtitle}
                    </Typography>
                  </Box>
                )}
                {stat.trend === "down" && (
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      backgroundColor: "#FEF3C7",
                      borderRadius: 1,
                      px: 1,
                      py: 0.5,
                    }}
                  >
                    <TrendingDownIcon
                      sx={{
                        fontSize: 14,
                        color: "#F59E0B",
                        mr: 0.5,
                      }}
                    />
                    <Typography
                      variant="caption"
                      sx={{
                        color: "#F59E0B",
                        fontWeight: 600,
                      }}
                    >
                      {stat.subtitle}
                    </Typography>
                  </Box>
                )}
                {!stat.trend && (
                  <Typography variant="caption" sx={{ color: "#9CA3AF" }}>
                    {stat.subtitle}
                  </Typography>
                )}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  )
}

export default StatsCards
