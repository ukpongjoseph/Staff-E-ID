"use client";

// Wraps redux Provider in a client component that can accept server components as props or children
import { Provider } from "react-redux";

import { appReducer } from "@/store";

interface Props {
  children: React.ReactElement;
}
export default function CustomStoreProvider({ children }: Props) {
  return <Provider store={appReducer}>{children}</Provider>;
}
