'use client'

import { Box, Button } from "@mui/material";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import type{signInData} from '@/types/index'
import CustomInputField from "@/components/CustomInputField";

export default function SignInPage(){
    const [disabled, setDisabled] = useState<boolean>(false)
    const [submitting, setSubmitting] = useState<boolean>(false)
    const signInSchema = z.object({
        id : z.string(),
        password : z.string()
    })

    // reset is used for the password field. To reset on failed login
    const {register, watch, control, handleSubmit, reset} = useForm<signInData>({
        mode : 'onTouched',
        disabled,
        resolver : zodResolver(signInSchema),
        defaultValues : {
            id : "",
            password : ""
        },
    })
    const submitForm = (data : signInData) => {
        // we will setDisabled to be true here to disable interaction as soon as user clicks submit
        try {
            setDisabled(true)
            setSubmitting(true)
            console.log(data)
        } catch (error) {
            setSubmitting(false)
            alert(error)
        }
    }
    // on page render, also useful on form submission
    useEffect(()=>{
        reset()
    })
    // watches the entire form
    const form = watch();
    return (
        <Box sx={{
            display : "flex",
            flexDirection : "column",
            gap : "20px"
        }}>
            {/* image div */}
            <Box component={"span"}>
                <Box component={"img"} src={""} alt=""/>
            </Box>
            <Box sx={{
                display : "flex",
                flexDirection : "column",
                gap : "15px"
            }} onSubmit={handleSubmit(submitForm)} component={"form"}>
                <CustomInputField {...register('id', {required: true})}/>
                <CustomInputField {...register('password', {required: true, maxLength : 8})}/>
                <Button disabled={submitting && !form}>Login</Button>
            </Box>
        </Box>
    )
}