import {Skeleton, Stack} from "@mui/material";
import {getAuthenticatedUser} from "@/presentation/getAuthenticatedUser";
import {DimipayUser} from "@/presentation/component/dimipayUser";
import {
    DimipayTransactionGroupTemplate,
    DimipayTransactionTemplate
} from "@/presentation/component/dimipayTransactionTemplate";

export default async function Loading() {

    const user = await getAuthenticatedUser()

    const transactionLengths = Array.from({length: 4}, () => {

        const length = Math.floor(Math.random() * 3) + 1

        return Array.from({length}, () => {
            return Math.floor(Math.random() * 80) + 160
        })
    })

    return <Stack gap={4} m={2}>
        <DimipayUser user={user}/>

        {
            transactionLengths.map((lengths, index) => (
                <DimipayTransactionGroupTemplate
                    key={index}
                    date={
                        <Skeleton width={125}/>
                    }
                    totalAmount={
                        <Skeleton width={65}/>
                    }
                    transactions={
                        <>
                            {
                                lengths.map((length, index) => (
                                    <DimipayTransactionTemplate
                                        key={index}
                                        title={
                                            <Skeleton width={length}/>
                                        }
                                        amount={
                                            <Skeleton width={45}/>
                                        }
                                        createdAt={
                                            <Skeleton width={70}/>
                                        }
                                    />
                                ))
                            }
                        </>
                    }
                />
            ))
        }
    </Stack>
}