// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";

// import { useAuth } from '@/lib/'
// import BSButton from "../ui/Button";

// export default function LogoutButton() {
//   const { user, logout, session, loading } = useAuth();
//   const router = useRouter();

//   async function handleLogout() {


//     router.push("/login");
//     router.refresh();
//   }

//   return (
//     <BSButton variant="outline" text="light" size="sm" onClick={handleLogout} disabled={loading}>
//       {loading ? "Logging out..." : "Logout"}
//     </BSButton>
//   );
// }