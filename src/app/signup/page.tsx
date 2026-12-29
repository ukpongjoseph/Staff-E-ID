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
import CustomFade from "@/components/CustomFade";
import MicroReveal from "@/components/MicroReveal";
interface customErrorOption extends ErrorOptions {
  cause: string;
}
export default function SignInPage() {
  const [disabled, setDisabled] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [defaultVal, setDefaultVal] = useState({
    fullname: "",
    email: "",
    password: "",
    confirmPassword: "",
    department: "" as any,
    phoneNo: "",
    gender: "",
  });

  // reset is used for the password field. To reset on failed login
  const {
    control,
    reset,
    handleSubmit,
    formState: { isValid, isSubmitSuccessful },
  } = useForm<signUpDataPayload>({
    mode: "onTouched",
    disabled,
    resolver: zodResolver(signUpSchema),
    defaultValues: defaultVal,
  });

  const transformTimeout = (num: number): number => {
    return 100 + num;
  };

  useEffect(() => {
    if (isSubmitSuccessful) reset();
  }, [reset, isSubmitSuccessful]);

  const submitForm = async (data: signUpDataPayload) => {
    // we will setDisabled to be true here to disable interaction as soon as user clicks submit
    try {
      setSubmitting((prevState) => !prevState);
      setDisabled((prevState) => !prevState);
      setTimeout(() => {
        setSubmitting((prevState) => !prevState);
        setDisabled((prevState) => !prevState);
      }, 3000);
      if (data.department !== undefined) {
        const userData: idData = {
          id: generateId(data.department),
          staff: true,
          dateIssued: Intl.DateTimeFormat("en-NG").format(Date.now()),
          updatedAt: Intl.DateTimeFormat("en-NG").format(Date.now()),
          ...data,
        };
        //   save the user data in localStorage using theb idKey.
        localStorage.setItem(idKey, JSON.stringify(userData));
        setDefaultVal({
          fullname: "",
          email: "",
          password: "",
          confirmPassword: "",
          department: undefined,
          phoneNo: "",
          gender: "",
        });
      } else {
        // customizing the thrown error
        const errorOption: customErrorOption = {
          cause: `Provided department is ${data.department}`,
        };
        throw Error(
          "Cannot generate userId due to Invalid department",
          errorOption,
        );
      }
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
        width: {
          mobile: "95%",
          tablet: "60%",
          laptop: "30%",
        },
        py: {
            tablet : 5,
            laptop : 9
        }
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
            open={submitting}
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              margin: "auto",
              gap: "20px",
            }}
          >
            <CircularProgress sx={{ color: "blue" }} />
            <Typography sx={{ color: "white" }}>Signing Up....</Typography>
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
          <CustomFade timeout={transformTimeout(25)}>
            <CustomInputField
              control={control}
              label="Fullname"
              type="text"
              placeholder="Enter your full name"
              name="fullname"
              required
            />
          </CustomFade>
          <CustomFade timeout={transformTimeout(50)}>
            <CustomInputField
              control={control}
              label="Email"
              type="email"
              placeholder="Enter your email-address"
              name="email"
              required
            />
          </CustomFade>
          <CustomFade timeout={transformTimeout(75)}>
            <CustomInputField
              control={control}
              label="Password"
              type="password"
              placeholder="Enter your password"
              name="password"
              required
            />
          </CustomFade>
          <CustomFade timeout={transformTimeout(100)}>
            <CustomInputField
              control={control}
              label="Confirm Password"
              type="password"
              placeholder="Confirm your password"
              name="confirmPassword"
              required
            />
          </CustomFade>
          {/* Department and phone numbers are drop down */}

          <CustomFade timeout={transformTimeout(125)}>
            <CustomInputField
              control={control}
              label="Phone-Number"
              type="text"
              placeholder="Enter your Nigerian phone-number(can start with +234|234|0)"
              name="phoneNo"
              required
            />
          </CustomFade>
          <CustomFade timeout={transformTimeout(150)}>
            <CustomDropdownInput
              name="gender"
              control={control}
              label="Enter your gender"
              options={gender}
              required
            />
          </CustomFade>
          <CustomFade timeout={transformTimeout(175)}>
            <CustomDropdownInput
              name="department"
              control={control}
              label="Enter your department"
              options={departments}
              required
            />
          </CustomFade>
          <CustomFade timeout={transformTimeout(200)}>
            <Button
              sx={{
                "&:hover": buttonAnimation,
                width : "100%"
              }}
              type="submit"
              variant="contained"
              disabled={!isValid}
            >
              {submitting ? "Submitting..." : "Sign up"}
            </Button>
          </CustomFade>
          <CustomFade timeout={transformTimeout(225)} isText>
            <Typography variant="overline" sx={{ textTransform: "none" }}>
              Already have an account ?{" "}
              <Box sx={{ color: "blue" }} component={"span"}>
                <Link href={"/signin"}>Sign in</Link>
              </Box>
            </Typography>
          </CustomFade>
        </Box>
      </MicroReveal>
    </Box>
  );
}

// "e.g IT for IT Department"
// "male or female"
