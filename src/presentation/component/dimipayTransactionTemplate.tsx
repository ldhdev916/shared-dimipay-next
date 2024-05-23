import {Box, Divider, Stack} from "@mui/material";
import {ReactNode} from "react";

export function DimipayTransactionGroupTemplate({date, totalAmount, transactions}: {
    date: ReactNode,
    totalAmount: ReactNode,
    transactions: ReactNode
}) {
    return <Stack gap={2}>
        <Stack
            direction="row"
            justifyContent="space-between"
        >
            {date}

            {totalAmount}
        </Stack>

        <Divider/>

        {transactions}
    </Stack>
}

export function DimipayTransactionTemplate({title, amount, createdAt}: {
    title: ReactNode,
    amount: ReactNode,
    createdAt: ReactNode
}) {
    return <Stack>
        <Stack
            direction="row"
            justifyContent="space-between"
        >
            {title}

            {amount}
        </Stack>

        <Box alignSelf="flex-start">
            {createdAt}
        </Box>
    </Stack>
}