"use client";

import { Box, Button, Container, Grid, Typography } from "@mui/material";
import Link from "next/link";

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

export default function IndustriesPage() {
  return (
    <Box sx={{ py: { xs: 6, md: 10 } }}>
      <Container maxWidth="lg">
        <Typography variant="overline" sx={{ color: "#0b7b4c", fontWeight: 700, letterSpacing: 2 }}>
          Multi-industry by design
        </Typography>
        <Typography variant="h3" sx={{ fontWeight: 700, mt: 1, mb: 2, color: "#1a1a1a" }}>
          One infrastructure. Different possibilities.
        </Typography>
        <Typography variant="body1" sx={{ color: "#4a4a4a", maxWidth: 720, mb: 4 }}>
          Each industry has its own assessment criteria, repayment rules and applicable regulatory requirements.
        </Typography>
        <Grid container spacing={2} sx={{ mb: 4 }}>
          {INDUSTRIES.map((ind) => (
            <Grid item xs={6} sm={4} md={3} key={ind}>
              <Box sx={{ p: 2, borderRadius: 2, bgcolor: "#f8f9fa", border: "1px solid", borderColor: "rgba(0,0,0,0.08)", textAlign: "center", height: "100%" }}>
                <Typography variant="body2" sx={{ fontWeight: 600, color: "#1a1a1a" }}>
                  {ind}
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