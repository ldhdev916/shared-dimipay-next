"use client"

import {ReactNode} from "react";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {ReactQueryStreamedHydration} from "@tanstack/react-query-next-experimental";
import "@/common/locale"

function makeQueryClient() {
    return new QueryClient()
}

let browserQueryClient: QueryClient | undefined = undefined

function getQueryClient() {
    if (typeof window === 'undefined') {
        return makeQueryClient()
    } else {
        if (!browserQueryClient) browserQueryClient = makeQueryClient()
        return browserQueryClient
    }
}

export function Providers({children}: { children: ReactNode }) {
    const queryClient = getQueryClient()

    return <QueryClientProvider client={queryClient}>
        <ReactQueryStreamedHydration>
            {children}
        </ReactQueryStreamedHydration>
    </QueryClientProvider>
}