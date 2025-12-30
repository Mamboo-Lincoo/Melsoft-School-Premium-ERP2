"use client"

import Drawer from "@mui/material/Drawer"
import List from "@mui/material/List"
import ListItem from "@mui/material/ListItem"
import ListItemButton from "@mui/material/ListItemButton"
import ListItemIcon from "@mui/material/ListItemIcon"
import ListItemText from "@mui/material/ListItemText"
import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import Divider from "@mui/material/Divider"
import DashboardIcon from "@mui/icons-material/Dashboard"
import PersonIcon from "@mui/icons-material/Person"
import MenuBookIcon from "@mui/icons-material/MenuBook"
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
import {
  MenuBook as LibraryIcon,
  Inventory as InventoryIcon,
  CloudDownload as DownloadIcon,
  Message as MessagesIcon,
  School as ExaminationsIcon,
  Security as DisciplineIcon,
  School as CertificateIcon,
  People as HRIcon,
  Group as CustomerIcon,
  Work as SupplierIcon,
  AttachMoney as ExpensesIcon,
  Business as AssetsIcon,
  Assessment as ReportsIcon,
  PointOfSale as FixedAssetsReportsIcon,
  MonetizationOn as FinancialReportsIcon,
  Insights as BIReportsIcon,
  Settings as SystemSettingsIcon,
} from "@mui/icons-material"

const MENU_ITEMS = [
  { text: "Dashboard", icon: DashboardIcon, active: true },
  { text: "Learner Information", icon: PersonIcon },
  { text: "Academics", icon: MenuBookIcon },
  { text: "Billing Management", icon: PaymentIcon },
  { text: "Multi-Currency", icon: AttachMoneyIcon },
  { text: "General Ledger", icon: AccountBalanceIcon },
  { text: "Cash Book", icon: AccountBalanceWalletIcon },
  { text: "Bank Reconciliation", icon: SyncAltIcon },
  { text: "Journal", icon: BookIcon },
  { text: "Uniforms", icon: CheckroomIcon },
  { text: "Dormitory", icon: HotelIcon },
  { text: "Attendance", icon: AccessTimeIcon },
  { text: "Transport", icon: DirectionsBusIcon },
  { text: "Medical", icon: LocalHospitalIcon },
  { text: "Homework", icon: AssignmentIcon },
  { text: "Sport", icon: SportsIcon },
  { text: "Library", icon: LibraryIcon },
  { text: "Inventory", icon: InventoryIcon },
  { text: "Download Centre", icon: DownloadIcon },
  { text: "Messages", icon: MessagesIcon },
  { text: "Examinations", icon: ExaminationsIcon },
  { text: "Discipline", icon: DisciplineIcon },
  { text: "Certificate", icon: CertificateIcon },
  { text: "HR & Payroll", icon: HRIcon },
  { text: "Customer", icon: CustomerIcon },
  { text: "Supplier", icon: SupplierIcon },
  { text: "MV Expenses", icon: ExpensesIcon },
  { text: "Fixed Assets", icon: AssetsIcon },
  { text: "Reports", icon: ReportsIcon },
  { text: "Fixed Assets Reports", icon: FixedAssetsReportsIcon },
  { text: "Financial Reports", icon: FinancialReportsIcon },
  { text: "BI Reports", icon: BIReportsIcon },
  { text: "System Settings", icon: SystemSettingsIcon },
]

function Sidebar({ mobileOpen, handleDrawerToggle, drawerWidth }) {
  const drawerContent = (
    <Box
      sx={{
        backgroundColor: "#10B981", // Green background for entire sidebar
        height: "100%",
      }}
    >
      <Box
        sx={{
          p: { xs: 2, md: 3 },
          display: "flex",
          alignItems: "center",
          gap: 1,
        }}
      >
        <Box
          sx={{
            width: { xs: 20, sm: 30 },
            height: { xs: 20, sm: 30 },
            borderRadius: "50%",
            background: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: "bold",
            color: "#10B981",
            fontSize: { xs: "10px", sm: "12px" },
          }}
        >
          <img src="s-favican.png" alt="School Logo" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
        </Box>
        <Typography
          variant="h6"
          sx={{
            fontWeight: "strong",
            color: "#FFFFFF", // White text
            mb: 0.5,
            fontSize: { xs: "1.1rem", md: "1.25rem" },
          }}
        >
          Melsoft School
        </Typography>
        <Typography
          variant="body2"
          sx={{
            color: "#FFFFFF", // White text
            fontWeight: "strong",
            mb: 0.5,
            fontSize: { xs: "1.1rem", md: "1.25rem" },
          }}
        >
          Premium
        </Typography>
      </Box>

      <Divider sx={{ borderColor: "rgba(255, 255, 255, 0.2)" }} />

      {/* Navigation Menu */}
      <List sx={{ px: 2, py: 1 }}>
        {MENU_ITEMS.map((item, index) => (
          <ListItem key={index} disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              sx={{
                borderRadius: 2,
                backgroundColor: "transparent",
                "&:hover": {
                  backgroundColor: "rgba(0, 0, 0, 0.2)", // Pale black on hover
                  "& .MuiListItemIcon-root": {
                    color: "#FF6B35", // Orange icon on hover
                  },
                  "& .MuiListItemText-primary": {
                    color: "#FF6B35", // Orange text on hover
                  },
                },
                py: 1.5,
              }}
              onClick={() => {
                if (mobileOpen && window.innerWidth < 900) {
                  handleDrawerToggle()
                }
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 40,
                  color: "#FFFFFF", // White icons by default
                }}
              >
                <item.icon fontSize="small" />
              </ListItemIcon>
              <ListItemText
                primary={item.text}
                primaryTypographyProps={{
                  fontSize: "0.875rem",
                  fontWeight: item.active ? 600 : 400,
                  color: "#FFFFFF", // White text by default
                }}
              />
            </ListItemButton>
          </ListItem>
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
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true, // Better mobile performance
        }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            backgroundColor: "#10B981", // Green background
            borderRight: "2px solid #059669", // Darker green border
          },
        }}
      >
        {drawerContent}
      </Drawer>

      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", md: "block" },
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            backgroundColor: "#10B981", // Green background
            borderRight: "2px solid #059669", // Darker green border
          },
        }}
        open
      >
        {drawerContent}
      </Drawer>
    </Box>
  )
}

export default Sidebar
