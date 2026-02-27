'use client'

import { Spinner } from 'react-bootstrap'
import { useAuth } from '@/lib/AuthProvider'
import { useRouter } from 'next/navigation'
import { BSButton } from '@/components'

export default function Sidebar() {
  const { logout, loading } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    if (!logout) return;
    await logout();
    router.replace("/");
  };

  if (loading) {
    return <Spinner animation="border" />;
  }

  return (
    <>
      <BSButton onClick={handleLogout}>Logout</BSButton>
    </>
  )
}
