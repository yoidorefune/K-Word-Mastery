import { HistoryClient } from "@/components/history/history-client";
import { ClientOnly } from "@/components/client-only";

function HistoryPageSkeleton() {
    return <div className="container mx-auto py-8">Loading...</div>
}

export default function HistoryPage() {
    return (
        <main>
            <ClientOnly fallback={<HistoryPageSkeleton />}>
                <HistoryClient />
            </ClientOnly>
        </main>
    );
}
