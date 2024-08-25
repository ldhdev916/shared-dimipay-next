import "pretendard/dist/web/static/pretendard.css"

import {createTheme} from "@mui/material";
import {ColorScheme} from "@/common/colorScheme";

export const theme = createTheme({
    typography: {
        fontFamily: "Pretendard"
    },
    palette: {
        mode: "dark",
        background: {
            default: ColorScheme.gray200
        }
    }
})