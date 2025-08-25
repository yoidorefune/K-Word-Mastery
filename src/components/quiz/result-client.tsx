"use client";

import { useEffect, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Award, Frown, ChevronsRight, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useLocalStorage } from '@/hooks/use-local-storage';
import type { ScoreRecord } from '@/lib/types';
import { format } from 'date-fns';
import Link from 'next/link';

export function ResultClient() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const score = parseInt(searchParams.get('score') || '0', 10);
  const total = parseInt(searchParams.get('total') || '40', 10);
  const week = searchParams.get('week') || 'unknown';

  const [results, setResults] = useLocalStorage<ScoreRecord[]>('k-word-mastery-results', []);
  
  const passed = useMemo(() => score >= 32, [score]);
  const percentage = useMemo(() => (total > 0 ? (score / total) * 100 : 0), [score, total]);

  useEffect(() => {
    // Only run when all the necessary data is available.
    if (score === undefined || total === undefined || !week || passed === undefined) {
      return;
    }
    const newResult: ScoreRecord = {
      id: new Date().toISOString() + Math.random(),
      date: format(new Date(), "yyyy/MM/dd HH:mm"),
      week: week,
      score: score,
      total: total,
      passed: passed,
    };
    
    // Check if a result with the same random part of ID already exists to prevent duplicates on re-render.
    // This is not foolproof but helps in many cases. A better approach would be a truly unique quiz session ID.
    if (!results.some(r => r.id.endsWith(newResult.id.split('T')[1]))) {
        setResults(prevResults => [newResult, ...prevResults]);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [score, total, week, passed, setResults]);

  const handleRetry = () => {
    router.push(`/quiz?week=${week}`);
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <Card className="w-full max-w-md text-center shadow-2xl">
        <CardHeader>
          <div className={`mx-auto h-20 w-20 rounded-full flex items-center justify-center ${passed ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
            {passed ? <Award className="h-12 w-12" /> : <Frown className="h-12 w-12" />}
          </div>
          <CardTitle className="text-3xl font-headline mt-4">テスト結果</CardTitle>
          <CardDescription className="text-lg">
            {passed ? '合格です！' : '不合格です'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-5xl font-bold">{score} <span className="text-2xl text-muted-foreground">/ {total}</span></p>
          <div className="w-full bg-muted rounded-full h-4">
            <div 
              className={`h-4 rounded-full ${passed ? 'bg-green-500' : 'bg-red-500'}`}
              style={{ width: `${percentage}%` }}
            ></div>
          </div>
          <p className="text-muted-foreground">正解率: {percentage.toFixed(1)}%</p>
        </CardContent>
        <CardFooter className="flex-col gap-3">
          <Button size="lg" className="w-full" onClick={handleRetry}>
            もう一度挑戦する <ChevronsRight className="ml-2 h-5 w-5" />
          </Button>
          <Button asChild variant="outline" className="w-full">
            <Link href="/">
              <Home className="mr-2 h-5 w-5" />
              メインメニューに戻る
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
