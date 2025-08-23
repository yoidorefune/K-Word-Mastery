import { ResultClient } from '@/components/quiz/result-client';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { ClientOnly } from '@/components/client-only';
import { Suspense } from 'react';


function ResultPageSkeleton() {
  return (
    <div className="flex items-center justify-center min-h-screen p-4 bg-background">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <Skeleton className="mx-auto h-20 w-20 rounded-full" />
          <Skeleton className="h-8 w-32 mx-auto mt-4" />
          <Skeleton className="h-6 w-24 mx-auto mt-2" />
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-12 w-40 mx-auto" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-5 w-32 mx-auto mt-1" />
        </CardContent>
        <CardFooter className="flex-col gap-3">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-10 w-full" />
        </CardFooter>
      </Card>
    </div>
  );
}

export default function ResultPage() {
  return (
    <main>
      <Suspense fallback={<ResultPageSkeleton />}>
        <ClientOnly fallback={<ResultPageSkeleton/>}>
            <ResultClient />
        </ClientOnly>
      </Suspense>
    </main>
  );
}
