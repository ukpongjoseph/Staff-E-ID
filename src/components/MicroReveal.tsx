"use client";

import { Box } from "@mui/material";
import { keyframes } from "@mui/material/styles";

type ReavealProp = {
  delay?: number;
  duration?: number;
  children: React.ReactElement;
};

const revealKeyframe = keyframes`
    0%{
        opacity:0;
        transform:translateY(12px)
    }
    25%{
        opacity:0.25;
        transform:translateY(9px)
    }
    50%{
        opacity:0.5;
        transform:translateY(6px)
    }
    75%{
        opacity:0.75;
        transform:translateY(3pxpx)
    }
    100%{
        opacity:1.0;
        transform:translateY(0px)
    }
`;

export default function MicroReveal({
  delay = 0,
  duration = 0.5,
  children,
}: ReavealProp) {
  return (
    <Box
      sx={{
        animation: `${revealKeyframe} ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms both`,
      }}
    >
      {children}
    </Box>
  );
}
