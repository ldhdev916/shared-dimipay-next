import {Divider, Stack, Typography} from "@mui/material";
import {userService} from "@/common/di";
import {DimipayTransaction} from "@/application/model/dimipayTransaction";
import {groupBy, sumBy} from "lodash";
import {DimipayUser} from "@/presentation/component/dimipayUser";
import {getAuthenticatedUser} from "@/presentation/getAuthenticatedUser";

export default async function TransactionsPage() {

    const user = await getAuthenticatedUser()

    const transactions = (await userService().getTransactions()).toSorted((a, b) => b.createdAt.diff(a.createdAt))

    const grouped = Object.values(groupBy(transactions, transaction => transaction.createdAt.format("YYYY-MM-DD")))

    return <Stack gap={4} m={2}>
        <DimipayUser user={user}/>

        {
            grouped.length > 0
                ?
                grouped.map(transactions => (
                    <DimipayTransactionGroup
                        key={transactions[0].createdAt.format("YYYY-MM-DD")}
                        transactions={transactions}
                    />
                ))
                :
                <Typography
                    fontSize={22}
                    fontWeight="bold"
                    alignSelf="center"
                    color="info.dark"
                >
                    구매 내역이 없습니다
                </Typography>
        }
    </Stack>
}

function DimipayTransactionGroup({transactions}: { transactions: DimipayTransaction[] }) {
    return <Stack gap={2}>
        <Stack
            direction="row"
            justifyContent="space-between"
        >
            <Typography fontSize={16} fontWeight="bold">
                {transactions[0].createdAt.format("YYYY년 MM월 DD일")}
            </Typography>

            <Typography fontSize={16} fontWeight="bold">
                총 {sumBy(transactions, transaction => transaction.totalAmount).toLocaleString()}원
            </Typography>
        </Stack>

        <Divider/>

        {
            transactions.map(transaction => (
                <Stack key={transaction.createdAt.toJSON()}>
                    <Stack
                        direction="row"
                        justifyContent="space-between"
                    >
                        <Typography fontWeight="500">
                            {transaction.products.join(", ")}
                        </Typography>

                        <Typography fontWeight="bold" color="primary.dark">
                            {transaction.totalAmount.toLocaleString()}원
                        </Typography>
                    </Stack>

                    <Typography fontSize={12} fontWeight="500" color="darkgray">
                        {transaction.createdAt.format("a h시 mm분")}
                    </Typography>
                </Stack>
            ))
        }
    </Stack>
}