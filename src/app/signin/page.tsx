"use client";

import { Box, Button } from "@mui/material";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import type { signInData } from "@/types/index";
import CustomInputField from "@/components/CustomInputField";
import dscLogo from "@/assets/images.jpg";
import Image from "next/image";
import { buttonAnimation } from "@/sttyles/animations";
const signInSchema = z.object({
  id: z.string().length(10),
  password: z.string().length(6, "Password must be exactly 6 characters"),
});
export default function SignInPage() {
  const [disabled, setDisabled] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);

  type Form = z.infer<typeof signInSchema>;

  // reset is used for the password field. To reset on failed login
  const { watch, control, handleSubmit, reset } = useForm<Form>({
    // mode: "onTouched",
    disabled,
    resolver: zodResolver(signInSchema),
    defaultValues: {
      id: "",
      password: "",
    },
  });
  const submitForm = (data: Form) => {
    alert("submitting form");
    // we will setDisabled to be true here to disable interaction as soon as user clicks submit
    try {
      console.log(formId);
      console.log(formPassword);
      console.log(data);
      setDisabled(true);
      setSubmitting(true);
    } catch (error) {
      setSubmitting(false);
      alert(error);
    }
  };

  // watches the entire form
  const formId = watch("id");
  const formPassword = watch("password");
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
          disabled={submitting || !formId || !formPassword}
        >
          Login
        </Button>
      </Box>
    </Box>
  );
}
