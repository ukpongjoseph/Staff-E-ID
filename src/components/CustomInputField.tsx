"use client";

import { Box, Fade, IconButton, TextField, Typography } from "@mui/material";
import {
  FieldPath,
  useController,
  type Control,
  type FieldValues,
} from "react-hook-form";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { useState } from "react";

interface customInputProp<T extends FieldValues> {
  required?: boolean;
  label: string;
  type: "text" | "password" | "email";
  placeholder: string;
  style?: React.CSSProperties;
  disabled?: boolean;
  helperText?: string;
  control: Control<T>;
  name: FieldPath<T>;
}

export default function CustomInputField<T extends FieldValues>({
  name,
  control,
  type,
  placeholder,
  label,
  style,
  required,
}: customInputProp<T>) {
  const { field, fieldState } = useController({
    name,
    control,
  });
  const error = fieldState.error;
  const [reveal, setReveal] = useState<boolean>(type === "password");
  const isPassword = type === "password" && reveal;
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Typography>
        {label}{" "}
        {required && (
          <Box component={"span"} sx={{ color: "red" }}>
            *
          </Box>
        )}
      </Typography>
      <TextField
        sx={{
          ...style,
          '& .MuiOutlinedInput-notchedOutline':{
            borderColor : `${error?'red':'grey'}`
          }
        }}
        error={!!error}
        slotProps={{
          input: {
            endAdornment: type == "password" && (
              <IconButton
                onClick={() => {
                  setReveal(!reveal);
                }}
              >
                {reveal ? <VisibilityOffIcon /> : <VisibilityIcon />}
              </IconButton>
            )
          },
        }}
        type={!isPassword ? "text" : isPassword ? "password" : type}
        placeholder={placeholder}
        {...field}
      />
      {error && (
        <Typography
          variant="overline"
          color="error"
          sx={{ textTransform: "none" }}
        >
          {error.message}
        </Typography>
      )}
    </Box>
  );
}
