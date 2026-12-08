"use client";

import { Box, Button, Container, Grid, Typography } from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import TuneIcon from "@mui/icons-material/Tune";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import AssessmentIcon from "@mui/icons-material/Assessment";
import Link from "next/link";

const ITEMS = [
  { title: "See the full amount", desc: "Review charges, total repayable and due dates before saying yes.", icon: VisibilityIcon },
  { title: "Set your own limits", desc: "Spending and category controls designed to keep use within your means.", icon: TuneIcon },
  { title: "Stay ahead of due dates", desc: "Repayment reminders and clear visibility of what you owe.", icon: NotificationsActiveIcon },
  { title: "Assessed, never assumed", desc: "Access based on affordability, verification and risk assessment.", icon: AssessmentIcon },
];

export default function SecurityPage() {
  return (
    <Box sx={{ py: { xs: 6, md: 10 } }}>
      <Container maxWidth="lg">
        <Typography variant="overline" sx={{ color: "#0b7b4c", fontWeight: 700, letterSpacing: 2 }}>
          Responsible by design
        </Typography>
        <Typography variant="h3" sx={{ fontWeight: 700, mt: 1, mb: 2, color: "#1a1a1a" }}>
          We put the fine print first.
        </Typography>
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <Grid item xs={12} sm={6} md={3} key={item.title}>
                <Box sx={{ p: 3, borderRadius: 2, bgcolor: "#f8f9fa", border: "1px solid", borderColor: "rgba(0,0,0,0.08)", height: "100%" }}>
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
        <Button component={Link} href="/" variant="contained" sx={{ textTransform: "none", bgcolor: "#FFC107", color: "#fff", "&:hover": { bgcolor: "#e6ac00" } }}>
          Back to home
        </Button>
      </Container>
    </Box>
  );
}