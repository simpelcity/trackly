'use client'

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from '@/lib/AuthProvider'
import { Sidebar } from '@/components'
import "@/styles/dashboard.scss";

export default function DashboardPage() {
  const router = useRouter();
  const { user, logout, session, loading } = useAuth();

  if (!session) {
    return null;
  }

  const username = (session as any).user?.user_metadata?.username || session.user.email || "User";


  return (
    <>
      <p>Welcome, {username}!</p>
      <Sidebar />
    </>
  )
}
