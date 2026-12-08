"use client";

import { Box, Button, Container, Grid, Stack, Typography } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import XIcon from "@mui/icons-material/X";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import YouTubeIcon from "@mui/icons-material/YouTube";
import Link from "next/link";

import {
  COMPANY_NAME,
  RC_NUMBER,
  COMPANY_ADDRESS,
  PARTNERSHIP_EMAIL,
  SUPPORT_EMAIL,
} from "../lib/config";

const COLS = [
  {
    title: "Platform",
    links: [
      { label: "Overview", href: "/" },
      { label: "How It Works", href: "/#home" },
      { label: "Platform", href: "/platform" },
      { label: "Security & Trust", href: "/security" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Individuals", href: "/#waitlist" },
      { label: "Businesses", href: "/businesses" },
      { label: "App", href: "/wallet" },
      { label: "Card", href: "/card" },
      { label: "Liquidity Partners", href: "/#financial-partner" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Industries", href: "/industries" },
      { label: "Resources", href: "/blog" },
      { label: "FAQs", href: "/faq" },
      { label: "Help Centre", href: "/faq" },
      { label: "Contact", href: `mailto:${PARTNERSHIP_EMAIL}` },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Cookies", href: "/privacy" },
      { label: "Legal & Compliance", href: "/terms" },
    ],
  },
];

const SOCIALS = [
  { icon: FacebookIcon, href: "https://www.facebook.com/StillPlay", label: "Facebook" },
  { icon: InstagramIcon, href: "https://www.instagram.com/official_stillplay/", label: "Instagram" },
  { icon: XIcon, href: "https://x.com/TheStillPlay", label: "X" },
  { icon: LinkedInIcon, href: "https://www.linkedin.com/company/still-play-by-utilii-loci/", label: "LinkedIn" },
  { icon: YouTubeIcon, href: "https://www.youtube.com/@TheStillPlay", label: "YouTube" },
];

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        py: 6,
        px: 2,
        bgcolor: "#f5f5f5",
        color: "#1a1a1a",
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} md={3}>
            <Box
              component={Link}
              href="/"
              sx={{ display: "inline-block", mb: 2, textDecoration: "none" }}
            >
              <Box
                component="img"
                src="/assets/svg/STILL PLAYLOGOBL.svg"
                alt="Still Play"
                sx={{ height: 36, width: "auto" }}
              />
            </Box>
            <Stack spacing={0.5}>
              <Typography variant="body2" sx={{ color: "#1a1a1a" }}>
                {COMPANY_NAME}
              </Typography>
              <Typography variant="body2" sx={{ color: "#4a4a4a" }}>
                RC: {RC_NUMBER}
              </Typography>
              <Typography variant="body2" sx={{ color: "#4a4a4a" }}>
                {COMPANY_ADDRESS}
              </Typography>
            </Stack>
            <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
              {SOCIALS.map((s) => {
                const Icon = s.icon;
                return (
                  <Box
                    key={s.label}
                    component="a"
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    sx={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      bgcolor: "white",
                      border: "1px solid rgba(0,0,0,0.12)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#4a4a4a",
                      textDecoration: "none",
                      "&:hover": { color: "#0b7b4c", borderColor: "#0b7b4c" },
                    }}
                  >
                    <Icon sx={{ fontSize: 18 }} />
                  </Box>
                );
              })}
            </Stack>
          </Grid>
          {COLS.map((col) => (
            <Grid item xs={6} sm={3} md key={col.title}>
              <Typography
                variant="caption"
                sx={{ fontWeight: 700, textTransform: "uppercase", color: "#1a1a1a", display: "block", mb: 1.5 }}
              >
                {col.title}
              </Typography>
              <Stack spacing={0.5}>
                {col.links.map((l) => (
                  <Button
                    key={l.label}
                    component={Link}
                    href={l.href}
                    color="inherit"
                    size="small"
                    sx={{ justifyContent: "flex-start", textTransform: "none", color: "#4a4a4a", p: 0, minWidth: 0 }}
                  >
                    {l.label}
                  </Button>
                ))}
              </Stack>
            </Grid>
          ))}
        </Grid>
        <Box
          sx={{
            borderTop: "1px solid rgba(0,0,0,0.12)",
            mt: 4,
            pt: 4,
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: "center",
            justifyContent: "center",
            gap: 2,
            position: "relative",
          }}
        >
          <Typography variant="body2" sx={{ textAlign: "center", color: "#4a4a4a" }}>
            © {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.
          </Typography>
          <Typography variant="caption" sx={{ textAlign: "center", color: "#6b6b6b", maxWidth: 720 }}>
            Still Play is a credit infrastructure platform by Utilii Loci Ltd. It is not a bank. Credit is subject to eligibility, affordability assessment and clear repayment terms.
          </Typography>
        </Box>
        <Box sx={{ display: "flex", justifyContent: "center", mt: 2, gap: 2, flexWrap: "wrap" }}>
          <Box component="a" href={`mailto:${PARTNERSHIP_EMAIL}`} sx={{ color: "#4a4a4a", textDecoration: "none", fontSize: 14 }}>
            {PARTNERSHIP_EMAIL}
          </Box>
          <Box component="a" href={`mailto:${SUPPORT_EMAIL}`} sx={{ color: "#4a4a4a", textDecoration: "none", fontSize: 14 }}>
            {SUPPORT_EMAIL}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}