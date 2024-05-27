"use client"

import appLogo from "@/../public/icon.png"
import Image from "next/image";
import {useLongPress} from "use-long-press";
import {useRouter} from "next/navigation";

export function AppTestLoginAppLogo() {

    const router = useRouter()

    const bind = useLongPress(
        () => router.push("/apptestdangeroushiddenlogin"),
        {
            threshold: 3000
        }
    )

    return <Image
        width={128}
        src={appLogo}
        alt="로고"
        {...bind()}
    />

}