'use client'

import { Box, Fade } from "@mui/material";
import React from "react";

type fadeinProp={
    timeout : number,
    children : React.ReactElement,
    isText? : boolean
    // ref? : React.Ref
}

export default function CustomFade({children, timeout, isText} : fadeinProp){
    return (
        <Fade in={true} timeout={timeout}>
            <Box sx={{
                textAlign : isText?"center":null
            }}>{children}</Box>
        </Fade>
    )
}