import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const now = new Date();
    const yearStart = new Date(now.getFullYear(), 0, 1);
    const nextYear = new Date(now.getFullYear() + 1, 0, 1);

    const [customers, revenue, transactions, yearlyTransactions] =
      await Promise.all([
        prisma.customer.findMany({
          where: { userId: user.id },
          select: { status: true },
        }),

        prisma.transaction.aggregate({
          where: {
            status: "Completed",
            customer: { userId: user.id },
          },
          _sum: { amount: true },
        }),

        prisma.transaction.findMany({
          where: {
            customer: { userId: user.id },
          },
          include: {
            customer: { select: { name: true } },
          },
          orderBy: { date: "desc" },
          take: 5,
        }),

        prisma.transaction.findMany({
          where: {
            status: "Completed",
            date: {
              gte: yearStart,
              lt: nextYear,
            },
            customer: { userId: user.id },
          },
          select: {
            date: true,
            amount: true,
          },
        }),
      ]);

    const totalRevenue = revenue._sum.amount?.toNumber() ?? 0;

    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    const monthlyRevenue = months.map((month, index) => ({
      month,
      amount: yearlyTransactions
        .filter((transaction) => transaction.date.getMonth() === index)
        .reduce(
          (total, transaction) => total + transaction.amount.toNumber(),
          0,
        ),
    }));

    return NextResponse.json({
      totalRevenue,
      totalExpenses: 0,
      netProfit: totalRevenue,
      activeCustomers: customers.filter(
        (customer) => customer.status === "Active",
      ).length,
      monthlyRevenue,
      recentTransactions: transactions.map((transaction) => ({
        id: transaction.reference,
        customer: transaction.customer.name,
        date: transaction.date.toISOString().split("T")[0],
        amount: transaction.amount.toNumber(),
        status: transaction.status,
      })),
    });
  } catch (error) {
    console.error("Dashboard API error:", error);

    return NextResponse.json(
      { error: "Failed to load dashboard." },
      { status: 500 },
    );
  }
}
