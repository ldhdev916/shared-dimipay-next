import {Stack, Typography} from "@mui/material";
import {userService} from "@/common/di";
import {DimipayTransaction} from "@/application/model/dimipayTransaction";
import {groupBy, sumBy} from "lodash";
import {DimipayUser} from "@/presentation/component/dimipayUser";
import {getAuthenticatedUser} from "@/presentation/getAuthenticatedUser";
import {
    DimipayTransactionGroupTemplate,
    DimipayTransactionTemplate
} from "@/presentation/component/dimipayTransactionTemplate";

export default async function TransactionsPage() {

    await new Promise(resolve => setTimeout(resolve, 3000))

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

    return <DimipayTransactionGroupTemplate
        date={
            <Typography fontSize={16} fontWeight="bold">
                {transactions[0].createdAt.format("YYYY년 MM월 DD일")}
            </Typography>
        }
        totalAmount={
            <Typography fontSize={16} fontWeight="bold">
                총 {sumBy(transactions, transaction => transaction.totalAmount).toLocaleString()}원
            </Typography>
        }
        transactions={
            <>
                {transactions.map(transaction => (
                    <DimipayTransactionTemplate
                        key={transaction.createdAt.toJSON()}
                        title={
                            <Typography fontWeight="500">
                                {transaction.products.join(", ")}
                            </Typography>
                        }
                        amount={
                            <Typography fontWeight="bold" color="primary.dark">
                                {transaction.totalAmount.toLocaleString()}원
                            </Typography>
                        }
                        createdAt={
                            <Typography fontSize={12} fontWeight="500" color="darkgray">
                                {transaction.createdAt.format("a h시 mm분")}
                            </Typography>
                        }
                    />
                ))}
            </>
        }
    />
}