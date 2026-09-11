import AppNav from "@/components/layout/app-nav";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-32 -z-10 flex justify-center"
      >
        <div className="h-96 w-[42rem] rounded-full bg-emerald-100/40 blur-3xl" />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-96 -z-10 h-96 w-96 rounded-full bg-violet-100/30 blur-3xl"
      />
      <AppNav />
      {children}
    </div>
  );
}
