import { HistoryClient } from "@/components/history/history-client";
import { ClientOnly } from "@/components/client-only";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

function HistoryPageSkeleton() {
    return (
        <div className="container mx-auto py-8">
            <Card className="w-full max-w-4xl mx-auto shadow-lg">
                <CardHeader>
                    <CardTitle className="text-2xl font-headline">成績一覧</CardTitle>
                    <CardDescription>これまでのテスト結果です。</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        <Skeleton className="h-8 w-full" />
                        <Skeleton className="h-8 w-full" />
                        <Skeleton className="h-8 w-full" />
                    </div>
                </CardContent>
                <CardFooter>
                     <Skeleton className="h-10 w-48" />
                </CardFooter>
            </Card>
        </div>
    );
}

export default function HistoryPage() {
    return (
        <main className="flex justify-center items-center min-h-screen bg-background">
            <ClientOnly fallback={<HistoryPageSkeleton />}>
                <HistoryClient />
            </ClientOnly>
        </main>
    );
}
