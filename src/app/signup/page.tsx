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
import type { idData, signUpDataPayload } from "@/types/index";
import CustomInputField from "@/components/CustomInputField";
import dscLogo from "@/assets/images.jpg";
import Image from "next/image";
import { buttonAnimation } from "@/sttyles/animations";
import { departments, gender, signUpSchema } from "@/config/index";
import Link from "next/link";
import { idKey } from "@/config/index";
import CustomDropdownInput from "@/components/CustomDropdownInput";
import { generateId } from "@/util";

export default function SignInPage() {
  const [disabled, setDisabled] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);

  // reset is used for the password field. To reset on failed login
  const {
    control,
    handleSubmit,
    formState: { isValid },
  } = useForm<signUpDataPayload>({
    mode: "onTouched",
    disabled,
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      fullname: "",
      email: "",
      password: "",
      confirmPassword: "",
      department: undefined,
      phoneNo: "",
      gender: ""
    },
  });
  const submitForm = (data: signUpDataPayload) => {
    // we will setDisabled to be true here to disable interaction as soon as user clicks submit
    try {
      setSubmitting((prevState) => !prevState);
      setDisabled((prevState) => !prevState);
      setTimeout(() => {
        setSubmitting((prevState) => !prevState);
        setDisabled((prevState) => !prevState);
      }, 3000);
      console.log(data);
      const userData:idData = {
        id : generateId('IT'),
        staff : true,
        dateIssued : Intl.DateTimeFormat('en-NG').format(Date.now()),
        updatedAt : Intl.DateTimeFormat('en-NG').format(Date.now()),
        ...data
      }
    //   save the user data in localStorage using theb idKey.
    localStorage.setItem(idKey,JSON.stringify(userData))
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
            open={submitting}
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              margin: "auto",
              gap : "20px"
            }}
          >
            <CircularProgress sx={{ color: "blue" }} />
            <Typography sx={{color : "white"}}>Signing Up....</Typography>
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
          label="Fullname"
          type="text"
          placeholder="Enter your full name"
          name="fullname"
          required
        />
        <CustomInputField
          control={control}
          label="Email"
          type="email"
          placeholder="Enter your email-address"
          name="email"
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
        <CustomInputField
          control={control}
          label="Confirm Password"
          type="password"
          placeholder="Confirm your password"
          name="confirmPassword"
          required
        />
        {/* Department and phone numbers are drop down */}

        <CustomInputField
          control={control}
          label="Phone-Number"
          type="text"
          placeholder="Enter your Nigerian phone-number(can start with +234|234|0)"
          name="phoneNo"
          required
        />
        <CustomDropdownInput name="gender" control={control} label="Enter your gender" options={gender} required/>
        <CustomDropdownInput name="department" control={control} label="Enter your department" options={departments} required/>
        <Button
          sx={{
            "&:hover": buttonAnimation,
          }}
          type="submit"
          variant="contained"
          disabled={!isValid}
        >
          {submitting ? "Submitting..." : "Sign up"}
        </Button>
        <Typography variant="overline" sx={{ textTransform: "none" }}>
          Already have an account ?{" "}
          <Box sx={{ color: "blue" }} component={"span"}>
            <Link href={"/signin"}>Sign in</Link>
          </Box>
        </Typography>
      </Box>
    </Box>
  );
}
