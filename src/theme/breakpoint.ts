"use client";

declare module "@mui/material/styles" {
  interface BreakpointOverrides {
    xs: false;
    sm: false;
    md: false;
    lg: false;
    xl: false;
    mobile: true;
    tablet: true;
    laptop: true;
    desktop: true;
  }
}

export const appBreakPoint = {
  values: {
    mobile: 0,
    tablet: 600,
    laptop: 1000,
    desktop: 1200,
  },
};
