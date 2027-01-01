"use client";
import UnfoldMoreIcon from "@mui/icons-material/UnfoldMore";

interface customDropdownProp<T extends FieldValues> {
  label: string;
  control: Control<T>;
  required?: boolean;
  options: string[];
  name: FieldPath<T>;
  style?: React.CSSProperties;
}

import { Box, MenuItem, Select, Typography } from "@mui/material";
import {
  Control,
  FieldPath,
  FieldValues,
  useController,
} from "react-hook-form";

export function customDropdown() {
  return (
    <>
      <UnfoldMoreIcon></UnfoldMoreIcon>
    </>
  );
}
export default function CustomDropdownInput<T extends FieldValues>({
  name,
  control,
  label,
  required,
  options,
}: customDropdownProp<T>) {
  const { field, fieldState } = useController({
    name,
    control,
  });
  const error = fieldState.error;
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

      <Select
        IconComponent={customDropdown}
        {...field}
        error={!!error}
        displayEmpty
        renderValue={(selected) => {
          if (selected.length === 0) {
            return (
              <Box
                component={"span"}
                sx={{ color: "grey" }}
              >{`Select your ${name}`}</Box>
            );
          } else {
            return selected;
          }
        }}
        sx={{
          "& .MuiSelect-icon": {
            pointerEvents: "auto",
            cursor: "pointer",
          },
          '& .MuiOutlinedInput-notchedOutline':{
            borderColor : `${error?'red':'grey'}`
          }
        }}
      >
        {options.map((option) => (
          <MenuItem value={option}>{option}</MenuItem>
        ))}
      </Select>
      {error && (
        <Typography
          variant="overline"
          color="error"
          sx={{ textTransform: "none" }}
        >
          {error.message}
        </Typography>
      )}
      {/* {error && <Typography variant="overline" color="error" sx={{textTransform:"none"}}>{error.message}</Typography>} */}
    </Box>
  );
}
