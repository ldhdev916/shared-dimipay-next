import {ColorScheme} from "@/common/colorScheme";
import {Skeleton} from "@mui/material";

export function DimipaySkeleton() {
    return <Skeleton
        variant="rounded"
        sx={{
            width: "100%",
            aspectRatio: "1.5/1",
            height: "auto",
            border: `1px solid ${ColorScheme.gray400}`,
            bgcolor: ColorScheme.gray300
        }}
    />
}