import {headers} from "next/headers";
import {Typography} from "@mui/material";
import {redirect} from "next/navigation";

const androidUrl = process.env.APP_ANDROID_URL!
const iosUrl = process.env.APP_IOS_URL!

export default function Download() {
    const userAgent = headers().get("user-agent") ?? ""

    if (/Android/i.test(userAgent)) {
        redirect(androidUrl)
    } else if (/iPhone|iPad|iPod/i.test(userAgent)) {
        redirect(iosUrl)
    } else {
        return <Typography>
            해당 페이지는 모바일 기기에서만 사용 가능합니다
        </Typography>
    }
}