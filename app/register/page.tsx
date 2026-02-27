import { redirect } from "next/navigation";

import { RegisterForm } from "@/components";
import { createClient } from "@/lib/supabase/server";

export default async function RegisterPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/");
  }

  return (
    <main className="d-flex justify-content-center p-4">
      <RegisterForm />
    </main>
  );
}