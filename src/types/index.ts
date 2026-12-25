import * as z from "zod"
import {signInSchema} from '@/'

export type idData = {
    id : string,
    fullname : string,
    email : string,
    password : string,
    confirmPassword : string,
    department : subsidiary,
    phoneNo : string,
    gender : string,
    staff : boolean,
    dateIssued : Date
}
export type signInData = {
    id : string,
    password : string
}

export type signDataPayload = z.infer<typeof signInSchema>


export type subsidiary = 'IT' | 'Sales' | 'Customer support' | 'Media' | 'Emisson' | 'Royal Crest' | 'Digikolo' | 'HR & Admin' | 'Legal' | 'Naingate' | 'Client Operations' | 'Finance' | 'Compliance'


export const staffDepartmentSlug : Record<subsidiary,{title:string, code : string}> = {
    'IT' : {
        title : 'IT department',
        code : 'IT'
    },
    'Sales' : {
        title : 'Sales and Marketing',
        code : 'S&M'
    },
    'Customer support' : {
        title : 'Customer Support',
        code : 'CSP'
    },
    'Media' : {
        title : 'Media Department',
        code : 'MED'
    },
    'Emisson' : {
        title : 'Emisson Department',
        code : 'EMS'
    },
    'Royal Crest' : {
        title : 'Royal Crest Homes',
        code : 'RYC'
    },
    'Digikolo' : {
        title : 'Digikolo',
        code : 'DGK'
    },
    'HR & Admin' : {
        title : 'Human Resource and Admin',
        code : 'HRA'
    },
    'Legal' : {
        title : 'Legal Department',
        code : 'LGL'
    },
    'Naingate' : {
        title : 'Naingate Insurance',
        code : 'NGI'
    },
    'Client Operations' : {
        title : 'Client Operations',
        code : 'CLO'
    },
    'Finance' : {
        title : 'Finance Department',
        code : 'FIN'
    },
    'Compliance' : {
        title : 'Compliance Department',
        code : 'CPL'
    },
}

