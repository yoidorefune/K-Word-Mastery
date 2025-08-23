import { HistoryClient } from "@/components/history/history-client";
import { Suspense } from "react";

function HistoryPageSkeleton() {
    return <div className="container mx-auto py-8">Loading...</div>
}

export default function HistoryPage() {
    return (
        <main>
            <Suspense fallback={<HistoryPageSkeleton />}>
                <HistoryClient />
            </Suspense>
        </main>
    );
}
