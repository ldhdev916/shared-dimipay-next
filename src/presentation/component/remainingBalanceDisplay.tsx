"use client"

import {Typography} from "@mui/material";
import {useSuspenseQuery} from "@tanstack/react-query";
import {actionGetRemainingBalance} from "@/presentation/actions";
import {userService} from "@/common/di";

export function RemainingBalanceDisplay() {
    const {data} = useSuspenseQuery({
        queryKey: ["remainingBalance"],
        queryFn: async () => {
            if (typeof window === "undefined") {
                return userService().getRemainingBalance()
            } else {
                const {data} = await actionGetRemainingBalance()

                return data ?? 0
            }
        }
    })

    return <Typography>
        남은 잔액:&nbsp;
        <Typography component="span" fontWeight="500" color="success.light">
            {data.toLocaleString()}
        </Typography>
        원
    </Typography>
}