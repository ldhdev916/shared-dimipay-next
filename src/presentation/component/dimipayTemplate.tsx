import {ReactNode} from "react";
import {Box} from "@mui/material";

export function DimipayTemplate({children}: {children: ReactNode}) {

    return <Box sx={{
        width: "100%",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: -1000
    }}>
        <Box pb="10.3rem">
            {children}
        </Box>
    </Box>
}