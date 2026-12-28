import { subsidiary } from "@/types";
import { staffDepartmentSlug } from "@/config";

export function generateId(dept:subsidiary):string{
    const initSlug = staffDepartmentSlug[dept].code
    return `${initSlug}-${crypto.randomUUID().slice(0, (crypto.randomUUID().length - (initSlug.length)))}`
}



    /*
        SIMPLIFIED VERSION OF THE ABOVE FUNCTION
    
    */ 
    // const initSlug = staffDepartmentSlug[dept].code 
    // const initiatorLenght = initSlug.length
    // const start=0
    // const end = crypto.randomUUID().length - initiatorLenght
    // const idSlug = crypto.randomUUID().slice(start, end)
    // return `${initSlug}-${idSlug}`



    export const sleep = (ms:number)=>{
      return new Promise((resolve)=>setTimeout(resolve, ms))
     }