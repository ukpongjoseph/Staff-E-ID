"use client";

import { Box, Button } from "@mui/material";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { signInDataPayload } from "@/types/index";
import CustomInputField from "@/components/CustomInputField";
import dscLogo from "@/assets/images.jpg";
import Image from "next/image";
import { buttonAnimation } from "@/sttyles/animations";
import { signInSchema } from "@/types/index";

export default function SignInPage() {

  const [disabled, setDisabled] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);

 

  // reset is used for the password field. To reset on failed login
  const { control, handleSubmit, formState : {isValid}} = useForm<signInDataPayload>({
    mode: "onTouched",
    disabled,
    resolver: zodResolver(signInSchema),
    defaultValues: {
      id: "",
      password: "",
    },
  });
  const submitForm = (data: signInDataPayload) => {
    if(isValid)alert("submitting form");
    console.log(isValid)
    // we will setDisabled to be true here to disable interaction as soon as user clicks submit
    try {
      console.log(data);
      setDisabled(true);
      setSubmitting(true);
      setTimeout(()=>{
        setSubmitting(false)
      }, 1000)
    } catch (error) {
      setSubmitting(false);
      alert(error);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "20px",
      }}
    >
      {/* image div
      <Box component={"span"}>
        <Box component={"img"} src={dscLogo.src} alt="" />
      </Box> */}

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
      {submitting && <Box></Box>}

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
        />
        <CustomInputField
          control={control}
          label="Password"
          type="password"
          placeholder="Enter your password"
          name="password"
        />
        <Button
          sx={{
            "&:hover": buttonAnimation,
          }}
          type="submit"
          variant="contained"
          disabled={!isValid}
        >
          Login
        </Button>
      </Box>
    </Box>
  );
}
