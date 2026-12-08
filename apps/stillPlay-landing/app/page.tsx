"use client";

import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Container,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Typography,
  TextField,
} from "@mui/material";
import SecurityIcon from "@mui/icons-material/Security";
import LockIcon from "@mui/icons-material/Lock";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import SavingsIcon from "@mui/icons-material/Savings";
import BoltIcon from "@mui/icons-material/Bolt";
import VisibilityIcon from "@mui/icons-material/Visibility";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import PeopleIcon from "@mui/icons-material/People";
import LocalAtmIcon from "@mui/icons-material/LocalAtm";
import DashboardIcon from "@mui/icons-material/Dashboard";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PaymentIcon from "@mui/icons-material/Payment";
import PhoneIphoneIcon from "@mui/icons-material/PhoneIphone";
import StorefrontIcon from "@mui/icons-material/Storefront";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import TuneIcon from "@mui/icons-material/Tune";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import AssessmentIcon from "@mui/icons-material/Assessment";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import TimelineIcon from "@mui/icons-material/Timeline";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

import {
  COMPANY_NAME,
  RC_NUMBER,
  PARTNERSHIP_EMAIL,
} from "../lib/config";
import { joinWaitlist } from "../lib/waitlist";
import WebinarPromo from "../components/WebinarPromo";
import StillPlayCard from "../components/StillPlayCard";

const SECURITY_ITEMS = [
  {
    title: "Secure Infrastructure",
    subtitle: "Industry-standard security protocols",
  },
  {
    title: "Encrypted Transactions",
    subtitle: "All data is encrypted and protected",
  },
  {
    title: "Responsible Credit Access",
    subtitle: "Structured and controlled credit facility",
  },
  {
    title: "Protected User Data",
    subtitle: "Privacy-first approach to data",
  },
];

const HOW_IT_WORKS = [
  {
    step: 1,
    title: "Start from your betting platform",
    desc: "Access Still Play directly from your preferred betting app",
  },
  {
    step: 2,
    title: "Request betting credit",
    desc: "Based on your eligibility profile and history",
  },
  {
    step: 3,
    title: "Funds delivered instantly",
    desc: "Credit is delivered directly into your betting wallet",
  },
  {
    step: 4,
    title: "Flexible repayment",
    desc: "Repay through wallet deposits, web app, or betting shops",
  },
];

const WHY_BETTORS = [
  {
    title: "Protect Your Life Funds",
    desc: "Still Play helps bettors avoid using essential money like rent or savings.",
    icon: SavingsIcon,
  },
  {
    title: "Never Miss a Strategic Opportunity",
    desc: "Instant credit when opportunities appear.",
    icon: BoltIcon,
  },
  {
    title: "Transparent Credit Access",
    desc: "Users see repayment terms before accepting funding.",
    icon: VisibilityIcon,
  },
  {
    title: "Build Your Financial Identity",
    desc: "Responsible usage contributes to building a financial reputation.",
    icon: TrendingUpIcon,
  },
];

const OPPORTUNITY_STATS = [
  { value: "65M+", label: "Active sports bettors in Nigeria" },
  { value: "25M+", label: "Employed bettors with regular income" },
  { value: "₦3,000", label: "Average daily betting activity" },
];

const FINANCIAL_PASSPORT = [
  {
    title: "Transition from Cash to Credit",
    desc: "Build a verified financial profile through consistent usage and repayment behavior.",
  },
  {
    title: "Winning Streak Effect",
    desc: "Demonstrate financial discipline that matters to banks and lenders.",
  },
  {
    title: "Proving Income Augmentation",
    desc: "Show reliability and creditworthiness through your betting activity.",
  },
];

const BETTING_PLATFORMS = [
  { label: "SportyBet", src: "/assets/png/sportyBet.png", link: "https://www.sportybet.com" },
  { label: "BetKing", src: "/assets/png/betKing.png", link: "https://www.betking.com" },
  { label: "Bet9ja", src: "/assets/png/bet9ja.png", link: "https://www.bet9ja.com" },
  { label: "NairaBet", src: "/assets/png/nairaBet.png", link: "https://www.nairabet.com" },
];

const COMING_SOON_STREAMING = [
  {
    label: "Netflix",
    src: "/assets/brands/netflix.svg",
    logoSx: {
      width: "min(94%, 300px)",
      height: "auto",
      maxHeight: { xs: 76, sm: 92 },
      objectFit: "contain",
    },
  },
  {
    label: "Spotify",
    src: "/assets/brands/spotify.svg",
    logoSx: {
      width: "auto",
      height: "auto",
      maxWidth: "82%",
      maxHeight: { xs: 112, sm: 140 },
      objectFit: "contain",
    },
  },
] as const;

const PARTNER_BENEFITS = [
  {
    title: "Massive Market Opportunity",
    desc: "Access millions of active bettors in Nigeria's growing betting economy.",
    icon: PeopleIcon,
  },
  {
    title: "High Transaction Frequency",
    desc: "Benefit from daily betting activities and consistent credit turnover.",
    icon: LocalAtmIcon,
  },
  {
    title: "Transparent Performance Dashboard",
    desc: "Real-time insights and analytics on credit performance and recovery.",
    icon: DashboardIcon,
  },
];

const EARLY_ACCESS_ITEMS = [
  "Priority access after Still Play launches",
  "Timely credit/Bet availability when Still Play launches",
  "Early feature access",
];

const LANDING_WAITLIST_PARTNER_TYPES = [
  "Individual bettor",
  "Betting syndicate / group",
  "Affiliate or promoter",
  "Other",
] as const;

const FINANCIAL_PARTNER_TYPES = [
  "Financial Institution",
  "Bank",
  "Fund / asset manager",
  "Microfinance",
  "Other liquidity partner",
] as const;

const ECOSYSTEM_SIDES = [
  {
    title: "People",
    desc: "Credit you can follow from approval to repayment.",
    icon: PeopleIcon,
  },
  {
    title: "Businesses",
    desc: "Accept approved credit payments through a connected customer journey.",
    icon: StorefrontIcon,
  },
  {
    title: "Capital",
    desc: "Funding allocation, monitoring and reporting through agreed workflows.",
    icon: AccountBalanceIcon,
  },
];

const CORE_FLOW = [
  "Credit assessment",
  "Funding",
  "Transaction authorisation",
  "Settlement",
  "Repayment tracking",
];

const INDUSTRIES = [
  "Betting & Gaming",
  "Retail & E-commerce",
  "Telecoms",
  "Streaming & Entertainment",
  "Mobility & Logistics",
  "Education",
  "Healthcare & Pharmaceuticals",
  "SMEs & Wholesale",
];

const RESPONSIBLE_ITEMS = [
  {
    title: "See the full amount",
    desc: "Review charges, total repayable and due dates before saying yes.",
    icon: VisibilityIcon,
  },
  {
    title: "Set your own limits",
    desc: "Spending and category controls designed to keep use within your means.",
    icon: TuneIcon,
  },
  {
    title: "Stay ahead of due dates",
    desc: "Repayment reminders and clear visibility of what you owe.",
    icon: NotificationsActiveIcon,
  },
  {
    title: "Assessed, never assumed",
    desc: "Access based on affordability, verification and risk assessment.",
    icon: AssessmentIcon,
  },
];

