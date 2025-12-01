'use client';

import { useState } from 'react';
import { generateSkillsChart } from '@/ai/flows/generate-skills-chart';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from './ui/card';
import { Wand2 } from 'lucide-react';
import { Skeleton } from './ui/skeleton';

type Skill = {
  skill: string;
  proficiency: number;
};

const initialChartData: Skill[] = [
  { skill: 'JavaScript', proficiency: 9 },
  { skill: 'React', proficiency: 9 },
  { skill: 'Next.js', proficiency: 8 },
  { skill: 'TypeScript', proficiency: 8 },
  { skill: 'Node.js', proficiency: 7 },
  { skill: 'CSS/HTML', proficiency: 10 },
];

export function SkillsChart() {
  const { toast } = useToast();
  const [skillsDescription, setSkillsDescription] = useState(
    'Expert in JavaScript, React, and Next.js. Proficient with TypeScript and Node.js. Also have strong skills in HTML and CSS.'
  );
  const [chartData, setChartData] = useState<Skill[]>(initialChartData);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setChartData([]); // Clear previous data

    try {
      const result = await generateSkillsChart({ skillsDescription });
      if (result.chartData) {
        const data = JSON.parse(result.chartData);
        setChartData(data);
      } else {
        throw new Error('Failed to generate chart data.');
      }
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not generate skills chart. Please try again.',
      });
      setChartData(initialChartData); // Restore initial data on error
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <form onSubmit={handleSubmit}>
        <CardHeader>
          <CardTitle className="font-headline">My Skills</CardTitle>
          <CardDescription>
            Enter a description of your skills, and let AI visualize them for
            you.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="e.g., Proficient in React, beginner in Go..."
            value={skillsDescription}
            onChange={(e) => setSkillsDescription(e.target.value)}
            rows={3}
          />
          <div className="h-[250px] w-full">
            {isLoading ? (
               <div className="space-y-4 pt-4">
                <Skeleton className="h-6 w-[80%]" />
                <Skeleton className="h-6 w-[60%]" />
                <Skeleton className="h-6 w-[90%]" />
                <Skeleton className="h-6 w-[70%]" />
                <Skeleton className="h-6 w-[50%]" />
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={chartData}
                  layout="vertical"
                  margin={{ left: 10, right: 10 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="hsl(var(--muted-foreground) / 0.2)"
                  />
                  <XAxis type="number" domain={[0, 10]} hide />
                  <YAxis
                    dataKey="skill"
                    type="category"
                    width={80}
                    tickLine={false}
                    axisLine={false}
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                  />
                  <Tooltip
                    cursor={{ fill: 'hsl(var(--accent) / 0.1)' }}
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="rounded-lg border bg-background p-2 shadow-sm">
                            <p className="font-medium">{`${payload[0].value}/10`}</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar
                    dataKey="proficiency"
                    fill="hsl(var(--primary))"
                    radius={[0, 4, 4, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit" disabled={isLoading} className="w-full">
            <Wand2 className="mr-2 h-4 w-4" />
            {isLoading ? 'Generating...' : 'Generate with AI'}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
