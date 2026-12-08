"use client";

import { Box, Button, Container, Grid, Stack, Typography } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import Link from "next/link";

const ITEMS = [
  "Add credit to checkout",
  "See activity and repayment in one place",
  "Integrate through API and partner tools",
  "Make your business discoverable in Still Play Explore",
];

export default function BusinessesPage() {
  return (
    <Box sx={{ py: { xs: 6, md: 10 } }}>
      <Container maxWidth="lg">
        <Typography variant="overline" sx={{ color: "#0b7b4c", fontWeight: 700, letterSpacing: 2 }}>
          For businesses &amp; partners
        </Typography>
        <Typography variant="h3" sx={{ fontWeight: 700, mt: 1, mb: 2, color: "#1a1a1a" }}>
          Your customers are already at your checkout.
        </Typography>
        <Typography variant="body1" sx={{ color: "#4a4a4a", maxWidth: 720, mb: 4 }}>
          Give eligible customers another way to pay, without building lending technology. One integration. One dashboard. Clear settlement. Subject to an agreed integration and operating model.
        </Typography>
        <Grid container spacing={2} sx={{ mb: 4 }}>
          {ITEMS.map((item) => (
            <Grid item xs={12} sm={6} md={3} key={item}>
              <Box sx={{ p: 2, borderRadius: 2, bgcolor: "#f8f9fa", border: "1px solid", borderColor: "rgba(0,0,0,0.08)", textAlign: "center", height: "100%" }}>
                <CheckCircleIcon sx={{ color: "#0b7b4c", mb: 1 }} />
                <Typography variant="body2" sx={{ fontWeight: 600, color: "#1a1a1a" }}>
                  {item}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
        <Button component={Link} href="/" variant="contained" sx={{ textTransform: "none", bgcolor: "#FFC107", color: "#fff", "&:hover": { bgcolor: "#e6ac00" } }}>
          Back to home
        </Button>
      </Container>
    </Box>
  );
}