"use client";

import Link from 'next/link';
import { Home, Trash2, Trophy, ShieldX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';
import { useLocalStorage } from '@/hooks/use-local-storage';
import type { ScoreRecord } from '@/lib/types';
import { useRouter } from 'next/navigation';

export function HistoryClient() {
  const [results, setResults] = useLocalStorage<ScoreRecord[]>('k-word-mastery-results', []);
  const router = useRouter();

  const handleClearHistory = () => {
    setResults([]);
  };
  
  const weekLabels: {[key: string]: string} = {
    week1: "Week 1",
    week2: "Week 2",
    week3: "Week 3",
    week4: "Week 4",
    week5: "Week 5",
    all: "All Weeks"
  }

  return (
    <div className="container mx-auto py-8">
      <Card className="w-full max-w-4xl mx-auto shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl font-headline">成績一覧</CardTitle>
          <CardDescription>これまでのテスト結果です。</CardDescription>
        </CardHeader>
        <CardContent>
          {results.length > 0 ? (
            <div className="border rounded-md">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>日時</TableHead>
                    <TableHead>Week</TableHead>
                    <TableHead className="text-right">得点</TableHead>
                    <TableHead className="text-center">合否</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {results.map((result) => (
                    <TableRow key={result.id}>
                      <TableCell className="font-medium">{result.date}</TableCell>
                      <TableCell>{weekLabels[result.week] || result.week}</TableCell>
                      <TableCell className="text-right">{result.score} / {result.total}</TableCell>
                      <TableCell className="text-center">
                        {result.passed ? (
                          <Badge variant="default" className="bg-green-500 hover:bg-green-600">
                            <Trophy className="mr-1 h-4 w-4" />
                            合格
                          </Badge>
                        ) : (
                          <Badge variant="destructive">
                            <ShieldX className="mr-1 h-4 w-4" />
                            不合格
                          </Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <p>まだ成績がありません。</p>
              <p>最初のテストに挑戦してみましょう！</p>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex justify-between">
           <Button asChild variant="outline">
             <Link href="/">
                <Home className="mr-2 h-4 w-4" />
                メインメニューに戻る
              </Link>
          </Button>
          {results.length > 0 && (
            <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button variant="destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        成績をすべて消去
                    </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                    <AlertDialogTitle>本当によろしいですか？</AlertDialogTitle>
                    <AlertDialogDescription>
                        この操作は元に戻せません。すべての成績データが完全に削除されます。
                    </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                    <AlertDialogCancel>キャンセル</AlertDialogCancel>
                    <AlertDialogAction onClick={handleClearHistory} className="bg-destructive hover:bg-destructive/90">
                        消去する
                    </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
