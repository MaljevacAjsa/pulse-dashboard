"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import StatCard from "@/components/StatCard";
import RevenueChart from "@/components/RevenueChart";
import RecentOrders from "@/components/RecentOrders";

interface DashboardData {
  totalRevenue: number;
  totalExpenses: number;
  netProfit: number;
  activeCustomers: number;
  monthlyRevenue: {
    month: string;
    amount: number;
  }[];
}

export default function Home() {
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDashboard() {
      try {
        const response = await fetch("/api/dashboard");

        if (!response.ok) {
          throw new Error("Could not load dashboard.");
        }

        const data: DashboardData = await response.json();
        setDashboard(data);
      } catch (error) {
        console.error(error);
        setError("Dashboard data could not be loaded.");
      }
    }

    loadDashboard();
  }, []);

  const formatMoney = (amount: number) =>
    `€${amount.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const stats = dashboard
    ? [
        {
          title: "Total Revenue",
          value: formatMoney(dashboard.totalRevenue),
          change: "Completed transactions",
          icon: "💰",
        },
        {
          title: "Total Expenses",
          value: formatMoney(dashboard.totalExpenses),
          change: "Expense tracking not configured",
          icon: "💳",
        },
        {
          title: "Net Profit",
          value: formatMoney(dashboard.netProfit),
          change: "Revenue minus recorded expenses",
          icon: "📈",
        },
        {
          title: "Active Customers",
          value: dashboard.activeCustomers.toLocaleString("en-US"),
          change: "Currently active customers",
          icon: "👥",
        },
      ]
    : [];

  return (
    <div className="flex min-h-screen flex-col bg-[#F8F8FC] md:flex-row">
      <Sidebar />

      <main className="flex-1 p-6 md:p-10">
        <header className="mb-8">
          <p className="text-sm text-gray-500">Welcome back!</p>

          <h1 className="mt-1 text-3xl font-semibold text-[#22232D]">
            Overview
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Here&apos;s what&apos;s happening with your business today.
          </p>
        </header>

        {error ? (
          <p className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
            {error}
          </p>
        ) : !dashboard ? (
          <p className="text-sm text-gray-500">Loading dashboard...</p>
        ) : (
          <>
            <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => (
                <StatCard
                  key={stat.title}
                  title={stat.title}
                  value={stat.value}
                  change={stat.change}
                  icon={stat.icon}
                />
              ))}
            </section>

            <div className="mt-8">
              <RevenueChart data={dashboard.monthlyRevenue} />
            </div>

            <RecentOrders />
          </>
        )}
      </main>
    </div>
  );
}
