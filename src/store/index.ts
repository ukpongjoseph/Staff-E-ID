'use client'

import { configureStore } from "@reduxjs/toolkit";
import failedLoginReducer from '@/slices/failedLoginSlice'

export const appReducer = configureStore({
    reducer : {
        loginReducer : failedLoginReducer
    }
})

export type RootState = ReturnType<typeof appReducer.getState>