import { Suspense } from 'react';
import { QuizClient } from '@/components/quiz/quiz-client';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

function QuizPageSkeleton() {
  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex justify-between items-center">
          <Skeleton className="h-8 w-32" />
          <Skeleton className="h-8 w-24" />
        </div>
        <Skeleton className="h-4 w-full mt-2" />
      </CardHeader>
      <CardContent className="space-y-6 pt-6">
        <div className="text-center p-8 bg-muted rounded-lg">
          <Skeleton className="h-12 w-3/5 mx-auto" />
          <Skeleton className="h-8 w-2/5 mx-auto mt-4" />
        </div>
        <div className="grid grid-cols-1 gap-4">
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className="h-16 w-full rounded-lg" />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default function QuizPage() {
  return (
    <main className="container mx-auto py-8">
      <Suspense fallback={<QuizPageSkeleton />}>
        <QuizClient />
      </Suspense>
    </main>
  );
}