const ACCESS_WAYS = [
  {
    num: "01",
    title: "Partner checkout",
    desc: "Choose Still Play at an integrated business, connect your account, review eligibility and terms, then confirm the payment.",
    steps: [
      "Choose a product or service.",
      "Select Still Play at checkout.",
      "Authenticate and review your transaction terms.",
      "Confirm an eligible payment to the business.",
      "Track the transaction and repayment in Still Play.",
    ],
  },
  {
    num: "02",
    title: "Still Play app",
    desc: "Open Still Play, choose a connected merchant or platform, and direct an eligible transaction to its service.",
    steps: [
      "Open Explore in the app.",
      "Choose a business or platform.",
      "Select a product, service or amount.",
      "Review eligibility, total cost and due date.",
      "Confirm and follow the transaction in your activity.",
    ],
  },
];

export default function LandingPage() {
  const [waitlistName, setWaitlistName] = useState("");
  const [waitlistEmail, setWaitlistEmail] = useState("");
  const [waitlistBusiness, setWaitlistBusiness] = useState("");
  const [waitlistPartnerType, setWaitlistPartnerType] = useState("");
  const [waitlistSubmitted, setWaitlistSubmitted] = useState(false);
  const [waitlistSubmitting, setWaitlistSubmitting] = useState(false);
  const [waitlistError, setWaitlistError] = useState<string | null>(null);

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setWaitlistError(null);
    setWaitlistSubmitting(true);
    try {
      await joinWaitlist({
        fullName: waitlistName.trim(),
        email: waitlistEmail.trim(),
        source: "landing",
        ...(waitlistBusiness.trim()
          ? { businessName: waitlistBusiness.trim() }
          : {}),
        ...(waitlistPartnerType.trim()
          ? { partnerType: waitlistPartnerType.trim() }
          : {}),
      });
      setWaitlistSubmitted(true);
    } catch (err) {
      setWaitlistError(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    } finally {
      setWaitlistSubmitting(false);
    }
  };

  const [financialName, setFinancialName] = useState("");
  const [financialEmail, setFinancialEmail] = useState("");
  const [financialBusiness, setFinancialBusiness] = useState("");
  const [financialPartnerType, setFinancialPartnerType] = useState(
    FINANCIAL_PARTNER_TYPES[0] as string
  );
  const [financialSubmitted, setFinancialSubmitted] = useState(false);
  const [financialSubmitting, setFinancialSubmitting] = useState(false);
  const [financialError, setFinancialError] = useState<string | null>(null);

  const handleFinancialSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFinancialError(null);
    setFinancialSubmitting(true);
    try {
      await joinWaitlist({
        fullName: financialName.trim(),
        email: financialEmail.trim(),
        source: "financial",
        businessName: financialBusiness.trim(),
        partnerType: financialPartnerType.trim(),
      });
      setFinancialSubmitted(true);
    } catch (err) {
      setFinancialError(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    } finally {
      setFinancialSubmitting(false);
    }
  };

  return (
    <Box>
      {/* Hero */}
      <Box
        id="home"
        component={motion.section}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        sx={{
          py: { xs: 6, md: 10 },
          backgroundColor: "#fff",
          minHeight: { md: "85vh" },
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <Stack spacing={3} alignItems="flex-start" textAlign="left">
                <Typography
                  variant="overline"
                  sx={{ color: "#0b7b4c", fontWeight: 700, letterSpacing: 2 }}
                >
                  Credit infrastructure · Built for Africa
                </Typography>
                <Typography
                  variant="h3"
                  component="h1"
                  sx={{
                    color: "#2d2d2d",
                    fontWeight: 700,
                    fontSize: { xs: "1.5rem", sm: "1.75rem", md: "2.5rem" },
                    lineHeight: 1.2,
                  }}
                >
                  <Box component="span" sx={{ display: "block", fontWeight: 800 }}>
                    Sure Odds,
                  </Box>
                  <Box
                    component="span"
                    sx={{ display: "block", fontWeight: 800, mt: { xs: 0.25, sm: 0.5 } }}
                  >
                    No Funds?
                  </Box>
                  <Box
                    component="span"
                    sx={{
                      display: "block",
                      color: "#0b7b4c",
                      fontWeight: 800,
                      mt: { xs: 0.75, sm: 1 },
                      letterSpacing: { md: "-0.02em" },
                    }}
                  >
                    Still Play
                  </Box>
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    color: "#4a4a4a",
                    fontSize: { xs: "0.95rem", md: "1.05rem" },
                    lineHeight: 1.6,
                  }}
                >
                  Still Play provides instant betting credit to verified sports bettors, delivered directly into betting wallets through secure integrations with betting platforms. Access credit through the businesses you use every day.
                </Typography>
                <Typography variant="body2" sx={{ color: "#6b6b6b" }}>
                  {COMPANY_NAME}
                </Typography>
                <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ width: { xs: "100%", sm: "auto" } }}>
                  <Button
                    component={Link}
                    href="#waitlist"
                    variant="contained"
                    size="large"
                    fullWidth
                    sx={{
                      textTransform: "none",
                      backgroundColor: "#FFC107",
                      color: "#fff",
                      px: 4,
                      py: 1.5,
                      borderRadius: 2,
                      "&:hover": { backgroundColor: "#e6ac00" },
                    }}
                  >
                    Join the Waitlist
                  </Button>
                  <Button
                    component={Link}
                    href="#financial-partner"
                    variant="outlined"
                    size="large"
                    fullWidth
                    sx={{
                      textTransform: "none",
                      borderColor: "#0b7b4c",
                      color: "#0b7b4c",
                      px: 4,
                      py: 1.5,
                      borderRadius: 2,
                      "&:hover": { borderColor: "#0a6b3a", backgroundColor: "rgba(11,123,76,0.04)" },
                    }}
                  >
                    Become a Partner
                  </Button>
                </Stack>
                <Typography variant="caption" sx={{ color: "#6b6b6b" }}>
                  Free to join. Subject to eligibility and approval.
                </Typography>
              </Stack>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  minHeight: { xs: 280, md: 420 },
                  "&:hover": { transform: "none", boxShadow: "none" },
                }}
              >
                <Box
                  component={motion.img}
                  src="/assets/splashLOGO.svg"
                  alt="Still Play"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1, y: [0, -12, 0] }}
                  transition={{ opacity: { duration: 0.6 }, scale: { duration: 0.6 }, y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.6 } }}
                  sx={{
                    width: "100%",
                    maxWidth: { xs: 260, sm: 320, md: 380 },
                    height: "auto",
                    objectFit: "contain",
                  }}
                />
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <WebinarPromo />

      {/* Built for Security and Trust */}
      <Box id="about" component="section" sx={{ py: { xs: 8, md: 12 }, bgcolor: "#f5f5f5" }}>
        <Container maxWidth="lg">
          <Typography variant="h4" sx={{ fontWeight: 700, textAlign: "center", mb: 2, color: "#1a1a1a", fontSize: { xs: "1.5rem", md: "2rem" } }}>
            Built for Security and Trust
          </Typography>
          <Typography variant="body1" sx={{ textAlign: "center", maxWidth: 640, mx: "auto", mb: 6, color: "#4a4a4a" }}>
            Still Play integrates with licensed betting operators and regulated financial partners to ensure a secure and reliable ecosystem.
          </Typography>
          <Grid container spacing={3}>
            {SECURITY_ITEMS.map((item, i) => (
              <Grid item xs={12} sm={6} md={3} key={item.title}>
                <Box
                  component={motion.div}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  sx={{
                    p: 3,
                    borderRadius: 2,
                    bgcolor: "white",
                    border: "1px solid",
                    borderColor: "rgba(0,0,0,0.08)",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                  }}
                >
                  <Box sx={{ color: "#0b7b4c", mb: 2 }}>
                    {i === 0 && <SecurityIcon sx={{ fontSize: 48 }} />}
                    {i === 1 && <LockIcon sx={{ fontSize: 48 }} />}
                    {i === 2 && <AssignmentTurnedInIcon sx={{ fontSize: 48 }} />}
                    {i === 3 && <AdminPanelSettingsIcon sx={{ fontSize: 48 }} />}
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5, color: "#1a1a1a" }}>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "#4a4a4a" }}>
                    {item.subtitle}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
          <Typography variant="body2" sx={{ textAlign: "center", mt: 4, color: "#4a4a4a" }}>
            {COMPANY_NAME} (RC: {RC_NUMBER})
          </Typography>
        </Container>
      </Box>

      {/* How It Works */}
      <Box component="section" sx={{ py: { xs: 8, md: 12 }, bgcolor: "#fff" }}>
        <Container maxWidth="lg">
          <Typography variant="h4" sx={{ fontWeight: 700, textAlign: "center", mb: 2, color: "#1a1a1a", fontSize: { xs: "1.5rem", md: "2rem" } }}>
            How It Works
          </Typography>
          <Typography variant="body1" sx={{ textAlign: "center", mb: 6, color: "#4a4a4a" }}>
            Simple, fast, and secure betting credit in four steps
          </Typography>
          <Grid container spacing={4}>
            {HOW_IT_WORKS.map((item) => (
              <Grid item xs={12} sm={6} md={3} key={item.step}>
                <Box
                  component={motion.div}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  sx={{ textAlign: "center" }}
                >
                  <Box
                    sx={{
                      width: 56,
                      height: 56,
                      borderRadius: "50%",
                      bgcolor: "#FFC107",
                      color: "white",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 700,
                      fontSize: "1.5rem",
                      mx: "auto",
                      mb: 2,
                    }}
                  >
                    {item.step}
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, color: "#1a1a1a" }}>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "#4a4a4a" }}>
                    {item.desc}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Checkout concept */}
      <Box component="section" sx={{ py: { xs: 8, md: 12 }, bgcolor: "#f5f5f5" }}>
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="overline" sx={{ color: "#0b7b4c", fontWeight: 700, letterSpacing: 2 }}>
                Discover the connected credit ecosystem
              </Typography>
              <Typography variant="h3" sx={{ fontWeight: 700, mt: 1, mb: 2, color: "#1a1a1a", fontSize: { xs: "1.5rem", md: "2.2rem" }, lineHeight: 1.2 }}>
                One more thing.{" "}
                <Box component="span" sx={{ fontStyle: "italic", color: "#0b7b4c" }}>
                  A little flexibility.
                </Box>
              </Typography>
              <Typography variant="body1" sx={{ color: "#4a4a4a", mb: 3, lineHeight: 1.6 }}>
                Purchase total ₦18,500. Choose how to pay at partner checkout, or use the Still Play app to explore connected services from one place.
              </Typography>
              <Typography variant="body2" sx={{ color: "#6b6b6b" }}>
                Review the full cost before you accept. Illustrative preview. Figures and screens are examples. Access is subject to eligibility and clear terms shown before confirmation.
              </Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  p: 3,
                  borderRadius: 3,
                  bgcolor: "white",
                  border: "1px solid",
                  borderColor: "rgba(0,0,0,0.08)",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.06)",
                }}
              >
                <Typography variant="caption" sx={{ color: "#6b6b6b", fontWeight: 700, letterSpacing: 1 }}>
                  YOUR CHECKOUT
                </Typography>
                <Typography variant="h6" sx={{ fontWeight: 700, mt: 1, mb: 2, color: "#1a1a1a" }}>
                  Choose how to pay
                </Typography>
                <Stack spacing={1.5}>
                  {["Card", "Bank transfer", "Online checkout"].map((opt) => (
                    <Box
                      key={opt}
                      sx={{
                        px: 2,
                        py: 1.25,
                        borderRadius: 2,
                        border: "1px solid",
                        borderColor: "rgba(0,0,0,0.12)",
                        color: "#4a4a4a",
                      }}
                    >
                      {opt}
                    </Box>
                  ))}
                  <Box
                    sx={{
                      px: 2,
                      py: 1.5,
                      borderRadius: 2,
                      bgcolor: "#0b7b4c",
                      color: "white",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <PaymentIcon />
                      <Typography sx={{ fontWeight: 700 }}>Pay with STILL PLAY</Typography>
                    </Stack>
                    <Typography variant="body2">Pay later, with control →</Typography>
                  </Box>
                </Stack>
                <Typography variant="caption" sx={{ display: "block", mt: 2, color: "#6b6b6b" }}>
                  Purchase total ₦18,500
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* The Opportunity */}
      <Box component="section" sx={{ py: { xs: 8, md: 12 }, bgcolor: "#000", color: "white" }}>
        <Container maxWidth="lg">
          <Typography variant="overline" sx={{ color: "#FFC107", fontWeight: 700, letterSpacing: 2, display: "block", textAlign: "center", mb: 1 }}>
            The opportunity
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: 700, textAlign: "center", mb: 2, color: "white", fontSize: { xs: "1.5rem", md: "2rem" } }}>
            Life doesn’t wait{" "}
            <Box component="span" sx={{ fontStyle: "italic", color: "#FFC107" }}>
              for payday.
            </Box>
          </Typography>
          <Typography variant="body1" sx={{ textAlign: "center", maxWidth: 720, mx: "auto", mb: 6, color: "rgba(255,255,255,0.85)" }}>
            People shop, book and use services across many businesses. Still Play connects eligible credit to those everyday transactions. Still Play brings users, businesses and liquidity partners into one connected system.
          </Typography>
          <Grid container spacing={4} justifyContent="center">
            {OPPORTUNITY_STATS.map((stat) => (
              <Grid item xs={12} sm={4} key={stat.label}>
                <Box sx={{ textAlign: "center" }}>
                  <Typography variant="h3" sx={{ fontWeight: 800, mb: 1, color: "#FFC107", fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" } }}>
                    {stat.value}
                  </Typography>
                  <Typography variant="body1" sx={{ color: "white" }}>
                    {stat.label}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Why Bettors Use Still Play */}
      <Box component="section" sx={{ py: { xs: 8, md: 12 }, bgcolor: "#fff", borderTop: "1px solid rgba(0,0,0,0.08)" }}>
        <Container maxWidth="lg">
          <Typography variant="h4" sx={{ fontWeight: 700, textAlign: "center", mb: 6, color: "#1a1a1a", fontSize: { xs: "1.5rem", md: "2rem" } }}>
            Why Bettors Use Still Play
          </Typography>
          <Grid container spacing={3}>
            {WHY_BETTORS.map((item) => {
              const Icon = item.icon;
              return (
                <Grid item xs={12} sm={6} md={3} key={item.title}>
                  <Box
                    sx={{
                      p: 3,
                      borderRadius: 2,
                      bgcolor: "white",
                      border: "1px solid",
                      borderColor: "rgba(0,0,0,0.08)",
                      height: "100%",
                    }}
                  >
                    <Box sx={{ color: "#0b7b4c", mb: 1.5 }}>
                      <Icon sx={{ fontSize: 32 }} />
                    </Box>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, color: "#1a1a1a" }}>
                      {item.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "#4a4a4a" }}>
                      {item.desc}
                    </Typography>
                  </Box>
                </Grid>
              );
            })}
          </Grid>
        </Container>
      </Box>

      {/* Two ways to access credit */}
      <Box component="section" sx={{ py: { xs: 8, md: 12 }, bgcolor: "#fff" }}>
        <Container maxWidth="lg">
          <Typography variant="overline" sx={{ color: "#0b7b4c", fontWeight: 700, letterSpacing: 2, display: "block", textAlign: "center", mb: 1 }}>
            Two ways to access credit
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: 700, textAlign: "center", mb: 2, color: "#1a1a1a", fontSize: { xs: "1.5rem", md: "2rem" } }}>
            Start at checkout.{" "}
            <Box component="span" sx={{ fontStyle: "italic", color: "#0b7b4c" }}>
              Or start in the app.
            </Box>
          </Typography>
          <Typography variant="body1" sx={{ textAlign: "center", maxWidth: 720, mx: "auto", mb: 6, color: "#4a4a4a" }}>
            Still Play connects credit to a selected purchase or service across its integrated business network.
          </Typography>
          <Grid container spacing={4}>
            {ACCESS_WAYS.map((way) => (
              <Grid item xs={12} md={6} key={way.num}>
                <Box
                  sx={{
                    p: 4,
                    borderRadius: 3,
                    bgcolor: "#f8f9fa",
                    border: "1px solid",
                    borderColor: "rgba(0,0,0,0.08)",
                    height: "100%",
                  }}
                >
                  <Typography variant="overline" sx={{ color: "#0b7b4c", fontWeight: 700 }}>
                    {way.num} · {way.title === "Partner checkout" ? "PARTNER CHECKOUT" : "STILL PLAY APP"}
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 700, mt: 1, mb: 1, color: "#1a1a1a" }}>
                    {way.title === "Partner checkout" ? "Choose Still Play where you shop" : "Explore a connected business"}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "#4a4a4a", mb: 2 }}>
                    {way.desc}
                  </Typography>
                  <Stack spacing={1} component="ol" sx={{ pl: 2, m: 0 }}>
                    {way.steps.map((s, i) => (
                      <Typography component="li" variant="body2" key={i} sx={{ color: "#4a4a4a" }}>
                        {s}
                      </Typography>
                    ))}
                  </Stack>
                </Box>
              </Grid>
            ))}
          </Grid>
          <Typography variant="body2" sx={{ textAlign: "center", mt: 4, color: "#6b6b6b" }}>
            The exact screens can vary with the business integration. The transaction and repayment obligation remain visible in Still Play.
          </Typography>
        </Container>
      </Box>

      {/* Still Play App */}
      <Box component="section" sx={{ py: { xs: 8, md: 12 }, bgcolor: "#fff" }}>
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="overline" sx={{ color: "#0b7b4c", fontWeight: 700, letterSpacing: 2 }}>
                Still Play app
              </Typography>
              <Typography variant="h3" sx={{ fontWeight: 700, mt: 1, mb: 2, color: "#1a1a1a", fontSize: { xs: "1.5rem", md: "2.2rem" }, lineHeight: 1.2 }}>
                Choose a business.{" "}
                <Box component="span" sx={{ fontStyle: "italic", color: "#0b7b4c" }}>
                  Track each payment.
                </Box>
              </Typography>
              <Typography variant="body1" sx={{ color: "#4a4a4a", mb: 2, lineHeight: 1.6 }}>
                Open Explore in the Still Play app, choose a connected business or service, review the transaction and confirm if eligible. Your activity and repayment record stay visible in one place.
              </Typography>
              <Typography variant="body2" sx={{ color: "#0b7b4c", fontWeight: 600, mb: 3 }}>
                Load · Choose · Fund
              </Typography>
              <Typography variant="body2" sx={{ color: "#6b6b6b", mb: 3 }}>
                The Still Play app directs approved credit to a selected transaction in a connected business. It is not an unrestricted cash balance or a bank account.
              </Typography>
              <Button
                component={Link}
                href="/wallet"
                variant="contained"
                sx={{
                  textTransform: "none",
                  backgroundColor: "#FFC107",
                  color: "#fff",
                  px: 4,
                  py: 1.25,
                  borderRadius: 2,
                  "&:hover": { backgroundColor: "#e6ac00" },
                }}
              >
                Explore the Still Play app
              </Button>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  p: 3,
                  borderRadius: 3,
                  bgcolor: "#f8f9fa",
                  border: "1px solid",
                  borderColor: "rgba(0,0,0,0.08)",
                }}
              >
                <Typography variant="caption" sx={{ color: "#6b6b6b", fontWeight: 700, letterSpacing: 1 }}>
                  STILL PLAY APP · DEMO
                </Typography>
                <Typography variant="h6" sx={{ fontWeight: 700, mt: 1, mb: 2, color: "#1a1a1a" }}>
                  Connected businesses
                </Typography>
                <Stack direction="row" spacing={1} sx={{ mb: 2, flexWrap: "wrap" }}>
                  {["Explore", "Retail", "Telecoms", "Services", "Activity"].map((t) => (
                    <Chip
                      key={t}
                      label={t}
                      size="small"
                      sx={{
                        bgcolor: t === "Explore" ? "#0b7b4c" : "white",
                        color: t === "Explore" ? "white" : "#4a4a4a",
                        border: "1px solid rgba(0,0,0,0.12)",
                      }}
                    />
                  ))}
                </Stack>
                <Box
                  sx={{
                    p: 2,
                    borderRadius: 2,
                    bgcolor: "white",
                    border: "1px solid",
                    borderColor: "rgba(0,0,0,0.08)",
                  }}
                >
                  <Stack direction="row" alignItems="center" spacing={2}>
                    <Box
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: "50%",
                        bgcolor: "#0b7b4c",
                        color: "white",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: 700,
                      }}
                    >
                      S
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="body2" sx={{ fontWeight: 600, color: "#1a1a1a" }}>
                        Connected business
                      </Typography>
                      <Typography variant="caption" sx={{ color: "#6b6b6b" }}>
                        Example service
                      </Typography>
                    </Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: "#0b7b4c" }}>
                      ₦5,000
                    </Typography>
                  </Stack>
                  <Button
                    fullWidth
                    variant="contained"
                    sx={{
                      mt: 2,
                      textTransform: "none",
                      bgcolor: "#FFC107",
                      color: "#fff",
                      "&:hover": { bgcolor: "#e6ac00" },
                    }}
                  >
                    Review example transaction
                  </Button>
                </Box>
                <Typography variant="caption" sx={{ display: "block", mt: 2, color: "#6b6b6b" }}>
                  Illustrative preview. Figures and screens are examples.
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Financial Passport */}
      <Box component="section" sx={{ py: { xs: 8, md: 12 }, bgcolor: "#fff" }}>
        <Container maxWidth="lg">
          <Typography variant="h4" sx={{ fontWeight: 700, textAlign: "center", mb: 2, color: "#1a1a1a", fontSize: { xs: "1.35rem", sm: "1.5rem", md: "2rem" } }}>
            From Betting Discipline to Financial Passport
          </Typography>
          <Typography variant="body1" sx={{ textAlign: "center", mb: 6, color: "#4a4a4a" }}>
            Favorable repayment history builds credibility for financial freedom
          </Typography>
          <Grid container spacing={4}>
            {FINANCIAL_PASSPORT.map((item) => (
              <Grid item xs={12} md={4} key={item.title}>
                <Box
                  sx={{
                    p: 3,
                    borderRadius: 2,
                    bgcolor: "#f8f9fa",
                    border: "1px solid",
                    borderColor: "rgba(0,0,0,0.08)",
                    height: "100%",
                  }}
                >
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, color: "#1a1a1a" }}>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "#4a4a4a" }}>
                    {item.desc}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Connected ecosystem - three sides */}
      <Box component="section" sx={{ py: { xs: 8, md: 12 }, bgcolor: "#0b7b4c", color: "white" }}>
        <Container maxWidth="lg">
          <Typography variant="overline" sx={{ color: "rgba(255,255,255,0.8)", fontWeight: 700, letterSpacing: 2, display: "block", textAlign: "center", mb: 1 }}>
            The connected ecosystem
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: 700, textAlign: "center", mb: 2, color: "white", fontSize: { xs: "1.5rem", md: "2rem" } }}>
            Three sides.{" "}
            <Box component="span" sx={{ fontStyle: "italic", color: "#FFC107" }}>
              One thread.
            </Box>
          </Typography>
          <Typography variant="body1" sx={{ textAlign: "center", maxWidth: 720, mx: "auto", mb: 6, color: "rgba(255,255,255,0.9)" }}>
            People who need credit. Businesses that serve them. Capital that makes it possible. Still Play is the infrastructure that connects them.
          </Typography>
          <Grid container spacing={4} justifyContent="center">
            {ECOSYSTEM_SIDES.map((side) => {
              const Icon = side.icon;
              return (
                <Grid item xs={12} md={4} key={side.title}>
                  <Box
                    sx={{
                      p: 3,
                      borderRadius: 2,
                      bgcolor: "rgba(255,255,255,0.12)",
                      border: "1px solid rgba(255,255,255,0.2)",
                      height: "100%",
                      textAlign: "center",
                    }}
                  >
                    <Box sx={{ color: "#FFC107", mb: 1.5 }}>
                      <Icon sx={{ fontSize: 40 }} />
                    </Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, color: "white" }}>
                      {side.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.85)" }}>
                      {side.desc}
                    </Typography>
                  </Box>
                </Grid>
              );
            })}
          </Grid>
          <Typography variant="body2" sx={{ textAlign: "center", mt: 4, color: "rgba(255,255,255,0.85)" }}>
            For individuals: start at partner checkout or explore a connected business in the Still Play app, then track the transaction and repayment.
          </Typography>
        </Container>
      </Box>

      {/* Still Play Core flow */}
      <Box component="section" sx={{ py: { xs: 8, md: 12 }, bgcolor: "#fff" }}>
        <Container maxWidth="lg">
          <Typography variant="overline" sx={{ color: "#0b7b4c", fontWeight: 700, letterSpacing: 2, display: "block", textAlign: "center", mb: 1 }}>
            From access to repayment
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: 700, textAlign: "center", mb: 2, color: "#1a1a1a", fontSize: { xs: "1.5rem", md: "2rem" } }}>
            Still Play Core.{" "}
            <Box component="span" sx={{ fontStyle: "italic", color: "#0b7b4c" }}>
              One connected flow.
            </Box>
          </Typography>
          <Grid container spacing={2} justifyContent="center" sx={{ mb: 4 }}>
            {CORE_FLOW.map((step, i) => (
              <Grid item xs={12} sm={6} md key={step}>
                <Box
                  sx={{
                    p: 2,
                    borderRadius: 2,
                    bgcolor: "#f8f9fa",
                    border: "1px solid",
                    borderColor: "rgba(0,0,0,0.08)",
                    textAlign: "center",
                    height: "100%",
                  }}
                >
                  <Box
                    sx={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      bgcolor: "#FFC107",
                      color: "white",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 700,
                      mx: "auto",
                      mb: 1,
                    }}
                  >
                    {i + 1}
                  </Box>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: "#1a1a1a" }}>
                    {step}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <Button
              component={Link}
              href="/platform"
              variant="outlined"
              sx={{
                textTransform: "none",
                borderColor: "#0b7b4c",
                color: "#0b7b4c",
                px: 4,
                py: 1.25,
                borderRadius: 2,
                "&:hover": { borderColor: "#0a6b3a", backgroundColor: "rgba(11,123,76,0.04)" },
              }}
            >
              Explore the platform architecture
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Built for Betting Platforms */}
      <Box id="partners" component="section" sx={{ py: { xs: 8, md: 12 }, background: "linear-gradient(180deg, #0a6b3a 0%, #0b7b4c 50%, #0d8f5a 100%)" }}>
        <Container maxWidth="lg">
          <Typography variant="h4" sx={{ fontWeight: 700, textAlign: "center", mb: 2, color: "white", fontSize: { xs: "1.5rem", md: "2rem" } }}>
            Built for Betting Platforms
          </Typography>
          <Typography variant="body1" sx={{ textAlign: "center", maxWidth: 640, mx: "auto", mb: 6, color: "rgba(255,255,255,0.95)" }}>
            Still Play integrates with licensed betting platforms through secure APIs, enabling users to access betting credit directly from betting platform interfaces.
          </Typography>
          <Grid container spacing={3} justifyContent="center">
            {BETTING_PLATFORMS.map((platform) => (
              <Grid item xs={12} sm={6} md={3} key={platform.label}>
                <Box
                  component="a"
                  href={platform.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    display: "block",
                    aspectRatio: "16/10",
                    borderRadius: 2,
                    overflow: "hidden",
                    bgcolor: "white",
                    textDecoration: "none",
                    "&:hover": { opacity: 0.95 },
                  }}
                >
                  <Box
                    component="img"
                    src={platform.src}
                    alt={platform.label}
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                      p: 1.5,
                    }}
                  />
                </Box>
              </Grid>
            ))}
          </Grid>

          <Box
            sx={{
              mt: 8,
              pt: 6,
              borderTop: "1px solid rgba(255,255,255,0.25)",
            }}
          >
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                textAlign: "center",
                mb: 0.5,
                color: "white",
                letterSpacing: "0.02em",
              }}
            >
              Coming soon
            </Typography>
            <Typography
              variant="body2"
              sx={{
                textAlign: "center",
                maxWidth: 560,
                mx: "auto",
                mb: 4,
                color: "rgba(255,255,255,0.88)",
              }}
            >
              Netflix, Spotify, and more streaming and entertainment partnerships.
            </Typography>
            <Grid container spacing={3} justifyContent="center">
              {COMING_SOON_STREAMING.map((brand) => (
                <Grid item xs={12} sm={6} md={4} key={brand.label}>
                  <Box sx={{ position: "relative", maxWidth: 360, mx: "auto" }}>
                    <Chip
                      label="Coming soon"
                      size="small"
                      sx={{
                        position: "absolute",
                        top: 10,
                        right: 10,
                        zIndex: 1,
                        fontWeight: 600,
                        bgcolor: "rgba(255, 193, 7, 0.95)",
                        color: "#1a1a1a",
                        "& .MuiChip-label": { px: 1.25 },
                      }}
                    />
                    <Box
                      sx={{
                        aspectRatio: "16/10",
                        borderRadius: 2,
                        bgcolor: "rgba(255,255,255,0.96)",
                        border: "1px dashed rgba(255,255,255,0.45)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        px: 2,
                        py: 2.5,
                        minHeight: { xs: 120, sm: 140 },
                      }}
                    >
                      <Box
                        component="img"
                        src={brand.src}
                        alt={brand.label}
                        sx={brand.logoSx}
                      />
                    </Box>
                    <Typography
                      variant="caption"
                      sx={{
                        display: "block",
                        textAlign: "center",
                        mt: 1.25,
                        color: "rgba(255,255,255,0.92)",
                        fontWeight: 600,
                        letterSpacing: "0.04em",
                        textTransform: "uppercase",
                      }}
                    >
                      {brand.label}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>

          <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
            <Button
              component="a"
              href={`mailto:${PARTNERSHIP_EMAIL}`}
              sx={{
                textTransform: "none",
                bgcolor: "white",
                color: "#1a1a1a",
                px: 4,
                py: 1.5,
                borderRadius: 2,
                border: "1px solid rgba(255,255,255,0.5)",
                "&:hover": { bgcolor: "rgba(255,255,255,0.9)" },
              }}
            >
              Partner With Still Play
            </Button>
          </Box>
        </Container>
      </Box>

      {/* For businesses & partners */}
      <Box component="section" sx={{ py: { xs: 8, md: 12 }, bgcolor: "#fff" }}>
        <Container maxWidth="lg">
          <Typography variant="overline" sx={{ color: "#0b7b4c", fontWeight: 700, letterSpacing: 2, display: "block", textAlign: "center", mb: 1 }}>
            For businesses &amp; partners
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: 700, textAlign: "center", mb: 2, color: "#1a1a1a", fontSize: { xs: "1.5rem", md: "2rem" } }}>
            Your customers{" "}
            <Box component="span" sx={{ fontStyle: "italic", color: "#0b7b4c" }}>
              are already at your checkout.
            </Box>
          </Typography>
          <Typography variant="body1" sx={{ textAlign: "center", maxWidth: 640, mx: "auto", mb: 4, color: "#4a4a4a" }}>
            Give eligible customers another way to pay, without building lending technology. One integration. One dashboard. Clear settlement.
          </Typography>
          <Grid container spacing={2} justifyContent="center" sx={{ mb: 4 }}>
            {[
              "Add credit to checkout",
              "See activity and repayment in one place",
              "Integrate through API and partner tools",
              "Make your business discoverable in Still Play Explore",
            ].map((item) => (
              <Grid item xs={12} sm={6} md={3} key={item}>
                <Box
                  sx={{
                    p: 2,
                    borderRadius: 2,
                    bgcolor: "#f8f9fa",
                    border: "1px solid",
                    borderColor: "rgba(0,0,0,0.08)",
                    textAlign: "center",
                    height: "100%",
                  }}
                >
                  <CheckCircleIcon sx={{ color: "#0b7b4c", mb: 1 }} />
                  <Typography variant="body2" sx={{ fontWeight: 600, color: "#1a1a1a" }}>
                    {item}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <Button
              component={Link}
              href="/businesses"
              sx={{
                textTransform: "none",
                bgcolor: "#0b7b4c",
                color: "#fff",
                px: 4,
                py: 1.5,
                borderRadius: 2,
                "&:hover": { bgcolor: "#0a6b3a" },
              }}
            >
              Explore business partnerships
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Multi-industry */}
      <Box component="section" sx={{ py: { xs: 8, md: 12 }, bgcolor: "#f5f5f5" }}>
        <Container maxWidth="lg">
          <Typography variant="overline" sx={{ color: "#0b7b4c", fontWeight: 700, letterSpacing: 2, display: "block", textAlign: "center", mb: 1 }}>
            Multi-industry by design
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: 700, textAlign: "center", mb: 2, color: "#1a1a1a", fontSize: { xs: "1.5rem", md: "2rem" } }}>
            One infrastructure.{" "}
            <Box component="span" sx={{ fontStyle: "italic", color: "#0b7b4c" }}>
              Different possibilities.
            </Box>
          </Typography>
          <Typography variant="body1" sx={{ textAlign: "center", maxWidth: 640, mx: "auto", mb: 6, color: "#4a4a4a" }}>
            Each industry has its own assessment criteria, repayment rules and applicable regulatory requirements.
          </Typography>
          <Grid container spacing={2} justifyContent="center">
            {INDUSTRIES.map((ind) => (
              <Grid item xs={6} sm={4} md={3} key={ind}>
                <Box
                  sx={{
                    p: 2,
                    borderRadius: 2,
                    bgcolor: "white",
                    border: "1px solid",
                    borderColor: "rgba(0,0,0,0.08)",
                    textAlign: "center",
                    height: "100%",
                  }}
                >
                  <Typography variant="body2" sx={{ fontWeight: 600, color: "#1a1a1a" }}>
                    {ind}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
          <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
            <Button
              component={Link}
              href="/industries"
              variant="outlined"
              sx={{
                textTransform: "none",
                borderColor: "#0b7b4c",
                color: "#0b7b4c",
                px: 4,
                py: 1.25,
                borderRadius: 2,
                "&:hover": { borderColor: "#0a6b3a", backgroundColor: "rgba(11,123,76,0.04)" },
              }}
            >
              Explore all industries
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Still Play Card */}
      <Box component="section" sx={{ py: { xs: 8, md: 12 }, bgcolor: "#fff" }}>
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="overline" sx={{ color: "#0b7b4c", fontWeight: 700, letterSpacing: 2 }}>
                Still Play card
              </Typography>
              <Typography variant="h3" sx={{ fontWeight: 700, mt: 1, mb: 2, color: "#1a1a1a", fontSize: { xs: "1.5rem", md: "2.2rem" }, lineHeight: 1.2 }}>
                One card.{" "}
                <Box component="span" sx={{ fontStyle: "italic", color: "#0b7b4c" }}>
                  Wider reach.
                </Box>
              </Typography>
              <Typography variant="body1" sx={{ color: "#4a4a4a", mb: 3, lineHeight: 1.6 }}>
                A virtual and physical card connected to your approved credit, starting with participating merchants and widening over time. Subject to issuer and network arrangements.
              </Typography>
              <Button
                component={Link}
                href="/card"
                variant="contained"
                sx={{
                  textTransform: "none",
                  backgroundColor: "#FFC107",
                  color: "#fff",
                  px: 4,
                  py: 1.25,
                  borderRadius: 2,
                  "&:hover": { backgroundColor: "#e6ac00" },
                }}
              >
                Explore the card roadmap
              </Button>
            </Grid>
            <Grid item xs={12} md={6}>
              <StillPlayCard fullWidth />
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Responsible by design */}
      <Box component="section" sx={{ py: { xs: 8, md: 12 }, bgcolor: "#fff" }}>
        <Container maxWidth="lg">
          <Typography variant="overline" sx={{ color: "#0b7b4c", fontWeight: 700, letterSpacing: 2, display: "block", textAlign: "center", mb: 1 }}>
            Responsible by design
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: 700, textAlign: "center", mb: 2, color: "#1a1a1a", fontSize: { xs: "1.5rem", md: "2rem" } }}>
            We put the{" "}
            <Box component="span" sx={{ fontStyle: "italic", color: "#0b7b4c" }}>
              fine print first.
            </Box>
          </Typography>
          <Grid container spacing={3} sx={{ mt: 2 }}>
            {RESPONSIBLE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <Grid item xs={12} sm={6} md={3} key={item.title}>
                  <Box
                    sx={{
                      p: 3,
                      borderRadius: 2,
                      bgcolor: "#f8f9fa",
                      border: "1px solid",
                      borderColor: "rgba(0,0,0,0.08)",
                      height: "100%",
                    }}
                  >
                    <Box sx={{ color: "#0b7b4c", mb: 1.5 }}>
                      <Icon sx={{ fontSize: 32 }} />
                    </Box>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, color: "#1a1a1a" }}>
                      {item.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "#4a4a4a" }}>
                      {item.desc}
                    </Typography>
                  </Box>
                </Grid>
              );
            })}
          </Grid>
          <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
            <Button
              component={Link}
              href="/security"
              variant="outlined"
              sx={{
                textTransform: "none",
                borderColor: "#0b7b4c",
                color: "#0b7b4c",
                px: 4,
                py: 1.25,
                borderRadius: 2,
                "&:hover": { borderColor: "#0a6b3a", backgroundColor: "rgba(11,123,76,0.04)" },
              }}
            >
              Read our approach
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Powering the Betting Credit Ecosystem */}
      <Box component="section" sx={{ py: { xs: 8, md: 12 }, bgcolor: "#fff" }}>
        <Container maxWidth="lg">
          <Typography variant="h4" sx={{ fontWeight: 700, textAlign: "center", mb: 1, color: "#1a1a1a", fontSize: { xs: "1.35rem", sm: "1.5rem", md: "2rem" } }}>
            Powering the Betting Credit Ecosystem
          </Typography>
          <Typography variant="body1" sx={{ textAlign: "center", mb: 6, color: "#4a4a4a" }}>
            Opportunity for investors
          </Typography>
          <Grid container spacing={4}>
            {PARTNER_BENEFITS.map((item) => {
              const Icon = item.icon;
              return (
                <Grid item xs={12} md={4} key={item.title}>
                  <Box
                    sx={{
                      p: 3,
                      borderRadius: 2,
                      bgcolor: "#f8f9fa",
                      border: "1px solid",
                      borderColor: "rgba(0,0,0,0.08)",
                      height: "100%",
                    }}
                  >
                    <Box sx={{ color: "#1a1a1a", mb: 1.5 }}>
                      <Icon sx={{ fontSize: 40 }} />
                    </Box>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, color: "#1a1a1a" }}>
                      {item.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "#4a4a4a" }}>
                      {item.desc}
                    </Typography>
                  </Box>
                </Grid>
              );
            })}
          </Grid>
          <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
            <Button
              component={Link}
              href="#financial-partner"
              sx={{
                textTransform: "none",
                bgcolor: "#FFC107",
                color: "#fff",
                px: 4,
                py: 1.5,
                borderRadius: 2,
                fontWeight: 600,
                "&:hover": { bgcolor: "#e6ac00" },
              }}
            >
              Become a Liquidity Partner
            </Button>
          </Box>

          <Box
            id="financial-partner"
            component="section"
            sx={{ mt: 8, pt: 6, borderTop: "1px solid", borderColor: "rgba(0,0,0,0.08)" }}
          >
            <Typography
              variant="h5"
              sx={{ fontWeight: 700, textAlign: "center", mb: 1, color: "#1a1a1a" }}
            >
              Financial and liquidity partnerships
            </Typography>
            <Typography
              variant="body2"
              sx={{ textAlign: "center", mb: 4, color: "#4a4a4a", maxWidth: 520, mx: "auto" }}
            >
              Register interest as a bank, fund, or liquidity partner. Our team will follow up with next steps.
            </Typography>
            {financialSubmitted ? (
              <Box sx={{ textAlign: "center", py: 3 }}>
                <Typography variant="h6" sx={{ mb: 1, color: "#1a1a1a" }}>
                  Thank you
                </Typography>
                <Typography variant="body2" sx={{ color: "#4a4a4a" }}>
                  We&apos;ve received your details and will be in touch soon.
                </Typography>
              </Box>
            ) : (
              <Box
                component="form"
                onSubmit={handleFinancialSubmit}
                sx={{
                  maxWidth: 480,
                  mx: "auto",
                  p: 3,
                  borderRadius: 2,
                  border: "1px solid",
                  borderColor: "rgba(0,0,0,0.12)",
                  bgcolor: "#fafafa",
                }}
              >
                <Stack spacing={2}>
                  {financialError ? (
                    <Alert severity="error" onClose={() => setFinancialError(null)}>
                      {financialError}
                    </Alert>
                  ) : null}
                  <TextField
                    fullWidth
                    required
                    label="Contact name"
                    value={financialName}
                    onChange={(e) => setFinancialName(e.target.value)}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        bgcolor: "white",
                        "& fieldset": { borderColor: "rgba(0,0,0,0.12)" },
                      },
                    }}
                  />
                  <TextField
                    fullWidth
                    required
                    type="email"
                    label="Work email"
                    value={financialEmail}
                    onChange={(e) => setFinancialEmail(e.target.value)}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        bgcolor: "white",
                        "& fieldset": { borderColor: "rgba(0,0,0,0.12)" },
                      },
                    }}
                  />
                  <TextField
                    fullWidth
                    required
                    label="Institution or company name"
                    value={financialBusiness}
                    onChange={(e) => setFinancialBusiness(e.target.value)}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        bgcolor: "white",
                        "& fieldset": { borderColor: "rgba(0,0,0,0.12)" },
                      },
                    }}
                  />
                  <FormControl
                    fullWidth
                    required
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        bgcolor: "white",
                        "& fieldset": { borderColor: "rgba(0,0,0,0.12)" },
                      },
                    }}
                  >
                    <InputLabel id="financial-partner-type-label">Partner type</InputLabel>
                    <Select
                      labelId="financial-partner-type-label"
                      label="Partner type"
                      value={financialPartnerType}
                      onChange={(e) => setFinancialPartnerType(e.target.value)}
                    >
                      {FINANCIAL_PARTNER_TYPES.map((t) => (
                        <MenuItem key={t} value={t}>
                          {t}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                  <Button
                    type="submit"
                    disabled={financialSubmitting}
                    fullWidth
                    sx={{
                      textTransform: "none",
                      bgcolor: "#0b7b4c",
                      color: "#fff",
                      py: 1.25,
                      fontWeight: 600,
                      "&:hover": { bgcolor: "#0a6b3a" },
                    }}
                  >
                    {financialSubmitting ? (
                      <CircularProgress size={22} color="inherit" />
                    ) : (
                      "Submit interest"
                    )}
                  </Button>
                  <Typography variant="caption" sx={{ color: "#6b6b6b", textAlign: "center" }}>
                    Prefer email? Reach us at{" "}
                    <Box component="a" href={`mailto:${PARTNERSHIP_EMAIL}`} sx={{ color: "#0b7b4c" }}>
                      {PARTNERSHIP_EMAIL}
                    </Box>
                    .
                  </Typography>
                </Stack>
              </Box>
            )}
          </Box>
        </Container>
      </Box>

      {/* Early Access Advantage */}
      <Box component="section" sx={{ py: { xs: 8, md: 12 }, bgcolor: "#FFC107" }}>
        <Container maxWidth="lg">
          <Typography variant="h4" sx={{ fontWeight: 700, textAlign: "center", mb: 1, color: "#1a1a1a", fontSize: { xs: "1.5rem", md: "2rem" } }}>
            Early Access Advantage
          </Typography>
          <Typography variant="body1" sx={{ textAlign: "center", mb: 6, color: "#4a4a4a" }}>
            Users who join the waitlist early will receive.
          </Typography>
          <Grid container spacing={3} justifyContent="center">
            {EARLY_ACCESS_ITEMS.map((item) => (
              <Grid item xs={12} sm={6} md={4} key={item}>
                <Box
                  sx={{
                    p: 3,
                    borderRadius: 2,
                    bgcolor: "white",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                  }}
                >
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: "50%",
                      bgcolor: "#0b7b4c",
                      color: "white",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mb: 2,
                    }}
                  >
                    <CheckCircleIcon sx={{ fontSize: 28 }} />
                  </Box>
                  <Typography variant="body1" sx={{ fontWeight: 500, color: "#1a1a1a" }}>
                    {item}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
          <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
            <Button
              component={Link}
              href="#waitlist"
              sx={{
                textTransform: "none",
                color: "#1a1a1a",
                fontWeight: 600,
                "&:hover": { textDecoration: "underline", bgcolor: "transparent" },
              }}
            >
              Join the Waitlist
            </Button>
          </Box>
        </Container>
      </Box>

      {/* People. Business. Capital. CTA */}
      <Box component="section" sx={{ py: { xs: 8, md: 12 }, bgcolor: "#000", color: "white" }}>
        <Container maxWidth="lg">
          <Typography variant="overline" sx={{ color: "#FFC107", fontWeight: 700, letterSpacing: 2, display: "block", textAlign: "center", mb: 1 }}>
            People. Business. Capital.
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: 700, textAlign: "center", mb: 6, color: "white", fontSize: { xs: "1.5rem", md: "2rem" } }}>
            Your next opportunity{" "}
            <Box component="span" sx={{ fontStyle: "italic", color: "#FFC107" }}>
              starts with access.
            </Box>
          </Typography>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} justifyContent="center">
            <Button
              component={Link}
              href="#waitlist"
              variant="contained"
              sx={{
                textTransform: "none",
                backgroundColor: "#FFC107",
                color: "#fff",
                px: 4,
                py: 1.5,
                borderRadius: 2,
                "&:hover": { backgroundColor: "#e6ac00" },
              }}
            >
              Join the Waitlist
            </Button>
            <Button
              component={Link}
              href="#financial-partner"
              variant="outlined"
              sx={{
                textTransform: "none",
                borderColor: "#FFC107",
                color: "#FFC107",
                px: 4,
                py: 1.5,
                borderRadius: 2,
                "&:hover": { borderColor: "#e6ac00", backgroundColor: "rgba(255,193,7,0.08)" },
              }}
            >
              Become a Partner
            </Button>
          </Stack>
          <Typography variant="caption" sx={{ display: "block", textAlign: "center", mt: 2, color: "rgba(255,255,255,0.7)" }}>
            Free to join. Subject to eligibility and approval.
          </Typography>
        </Container>
      </Box>

      {/* Waitlist */}
      <Box id="waitlist" component="section" sx={{ py: { xs: 8, md: 12 }, bgcolor: "#fff" }}>
        <Container maxWidth="sm">
          <Typography variant="h4" sx={{ fontWeight: 700, textAlign: "center", mb: 1, color: "#1a1a1a", fontSize: { xs: "1.5rem", md: "2rem" } }}>
            Be Among the First to Access Still Play
          </Typography>
          <Typography variant="body1" sx={{ textAlign: "center", mb: 6, color: "#4a4a4a" }}>
            Early users get exclusive access when the platform launches.
          </Typography>
          {waitlistSubmitted ? (
            <Box sx={{ textAlign: "center", py: 4 }}>
              <Typography variant="h6" sx={{ mb: 1, color: "#1a1a1a" }}>
                Thanks for joining!
              </Typography>
              <Typography variant="body2" sx={{ color: "#4a4a4a" }}>
                We&apos;ll notify you when Still Play launches.
              </Typography>
            </Box>
          ) : (
            <Box
              component="form"
              onSubmit={handleWaitlistSubmit}
              sx={{
                p: 4,
                borderRadius: 2,
                border: "1px solid",
                borderColor: "rgba(0,0,0,0.12)",
                bgcolor: "white",
              }}
            >
              <Stack spacing={2}>
                {waitlistError ? (
                  <Alert severity="error" onClose={() => setWaitlistError(null)}>
                    {waitlistError}
                  </Alert>
                ) : null}
                <TextField
                  fullWidth
                  label="Full Name"
                  placeholder="Enter your name"
                  value={waitlistName}
                  onChange={(e) => setWaitlistName(e.target.value)}
                  required
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      bgcolor: "#fafafa",
                      "& fieldset": { borderColor: "rgba(0,0,0,0.12)" },
                    },
                  }}
                />
                <TextField
                  fullWidth
                  type="email"
                  label="Email Address"
                  placeholder="Enter your email"
                  value={waitlistEmail}
                  onChange={(e) => setWaitlistEmail(e.target.value)}
                  required
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      bgcolor: "#fafafa",
                      "& fieldset": { borderColor: "rgba(0,0,0,0.12)" },
                    },
                  }}
                />
                <TextField
                  fullWidth
                  label="Business or organization (optional)"
                  placeholder="Company, team, or group name"
                  value={waitlistBusiness}
                  onChange={(e) => setWaitlistBusiness(e.target.value)}
                  helperText="Leave blank if you are signing up only for yourself."
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      bgcolor: "#fafafa",
                      "& fieldset": { borderColor: "rgba(0,0,0,0.12)" },
                    },
                  }}
                />
                <FormControl
                  fullWidth
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      bgcolor: "#fafafa",
                      "& fieldset": { borderColor: "rgba(0,0,0,0.12)" },
                    },
                  }}
                >
                  <InputLabel id="waitlist-partner-type-label">Partner type (optional)</InputLabel>
                  <Select
                    labelId="waitlist-partner-type-label"
                    label="Partner type (optional)"
                    value={waitlistPartnerType}
                    onChange={(e) => setWaitlistPartnerType(e.target.value)}
                  >
                    <MenuItem value="">
                      <em>— Not applicable —</em>
                    </MenuItem>
                    {LANDING_WAITLIST_PARTNER_TYPES.map((t) => (
                      <MenuItem key={t} value={t}>
                        {t}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <Button
                  type="submit"
                  disabled={waitlistSubmitting}
                  sx={{
                    textTransform: "none",
                    bgcolor: "#FFC107",
                    color: "#fff",
                    py: 1.5,
                    fontWeight: 600,
                    "&:hover": { bgcolor: "#e6ac00" },
                  }}
                >
                  {waitlistSubmitting ? (
                    <CircularProgress size={22} color="inherit" />
                  ) : (
                    "Join Waitlist"
                  )}
                </Button>
              </Stack>
            </Box>
          )}
        </Container>
      </Box>
    </Box>
  );
}