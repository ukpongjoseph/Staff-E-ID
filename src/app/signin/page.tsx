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

    type Form = z.infer<typeof signInSchema>

    // reset is used for the password field. To reset on failed login
    const {watch, control, handleSubmit, reset} = useForm<Form>({
        mode : 'onTouched',
        disabled,
        resolver : zodResolver(signInSchema),
        defaultValues : {
            id : "",
            password : ""
        },
    })
    const submitForm = (data : Form) => {
        // we will setDisabled to be true here to disable interaction as soon as user clicks submit
        try {
            console.log(form)
            console.log(data)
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
    },[])
    // watches the entire form
    const form = watch();
    return (
        <Box sx={{
            display : "flex",
            flexDirection : "column",
            gap : "20px"
        }}>
            {/* image div */}
            {/* <Box component={"span"}>
                <Box component={"img"} src={""} alt=""/>
            </Box> */}

            {/* Loading state */}
            {submitting && <Box>
                                
                           </Box>}
            

            <Box sx={{
                display : "flex",
                flexDirection : "column",
                gap : "15px"
            }} onSubmit={handleSubmit(submitForm)} component={"form"}>
                <CustomInputField control={control} label="ID" type="text" placeholder="Enter your staffID" name="id"/>
                <CustomInputField control={control} label="Password" type="password" placeholder="Enter your password" name="password"/>
                <Button disabled={submitting && !form}>Login</Button>
            </Box>
        </Box>
    )
}