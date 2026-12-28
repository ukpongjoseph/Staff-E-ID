'use client'

import { Box, Fade } from "@mui/material";
import React from "react";

type fadeinProp={
    timeout : number,
    children : React.ReactElement,
    // ref? : React.Ref
}

export default function CustomFade({children, timeout} : fadeinProp){
    return (
        <Fade in={true} timeout={timeout}>
            <Box>{children}</Box>
        </Fade>
    )
}