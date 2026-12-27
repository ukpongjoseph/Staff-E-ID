import * as z from "zod"
import {signInSchema, signUpSchema} from '@/config/index'

export type idData = {
    id : string,
    fullname : string,
    email : string,
    password : string,
    department : subsidiary,
    phoneNo : string,
    gender : string,
    staff : boolean,
    // should be iso date of zod schema type z.iso.date() e.g '2026-09-10'. Generation should explore the use of iso date
    dateIssued : string,
    updatedAt : string
}

export type signInDataPayload = z.infer<typeof signInSchema>
export type signUpDataPayload = z.infer<typeof signUpSchema>


export type subsidiary = 'IT' | 'Sales' | 'Customer support' | 'Media' | 'Emisson' | 'Royal Crest' | 'Digikolo' | 'HR & Admin' | 'Legal' | 'Naingate' | 'Client Operations' | 'Finance' | 'Compliance'



