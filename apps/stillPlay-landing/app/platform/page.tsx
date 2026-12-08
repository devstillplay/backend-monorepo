"use client";

import { Box, Button, Container, Grid, Stack, Typography } from "@mui/material";
import Link from "next/link";

const FLOW = [
  "Credit assessment",
  "Funding",
  "Transaction authorisation",
  "Settlement",
  "Repayment tracking",
];

export default function PlatformPage() {
  return (
    <Box sx={{ py: { xs: 6, md: 10 } }}>
      <Container maxWidth="lg">
        <Typography variant="overline" sx={{ color: "#0b7b4c", fontWeight: 700, letterSpacing: 2 }}>
          Platform
        </Typography>
        <Typography variant="h3" sx={{ fontWeight: 700, mt: 1, mb: 2, color: "#1a1a1a" }}>
          Still Play Core. One connected flow.
        </Typography>
        <Typography variant="body1" sx={{ color: "#4a4a4a", maxWidth: 720, mb: 6 }}>
          STILL PLAY is the infrastructure that connects people who need credit, businesses that serve them, and capital that makes it possible.
        </Typography>
        <Grid container spacing={2} sx={{ mb: 6 }}>
          {FLOW.map((step, i) => (
            <Grid item xs={12} sm={6} md key={step}>
              <Box
                sx={{
                  p: 3,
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
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    bgcolor: "#FFC107",
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 700,
                    mx: "auto",
                    mb: 1.5,
                  }}
                >
                  {i + 1}
                </Box>
                <Typography variant="body1" sx={{ fontWeight: 600, color: "#1a1a1a" }}>
                  {step}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
        <Stack direction="row" spacing={2}>
          <Button component={Link} href="/" variant="contained" sx={{ textTransform: "none", bgcolor: "#FFC107", color: "#fff", "&:hover": { bgcolor: "#e6ac00" } }}>
            Back to home
          </Button>
        </Stack>
      </Container>
    </Box>
  );
}