"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, BarChart3, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

const weeks = [
  { id: "week1", label: "Week 1" },
  { id: "week2", label: "Week 2" },
  { id: "week3", label: "Week 3" },
  { id: "week4", label: "Week 4" },
  { id: "week5", label: "Week 5" },
  { id: "all", label: "All Weeks" },
];

export function MainMenu() {
  const [selectedWeek, setSelectedWeek] = useState("week1");

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="text-center">
          <div className="mx-auto bg-primary text-primary-foreground rounded-full h-16 w-16 flex items-center justify-center mb-4">
             <BookOpen className="h-8 w-8" />
          </div>
          <CardTitle className="text-3xl font-headline">K-Word Mastery</CardTitle>
          <CardDescription className="text-lg">韓国語単語テスト</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <h3 className="font-semibold text-center">挑戦する週を選択してください</h3>
            <RadioGroup
              value={selectedWeek}
              onValueChange={setSelectedWeek}
              className="grid grid-cols-2 gap-4"
            >
              {weeks.map((week) => (
                <div key={week.id}>
                  <RadioGroupItem
                    value={week.id}
                    id={week.id}
                    className="sr-only"
                  />
                  <Label
                    htmlFor={week.id}
                    className="flex items-center justify-center rounded-md border-2 border-muted bg-popover p-4 font-semibold hover:bg-accent hover:text-accent-foreground cursor-pointer transition-colors [&:has([data-state=checked])]:border-primary [&:has([data-state=checked])]:bg-primary [&:has([data-state=checked])]:text-primary-foreground"
                  >
                    {week.label}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button asChild size="lg" className="w-full">
            <Link href={`/quiz?week=${selectedWeek}`}>
              問題出題
              <ChevronRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button asChild variant="secondary" className="w-full">
            <Link href="/history">
              <BarChart3 className="mr-2 h-5 w-5" />
              成績表示
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
