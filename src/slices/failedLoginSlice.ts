'use client'

import { f_loginKey } from "@/config";
import { RootState } from "@/store";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface failedLogin {
  count: number;
  lastTried: string;
  blocked: boolean;
  errorMsg: string;
}

export const MAX_LOGIN_RETRIES = 3
export const MAX_LOGIN_TIMEOUT = 3
export const currentDateTime: string = new Intl.DateTimeFormat("en-NG", {
  year: "numeric",
  month: "numeric",
  day: "numeric",
  hour: "numeric",
  minute: "numeric",
  second: "numeric",
  hour12: false,
}).format(new Date());


const initialState: failedLogin = {
  count: 0,
  lastTried: currentDateTime,
  blocked: false,
  errorMsg: `No message`,
};

const loadInitialState : ()=>failedLogin = ()=>{
    if (typeof window === "undefined") return initialState;
    try {
        const saved = localStorage.getItem(f_loginKey)
        return saved?(JSON.parse(saved) as failedLogin):initialState
    } catch (error) {
        return initialState
    }
}

// Last tried is returned as "01/01/2027, 12:47:28"

const failedLoginSLice = createSlice({
  name: "failedAuth",
  initialState : loadInitialState(),
  reducers: {
    increaseFailedLogin: (
      state: failedLogin
    ) => {
      state.lastTried = currentDateTime;
      state.count += 1;
      state.blocked = (state.count>=3)?true:false;
      state.errorMsg = `${state.count === MAX_LOGIN_RETRIES ? `You have exhausted your login retries, check in ${MAX_LOGIN_TIMEOUT}mins time` : state.count > MAX_LOGIN_RETRIES ? 'You have Exceeded your Login Retries' : `You have ${MAX_LOGIN_RETRIES-state.count} more retries`}`
    },
    reset: (state: failedLogin) => {
        return initialState
    },
  },
});
export const selectIsBlocked = (state : RootState) => state.loginReducer.blocked
export const failedLoginCount = (state : RootState) => state.loginReducer.count
export const { increaseFailedLogin, reset } = failedLoginSLice.actions;
export default failedLoginSLice.reducer;
