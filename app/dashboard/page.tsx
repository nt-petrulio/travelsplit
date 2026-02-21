'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Wallet, TrendingDown, Users, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const [stats, setStats] = useState({
    totalAssets: 0,
    totalExpenses: 0,
    activeTrips: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // Get total assets
      const { data: assets } = await supabase
        .from('assets')
        .select('balance')
        .eq('user_id', user.id)
        .eq('is_active', true);

      const totalAssets = assets?.reduce((sum, asset) => sum + Number(asset.balance), 0) || 0;

      // Get total expenses (last 30 days)
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

      const { data: expenses } = await supabase
        .from('expenses')
        .select('amount')
        .eq('user_id', user.id)
        .gte('date', thirtyDaysAgo.toISOString());

      const totalExpenses = expenses?.reduce((sum, exp) => sum + Number(exp.amount), 0) || 0;

      // Get active trips count
      const { data: trips } = await supabase
        .from('trip_participants')
        .select('trip_id')
        .eq('user_id', user.id);

      setStats({
        totalAssets,
        totalExpenses,
        activeTrips: trips?.length || 0,
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Overview of your finances</p>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <StatCard
          title="Total Assets"
          value={`${stats.totalAssets.toLocaleString()} UAH`}
          icon={<Wallet className="w-8 h-8 text-teal-600" />}
          link="/dashboard/assets"
          linkText="Manage Assets"
        />
        <StatCard
          title="Expenses (30d)"
          value={`${stats.totalExpenses.toLocaleString()} UAH`}
          icon={<TrendingDown className="w-8 h-8 text-orange-600" />}
          link="/dashboard/expenses"
          linkText="View Expenses"
        />
        <StatCard
          title="Active Trips"
          value={stats.activeTrips.toString()}
          icon={<Users className="w-8 h-8 text-purple-600" />}
          link="/dashboard/trips"
          linkText="Manage Trips"
        />
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <Link
            href="/dashboard/assets"
            className="p-4 border-2 border-gray-200 rounded-lg hover:border-teal-500 hover:bg-teal-50 transition group"
          >
            <Wallet className="w-6 h-6 text-teal-600 mb-2" />
            <div className="font-semibold text-gray-900 group-hover:text-teal-700">
              Add Asset
            </div>
            <div className="text-sm text-gray-600">
              Track a new account
            </div>
          </Link>

          <Link
            href="/dashboard/expenses"
            className="p-4 border-2 border-gray-200 rounded-lg hover:border-orange-500 hover:bg-orange-50 transition group"
          >
            <TrendingDown className="w-6 h-6 text-orange-600 mb-2" />
            <div className="font-semibold text-gray-900 group-hover:text-orange-700">
              Add Expense
            </div>
            <div className="text-sm text-gray-600">
              Record a transaction
            </div>
          </Link>

          <Link
            href="/dashboard/trips"
            className="p-4 border-2 border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition group"
          >
            <Users className="w-6 h-6 text-purple-600 mb-2" />
            <div className="font-semibold text-gray-900 group-hover:text-purple-700">
              Create Trip
            </div>
            <div className="text-sm text-gray-600">
              Start a shared budget
            </div>
          </Link>
        </div>
      </div>

      {/* Getting Started */}
      {stats.totalAssets === 0 && (
        <div className="mt-6 bg-teal-50 border border-teal-200 rounded-xl p-6">
          <h3 className="text-lg font-bold text-teal-900 mb-2">
            👋 Welcome to TravelSplit!
          </h3>
          <p className="text-teal-700 mb-4">
            Get started by adding your first asset (bank account, crypto wallet, etc.)
          </p>
          <Link
            href="/dashboard/assets"
            className="inline-flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg font-semibold hover:bg-teal-700 transition"
          >
            Add Your First Asset
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </div>
  );
}

function StatCard({
  title,
  value,
  icon,
  link,
  linkText,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
  link: string;
  linkText: string;
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm text-gray-600 mb-1">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
        <div>{icon}</div>
      </div>
      <Link
        href={link}
        className="text-sm text-teal-600 font-medium hover:text-teal-700 flex items-center gap-1"
      >
        {linkText}
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}
