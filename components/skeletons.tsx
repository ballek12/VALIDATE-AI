"use client"

import { Skeleton } from "@/components/ui/skeleton"

export function DashboardSkeleton() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-2">
          <Skeleton className="h-8 w-[200px] bg-zinc-800" />
          <Skeleton className="h-4 w-[300px] bg-zinc-800" />
        </div>
        <Skeleton className="h-10 w-[140px] bg-zinc-800 rounded-lg" />
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-zinc-950 border border-zinc-800 rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <Skeleton className="h-9 w-9 rounded-lg bg-zinc-800" />
              <Skeleton className="h-4 w-12 bg-zinc-800" />
            </div>
            <Skeleton className="h-8 w-16 bg-zinc-800 mb-2" />
            <Skeleton className="h-4 w-24 bg-zinc-800" />
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <Skeleton className="h-6 w-32 bg-zinc-800 mb-4" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-zinc-950 border border-zinc-800 rounded-xl p-5">
              <Skeleton className="h-10 w-10 rounded-lg bg-zinc-800 mb-4" />
              <Skeleton className="h-5 w-28 bg-zinc-800 mb-2" />
              <Skeleton className="h-4 w-36 bg-zinc-800" />
            </div>
          ))}
        </div>
      </div>

      {/* Table */}
      <div>
        <Skeleton className="h-6 w-32 bg-zinc-800 mb-4" />
        <div className="bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden">
          <div className="p-4 border-b border-zinc-800">
            <div className="flex gap-8">
              {[...Array(4)].map((_, i) => (
                <Skeleton key={i} className="h-4 w-20 bg-zinc-800" />
              ))}
            </div>
          </div>
          {[...Array(4)].map((_, i) => (
            <div key={i} className="p-4 border-b border-zinc-800/50 last:border-0">
              <div className="flex items-center gap-8">
                <Skeleton className="h-4 w-48 bg-zinc-800" />
                <Skeleton className="h-4 w-16 bg-zinc-800" />
                <Skeleton className="h-6 w-20 rounded-full bg-zinc-800" />
                <Skeleton className="h-4 w-24 bg-zinc-800" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function AnalysesSkeleton() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <Skeleton className="h-8 w-[250px] bg-zinc-800" />
        <Skeleton className="h-4 w-[350px] bg-zinc-800" />
      </div>

      {/* Search */}
      <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Skeleton className="h-10 w-10 rounded-lg bg-zinc-800" />
          <div className="space-y-2">
            <Skeleton className="h-5 w-32 bg-zinc-800" />
            <Skeleton className="h-4 w-64 bg-zinc-800" />
          </div>
        </div>
        <div className="flex gap-3">
          <Skeleton className="h-10 flex-1 bg-zinc-800 rounded-md" />
          <Skeleton className="h-10 w-28 bg-zinc-800 rounded-md" />
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-zinc-950 border border-zinc-800 rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <Skeleton className="h-9 w-9 rounded-lg bg-zinc-800" />
              <Skeleton className="h-4 w-12 bg-zinc-800" />
            </div>
            <Skeleton className="h-8 w-20 bg-zinc-800 mb-2" />
            <Skeleton className="h-4 w-28 bg-zinc-800 mb-2" />
            <Skeleton className="h-3 w-36 bg-zinc-800" />
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-6">
        <div className="flex justify-between items-center mb-6">
          <div className="space-y-2">
            <Skeleton className="h-6 w-48 bg-zinc-800" />
            <Skeleton className="h-4 w-64 bg-zinc-800" />
          </div>
          <div className="flex gap-4">
            <Skeleton className="h-16 w-28 bg-zinc-800 rounded-lg" />
            <Skeleton className="h-16 w-28 bg-zinc-800 rounded-lg" />
          </div>
        </div>
        <Skeleton className="h-[250px] w-full bg-zinc-800 rounded-lg" />
      </div>
    </div>
  )
}

export function BillingSkeleton() {
  return (
    <div className="max-w-6xl mx-auto space-y-10">
      {/* Header */}
      <div className="space-y-2">
        <Skeleton className="h-9 w-[180px] bg-zinc-800" />
        <Skeleton className="h-4 w-[350px] bg-zinc-800" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Plan Card */}
        <div className="lg:col-span-2 bg-zinc-950 border border-zinc-800 rounded-[2.5rem] p-8">
          <div className="flex flex-col md:flex-row gap-8 justify-between">
            <div className="space-y-6 flex-1">
              <div className="flex items-center gap-3">
                <Skeleton className="h-12 w-12 rounded-2xl bg-zinc-800" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-20 bg-zinc-800" />
                  <Skeleton className="h-8 w-40 bg-zinc-800" />
                </div>
              </div>
              <Skeleton className="h-16 w-full bg-zinc-800 rounded-lg" />
              <div className="flex gap-4">
                {[...Array(3)].map((_, i) => (
                  <Skeleton key={i} className="h-10 w-36 bg-zinc-800 rounded-xl" />
                ))}
              </div>
            </div>
            <div className="space-y-4 min-w-[200px]">
              <Skeleton className="h-12 w-24 bg-zinc-800 ml-auto" />
              <Skeleton className="h-12 w-full bg-zinc-800 rounded-2xl" />
              <Skeleton className="h-12 w-full bg-zinc-800 rounded-2xl" />
            </div>
          </div>
        </div>

        {/* Usage Card */}
        <div className="bg-zinc-950 border border-zinc-800 rounded-[2.5rem] p-8">
          <Skeleton className="h-6 w-32 bg-zinc-800 mb-8" />
          <div className="space-y-8">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="space-y-4">
                <div className="flex justify-between">
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-28 bg-zinc-800" />
                    <Skeleton className="h-8 w-16 bg-zinc-800" />
                  </div>
                  <Skeleton className="h-6 w-20 bg-zinc-800 rounded-md" />
                </div>
                <Skeleton className="h-2 w-full bg-zinc-800 rounded-full" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Invoices */}
      <div className="bg-zinc-950 border border-zinc-800 rounded-[2.5rem] overflow-hidden">
        <div className="p-8 border-b border-zinc-900 flex justify-between">
          <Skeleton className="h-6 w-48 bg-zinc-800" />
          <Skeleton className="h-10 w-44 bg-zinc-800 rounded-xl" />
        </div>
        <div className="p-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex items-center justify-between py-4 border-b border-zinc-800/50 last:border-0">
              <div className="flex gap-12">
                <Skeleton className="h-4 w-20 bg-zinc-800" />
                <Skeleton className="h-4 w-24 bg-zinc-800" />
                <Skeleton className="h-4 w-16 bg-zinc-800" />
                <Skeleton className="h-6 w-16 bg-zinc-800 rounded-full" />
              </div>
              <Skeleton className="h-8 w-8 bg-zinc-800 rounded-lg" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function ProfileSkeleton() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <Skeleton className="h-8 w-[180px] bg-zinc-800" />
        <Skeleton className="h-4 w-[400px] bg-zinc-800" />
      </div>

      {/* Profile Section */}
      <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-8">
          <Skeleton className="h-9 w-9 rounded-lg bg-zinc-800" />
          <div className="space-y-2">
            <Skeleton className="h-5 w-48 bg-zinc-800" />
            <Skeleton className="h-4 w-36 bg-zinc-800" />
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8 items-start">
          <Skeleton className="h-32 w-32 rounded-full bg-zinc-800 mx-auto md:mx-0" />
          <div className="flex-1 w-full space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[...Array(2)].map((_, i) => (
                <div key={i} className="space-y-2">
                  <Skeleton className="h-4 w-16 bg-zinc-800" />
                  <Skeleton className="h-11 w-full bg-zinc-800 rounded-md" />
                </div>
              ))}
            </div>
            {[...Array(2)].map((_, i) => (
              <div key={i} className="space-y-2">
                <Skeleton className="h-4 w-28 bg-zinc-800" />
                <Skeleton className="h-11 w-full bg-zinc-800 rounded-md" />
              </div>
            ))}
            <div className="flex justify-end pt-4">
              <Skeleton className="h-11 w-56 bg-zinc-800 rounded-lg" />
            </div>
          </div>
        </div>
      </div>

      {/* Security Section */}
      <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <Skeleton className="h-9 w-9 rounded-lg bg-zinc-800" />
          <div className="space-y-2">
            <Skeleton className="h-5 w-40 bg-zinc-800" />
            <Skeleton className="h-4 w-48 bg-zinc-800" />
          </div>
        </div>
        <div className="space-y-4">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center justify-between p-4 bg-zinc-900/50 border border-zinc-800 rounded-lg">
              <div className="space-y-2">
                <Skeleton className="h-5 w-32 bg-zinc-800" />
                <Skeleton className="h-4 w-48 bg-zinc-800" />
              </div>
              <Skeleton className="h-9 w-24 bg-zinc-800 rounded-md" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function UserMenuSkeleton() {
  return (
    <div className="flex items-center gap-3 px-2 py-1.5">
      <Skeleton className="h-8 w-8 rounded-full bg-zinc-800" />
      <div className="hidden md:block space-y-1.5">
        <Skeleton className="h-4 w-24 bg-zinc-800" />
        <Skeleton className="h-3 w-16 bg-zinc-800" />
      </div>
    </div>
  )
}
