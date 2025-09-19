'use client';

import { Bar, BarChart, CartesianGrid, Pie, PieChart, ResponsiveContainer, XAxis, YAxis } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import {
  analyticsChartData,
  analyticsChartConfig,
  engagementChartData,
} from '@/lib/placeholder-data';
import { BarChartBig, PieChart as PieChartIcon } from 'lucide-react';

export function AnalyticsDashboard() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChartBig className="h-5 w-5 text-muted-foreground" />
            Trips by Type
          </CardTitle>
          <CardDescription>
            Your travel breakdown for the last 6 months.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={analyticsChartConfig} className="h-64 w-full">
            <BarChart accessibilityLayer data={analyticsChartData}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
              />
              <YAxis />
              <ChartTooltip
                content={<ChartTooltipContent indicator="dot" />}
              />
              <ChartLegend content={<ChartLegendContent />} />
              <Bar dataKey="business" stackId="a" fill="var(--color-business)" radius={[0, 0, 4, 4]} />
              <Bar dataKey="personal" stackId="a" fill="var(--color-personal)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="other" stackId="a" fill="var(--color-other)" />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
             <PieChartIcon className="h-5 w-5 text-muted-foreground" />
            Feature Engagement
          </CardTitle>
          <CardDescription>
            Your interaction with different app features.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center">
          <ChartContainer config={{}} className="h-64 w-full max-w-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel />}
                />
                <Pie data={engagementChartData} dataKey="value" nameKey="name" innerRadius={60} />
                <ChartLegend content={<ChartLegendContent nameKey="name" />} />
              </PieChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
