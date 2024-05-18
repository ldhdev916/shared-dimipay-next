import {QR_CODE_SIZE} from "@/common/consts";
import {Skeleton} from "@mui/material";

export function DimipayLoadingSkeleton() {
    return <Skeleton variant="rounded" width={QR_CODE_SIZE} height={QR_CODE_SIZE}/>
}