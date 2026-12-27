'use client'

interface customDropdownProp<T extends FieldValues>{
    label : string,
    control : Control<T>
    required? : boolean
    options : string[]
    name : FieldPath<T>
    style? : React.CSSProperties
}

import { Box, MenuItem, Select, Typography } from "@mui/material";
import { Control, FieldPath, FieldValues, useController } from "react-hook-form";

export default function CustomDropdownInput<T extends FieldValues>({name, control, label, required, options}:customDropdownProp<T>){
    const {field, fieldState} = useController({
        name,
        control
    })
    const error = fieldState.error
    return (
        <Box>
            <Typography>{label} {required&&<Box component={'span'} sx={{color:'red'}}>*</Box>}</Typography>
            <Select>
                {
                    options.map((option)=><MenuItem/>)
                }
            </Select>
        </Box>
    )
}