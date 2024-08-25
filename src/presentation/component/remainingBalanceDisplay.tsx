"use client"

import {Typography} from "@mui/material";
import {useSuspenseQuery} from "@tanstack/react-query";
import {actionGetRemainingBalance} from "@/presentation/actions";
import {userService} from "@/common/di";
import {animated, useSpring} from "@react-spring/web";
import {useState} from "react";
import {ColorScheme} from "@/common/colorScheme";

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

    const [initialBalance] = useState(data)

    const props = useSpring({
        from: {balance: initialBalance},
        to: {balance: data},
        config: {duration: 1000}
    })

    return <Typography color={ColorScheme.gray900} fontWeight="600" fontSize={14}>
        남은 잔액:&nbsp;
        <Typography component="span" fontWeight="500" color="success.light" fontSize={14}>
            <animated.span>
                {props.balance.to((balance: number) => Math.floor(balance).toLocaleString())}
            </animated.span>
        </Typography>
        원
    </Typography>
}