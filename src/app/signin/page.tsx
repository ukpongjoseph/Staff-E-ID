"use client";

import {
  Backdrop,
  Box,
  Button,
  CircularProgress,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { signInDataPayload } from "@/types/index";
import CustomInputField from "@/components/CustomInputField";
import dscLogo from "@/assets/images.jpg";
import Image from "next/image";
import { buttonAnimation } from "@/sttyles/animations";
import { signInSchema } from "@/config/index";
import Link from "next/link";

export default function SignInPage() {
  const [disabled, setDisabled] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);

  // reset is used for the password field. To reset on failed login
  const {
    control,
    handleSubmit,
    formState: { isValid },
  } = useForm<signInDataPayload>({
    mode: "onTouched",
    disabled,
    resolver: zodResolver(signInSchema),
    defaultValues: {
      id: "",
      password: "",
    },
  });
  const submitForm = (data: signInDataPayload) => {
    // we will setDisabled to be true here to disable interaction as soon as user clicks submit
    try {
      setSubmitting((prevState) => !prevState);
      setDisabled((prevState) => !prevState);
      setTimeout(() => {
        setSubmitting((prevState) => !prevState);
        setDisabled((prevState) => !prevState);
      }, 1000);
      console.log(data);
    } catch (error) {
      setSubmitting((prevState) => !prevState);
      alert(error);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Next Image */}
      <Box>
        <Image
          loading="eager"
          src={dscLogo}
          alt="dsc logo"
          width={200}
          height={200}
        />
      </Box>
      {/* Loading state */}
      {submitting && (
        <Box
          sx={{
            zIndex: 1,
          }}
        >
          <Backdrop
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              margin: "auto",
              gap : "20px"
            }}
            open={submitting}
          >
            <CircularProgress sx={{ color: "blue" }} />
            <Typography sx={{color : "white"}}>Signing In....</Typography>
          </Backdrop>
        </Box>
      )}

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
        }}
        onSubmit={handleSubmit(submitForm)}
        component={"form"}
      >
        <CustomInputField
          control={control}
          label="ID"
          type="text"
          placeholder="Enter your staffID"
          name="id"
          required
        />
        <CustomInputField
          control={control}
          label="Password"
          type="password"
          placeholder="Enter your password"
          name="password"
          required
        />
        <Button
          sx={{
            "&:hover": buttonAnimation,
          }}
          type="submit"
          variant="contained"
          disabled={!isValid}
        >
          {submitting ? "Submitting..." : "Login"}
        </Button>
        <Typography variant="overline" sx={{ textTransform: "none" }}>
          Don&apos;t have an account yet?{" "}
          <Box component={"span"} sx={{ color: "blue" }}>
            <Link href={"/signup"}>Sign up</Link>
          </Box>
        </Typography>
      </Box>
    </Box>
  );
}
