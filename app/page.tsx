'use client';

import { Card, CardContent } from "@/components/ui/card";
import { useCountdown } from "@/hooks/useCountdown";
import { ExamGroup, useExamStore } from "./store/exam-store";
import { Button } from "@/components/ui/button";

const groupLabels: Record<ExamGroup, string> = {
  science: 'Science',
  arts: 'Arts',
  commerce: 'Commerce'
}

const groupDates: Record<ExamGroup, string> = {
  science: '10th April, 2026',
  arts: '3rd April, 2026',
  commerce: '27th March, 2026'
}

export default function Page() {
  // get current selected group, exam dates from store
  const selectedGroup = useExamStore((state) => state.selectedGroup);
  const examDates = useExamStore((state) => state.examDates);
  const setSelectedGroup = useExamStore((state) => state.setSelectedGroup);

  // get the exam date for selected group
  const examDateString = examDates[selectedGroup];
  const examDate = new Date(examDateString);

  // get remaining time
  const timer = useCountdown(examDate);


  return (
    <div className="h-auto w-full py-12 lg:py-10 flex justify-center items-center">
      <div className="container flex flex-col justify-center items-center">
        <div className="text-center">
          <h2 className="text-sm font-medium text-muted-foreground">
            GST Admission Exam Counter
          </h2>
        </div>

        {/* Exam Date Display */}
        <div className="mt-6 space-x-2 text-center">
          <h2 className="text-3xl font-semibold inline-block
            bg-gradient-to-b from-green-500 to-green-600
            text-transparent bg-clip-text whitespace-pre-wrap"
          >
            {groupDates[selectedGroup]}
          </h2>
          <h2 className="text-sm font-semibold inline-block
            bg-gradient-to-b from-black to-gray-500
            dark:from-white dark:to-gray-500 bg-clip-text
            leading-none whitespace-pre-wrap text-transparent"
          >
            {`(${selectedGroup})`}
          </h2>
        </div>

        {/* Group Toggle Buttons */}
        <div className="w-full mt-18 flex justify-start items-center gap-3">
          {(['science', 'arts', 'commerce'] as ExamGroup[]).map((group) => (
            <Button
              key={group}
              variant={selectedGroup === group ? 'default' : 'outline'}
              size='sm'
              onClick={() => setSelectedGroup(group)}
              className={
                selectedGroup === group
                  ? 'bg-gradient-to-r from-green-500 to-green-600'
                  : ''
              }
            >
              {groupLabels[group]}
            </Button>
          ))}
        </div>

        {/* timer cards */}
        <div className="w-full py-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent>
              <div className="space-y-4 text-center">
                <h2 className="text-5xl font-semibold
                  bg-gradient-to-b from-black to-gray-500
                  dark:from-white dark:to-gray-500
                  bg-clip-text leading-none whitespace-pre-wrap text-transparent"
                >
                  {timer?.days}
                </h2>
                <h2 className="text-xl font-semibold
                  bg-gradient-to-b from-black to-gray-500
                  dark:from-white dark:to-gray-500
                  bg-clip-text leading-none whitespace-pre-wrap text-transparent"
                >
                  Days
                </h2>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              <div className="space-y-4 text-center">
                <h2 className="text-5xl font-semibold
                  bg-gradient-to-b from-black to-gray-500
                  dark:from-white dark:to-gray-500
                  bg-clip-text leading-none whitespace-pre-wrap text-transparent"
                >
                  {timer?.hours}
                </h2>
                <h2 className="text-xl font-semibold
                  bg-gradient-to-b from-black to-gray-500
                  dark:from-white dark:to-gray-500
                  bg-clip-text leading-none whitespace-pre-wrap text-transparent"
                >
                  Hours
                </h2>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              <div className="space-y-4 text-center">
                <h2 className="text-5xl font-semibold
                  bg-gradient-to-b from-black to-gray-500
                  dark:from-white dark:to-gray-500
                  bg-clip-text leading-none whitespace-pre-wrap text-transparent"
                >
                  {timer?.minutes}
                </h2>
                <h2 className="text-xl font-semibold
                  bg-gradient-to-b from-black to-gray-500
                  dark:from-white dark:to-gray-500
                  bg-clip-text leading-none whitespace-pre-wrap text-transparent"
                >
                  Minutes
                </h2>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              <div className="space-y-4 text-center">
                <h2 className="text-5xl font-semibold
                  bg-gradient-to-b from-black to-gray-500
                  dark:from-white dark:to-gray-500
                  bg-clip-text leading-none whitespace-pre-wrap text-transparent"
                >
                  {timer.seconds}
                </h2>
                <h2 className="text-xl font-semibold
                  bg-gradient-to-b from-black to-gray-500
                  dark:from-white dark:to-gray-500
                  bg-clip-text leading-none whitespace-pre-wrap text-transparent"
                >
                  Seconds
                </h2>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
