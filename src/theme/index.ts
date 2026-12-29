'use client'

import { createTheme } from '@mui/material/styles'
import { appBreakPoint } from './breakpoint'
import { Theme } from '@emotion/react'

const appTheme  : Theme= createTheme({
    breakpoints : appBreakPoint
})

export default appTheme