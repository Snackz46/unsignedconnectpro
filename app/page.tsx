
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import MarketingPage from "./(marketing)/page";
import { headers } from "next/headers";

export default async function HomePage() {
  const session = await getSession();

  // This is a workaround to make getSession work in static pages
  headers();

  if (session) {
    redirect('/dashboard');
  }

  return <MarketingPage />;
}
