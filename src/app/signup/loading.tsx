import { Box, CircularProgress } from "@mui/material";

export default function LoadingState(){
    return (
        <Box>
            <CircularProgress/>
            <Box component={"p"} sx={{color : "grey", fontWeight : "bold"}}>Loading...</Box>
        </Box>
    )
}