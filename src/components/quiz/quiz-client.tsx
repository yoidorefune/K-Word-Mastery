"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, CheckCircle, XCircle, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import type { QuizQuestion, KoreanWord } from "@/lib/types";
import { fetchWords, generateQuiz } from "@/lib/quiz-helpers";
import { cn } from "@/lib/utils";

function QuizSkeleton() {
  return (
    <Card className="w-full max-w-2xl mx-auto animate-pulse">
      <CardHeader>
        <div className="flex justify-between items-center">
          <Skeleton className="h-6 w-24" />
          <Skeleton className="h-6 w-32" />
        </div>
        <Skeleton className="h-4 w-full mt-2" />
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-center p-8">
            <Skeleton className="h-10 w-3/5 mx-auto" />
            <Skeleton className="h-6 w-2/5 mx-auto mt-2" />
        </div>
        <div className="grid grid-cols-1 gap-4">
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className="h-16 w-full rounded-lg" />
          ))}
        </div>
      </CardContent>
       <CardFooter>
        <Skeleton className="h-10 w-40" />
      </CardFooter>
    </Card>
  );
}

export function QuizClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const week = searchParams.get("week") || "all";

  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<KoreanWord | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  useEffect(() => {
    async function setupQuiz() {
      try {
        const allWords = await fetchWords();
        const quizQuestions = generateQuiz(allWords, week);
        if (quizQuestions.length === 0) {
            router.push('/?error=no_words');
            return;
        }
        setQuestions(quizQuestions);
      } catch (error) {
        console.error("Failed to load quiz:", error);
        router.push('/?error=loading_failed');
      } finally {
        setLoading(false);
      }
    }
    setupQuiz();
  }, [week, router]);

  const handleNextQuestion = useCallback(() => {
    setShowFeedback(false);
    setSelectedAnswer(null);
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      router.push(`/quiz/result?score=${score}&total=${questions.length}&week=${week}`);
    }
  }, [currentQuestionIndex, questions.length, router, score, week]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (showFeedback) {
      timer = setTimeout(() => {
        handleNextQuestion();
      }, 2500);
    }
    return () => clearTimeout(timer);
  }, [showFeedback, handleNextQuestion]);

  const handleAnswerClick = (answer: KoreanWord) => {
    if (showFeedback) return;

    setSelectedAnswer(answer);
    const currentQuestion = questions[currentQuestionIndex];
    if (answer.number === currentQuestion.correctAnswer.number) {
      setScore((prev) => prev + 1);
    }
    setShowFeedback(true);
  };

  const currentQuestion = useMemo(() => questions[currentQuestionIndex], [questions, currentQuestionIndex]);

  if (loading) {
    return <QuizSkeleton />;
  }
  
  if (!currentQuestion) {
     return <p>問題の読み込みに失敗しました。</p>
  }

  const isCorrect = selectedAnswer?.number === currentQuestion.correctAnswer.number;

  const getButtonClass = (option: KoreanWord) => {
    if (!showFeedback) return "bg-card hover:bg-muted text-card-foreground";

    const isSelected = selectedAnswer?.number === option.number;
    const isTheCorrectAnswer = option.number === currentQuestion.correctAnswer.number;
    
    if (isTheCorrectAnswer) return "border-green-500 bg-green-500/20 text-green-800 dark:text-green-300";
    if (isSelected) return "border-destructive bg-destructive/20 text-destructive";
    
    return "bg-card opacity-50";
  }

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-lg">
      <CardHeader>
        <div className="flex justify-between items-center text-sm text-muted-foreground">
          <Button variant="ghost" size="sm" onClick={() => router.push('/')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            メインメニューに戻る
          </Button>
          <span>{currentQuestionIndex + 1} / {questions.length}</span>
        </div>
        <Progress value={(currentQuestionIndex + 1) / questions.length * 100} className="mt-2" />
      </CardHeader>
      <CardContent className="space-y-6 min-h-[30rem]">
        <div className="text-center p-8 bg-muted rounded-lg">
          {currentQuestion.type === 'korean-to-japanese' ? (
            <>
              <p className="text-4xl font-bold font-headline">{currentQuestion.questionWord.word}</p>
              <p className="text-xl text-muted-foreground">{currentQuestion.questionWord.sound}</p>
            </>
          ) : (
            <p className="text-4xl font-bold font-headline">{currentQuestion.questionWord.meaning}</p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3">
          {currentQuestion.options.map((option) => (
            <Button
              key={option.number}
              onClick={() => handleAnswerClick(option)}
              disabled={showFeedback}
              className={cn("justify-start h-auto py-3 text-lg transition-all duration-300 border-2 border-transparent", getButtonClass(option))}
            >
              {currentQuestion.type === 'korean-to-japanese' ? (
                <span>{option.meaning}</span>
              ) : (
                <div className="flex items-baseline gap-4">
                  <span>{option.word}</span>
                  <span className="text-sm text-muted-foreground">{option.sound}</span>
                </div>
              )}
            </Button>
          ))}
        </div>
      </CardContent>
      <CardFooter className="h-20">
        {showFeedback && (
           <div className="w-full flex flex-col items-center gap-4">
            {isCorrect ? (
              <p className="text-2xl font-bold text-green-600 flex items-center gap-2">
                <CheckCircle /> 正解！
              </p>
            ) : (
              <div className="text-center">
                <p className="text-2xl font-bold text-destructive flex items-center gap-2">
                  <XCircle /> 不正解
                </p>
                <p className="text-muted-foreground mt-1">正解は「{currentQuestion.type === 'korean-to-japanese' ? currentQuestion.correctAnswer.meaning : `${currentQuestion.correctAnswer.word} (${currentQuestion.correctAnswer.sound})`}」です</p>
              </div>
            )}
            <Button onClick={handleNextQuestion} variant="secondary" className="mt-2">
              次へ <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        )}
      </CardFooter>
    </Card>
  );
}
