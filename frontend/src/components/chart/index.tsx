"use client";

import { DollarSign } from "lucide-react";
import { Card, CardHeader, CardTitle } from "../ui/card";
import { ChartConfig, ChartContainer } from "../ui/chart";
import { Bar, CartesianGrid, XAxis, BarChart } from "recharts";

interface ChartOverviewProps {
  data: { month: string; vendas: number }[];
}

export default function ChartOverview({ data }: ChartOverviewProps) {
  const chartConfig = {
    vendas: {
      label: "Vendas (AOA)",
      color: "#334160",
    },
  } satisfies ChartConfig;

  return (
    <Card className="w-full bg-app-border border-app-border text-slate-800 md:w-1/2 md:max-w-[600px]">
      <CardHeader>
        <div className="flex items-center justify-center">
          <CardTitle className="text-lg sm:text-xl text-slate-500">
            Overview vendas
          </CardTitle>
          <DollarSign className="ml-auto w-4 h-4" />
        </div>
      </CardHeader>

      <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
        <BarChart data={data}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="month"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
          />
          <Bar dataKey="vendas" fill="var(--color-vendas)" radius={4} />
        </BarChart>
      </ChartContainer>
    </Card>
  );
}
