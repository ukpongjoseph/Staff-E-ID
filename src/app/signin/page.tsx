"use client";

import {
  Backdrop,
  Box,
  Button,
  CircularProgress,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { signInDataPayload } from "@/types/index";
import CustomInputField from "@/components/CustomInputField";
import dscLogo from "@/assets/images.jpg";
import Image from "next/image";
import { buttonAnimation } from "@/sttyles/animations";
import { signInSchema } from "@/config/index";
import Link from "next/link";
import CustomFade from "@/components/CustomFade";
import MicroReveal from "@/components/MicroReveal";
import { failedLoginCount } from "@/slices/failedLoginSlice";
import {useSelector} from 'react-redux'
export default function SignInPage() {
  const [disabled, setDisabled] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);

  // reset is used for the password field. To reset on failed login
  const {
    control,
    reset,
    handleSubmit,
    formState: { isValid, isSubmitSuccessful },
  } = useForm<signInDataPayload>({
    mode: "onTouched",
    disabled,
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  useEffect(() => {
    if (isSubmitSuccessful) reset();
  }, [isSubmitSuccessful, reset]);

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
  // To be used to disabled the login button after multiple retries until the max-login-retries
  const failedLogin = useSelector(failedLoginCount);
  
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        alignItems: "center",
        justifyContent: "center",
        width: {
          mobile: "95%",
          tablet: "60%",
          laptop: "40%",
        },
      }}
    >
      {/* Next Image */}
      <MicroReveal duration={50}>
        <Box
          sx={{
            height: "100px",
            width: "100px",
            margin: "auto",
            borderRadius: "10px",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
          }}
        >
          <Image
            loading="eager"
            src={dscLogo}
            alt="dsc logo"
            width={70}
            height={70}
          />
        </Box>
      </MicroReveal>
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
              gap: "20px",
            }}
            open={submitting}
          >
            <CircularProgress sx={{ color: "blue" }} />
            <Typography sx={{ color: "white" }}>Signing In....</Typography>
          </Backdrop>
        </Box>
      )}

      <MicroReveal duration={100}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "15px",
            borderRadius: "20px",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
            p: 5,
            justifyContent:"center",
          }}
          onSubmit={handleSubmit(submitForm)}
          component={"form"}
        >
          <CustomFade timeout={100}>
            <CustomInputField
              control={control}
              label="E-mail"
              type="email"
              placeholder="Enter your E-mail address"
              name="email"
              required
            />
          </CustomFade>

          <CustomFade timeout={200}>
            <CustomInputField
              control={control}
              label="Password"
              type="password"
              placeholder="Enter your password"
              name="password"
              required
            />
          </CustomFade>
          <CustomFade timeout={300}>
            <Button
              sx={{
                "&:hover": buttonAnimation,
                width : "100%"
              }}
              type="submit"
              variant="contained"
              disabled={!isValid}
            >
              {submitting ? "Submitting..." : "Login"}
            </Button>
          </CustomFade>
          <CustomFade timeout={350} isText>
            <Typography variant="overline" sx={{ textTransform: "none" }}>
              Don&apos;t have an account yet?{" "}
              <Box component={"span"} sx={{ color: "blue" }}>
                <Link href={"/signup"}>Sign up</Link>
              </Box>
            </Typography>
          </CustomFade>
        </Box>
      </MicroReveal>
    </Box>
  );
}
