'use client'


import { Box } from '@mui/material'
import {Field, useController, type Control, type FieldValues} from 'react-hook-form'

type customInputProp<T extends FieldValues>={
    required? : boolean,
    label : string,
    type : 'text' | 'password',
    placeholder : string,
    style : React.CSSProperties,
    disabled? : boolean,
    helperText? : string,
    control : Control<T>,
    defaultValue? : any
    name : any
}


export default function CustomInputField<T extends FieldValues>({name, defaultValue, control, type}:customInputProp<T>){
    const {field, formState, fieldState} = useController({
        name,
        defaultValue,
        control
    })
    return (
        <Box>

        </Box>
    )
}