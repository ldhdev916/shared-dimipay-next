import {DimipayQR} from "@/presentation/component/dimipayQR";
import {DimipayTemplate} from "@/presentation/component/dimipayTemplate";
import {Box, Link, Stack} from "@mui/material";
import NextLink from "next/link"
import {RemainingBalanceDisplay} from "@/presentation/component/remainingBalanceDisplay";
import {DimipayUser} from "@/presentation/component/dimipayUser";

export default function Home() {
    return <>
        <DimipayTemplate>
            <DimipayQR/>
        </DimipayTemplate>

        <Stack gap={0.4} ml={4} mt={4}>
            <DimipayUser/>

            <RemainingBalanceDisplay/>

            <Box>
                <Link
                    component={NextLink}
                    href="/transactions"
                    color="secondary"
                >
                    구매 내역 보기
                </Link>
            </Box>
        </Stack>
    </>
}