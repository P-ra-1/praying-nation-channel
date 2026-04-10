"use client";

import { usePathname } from "next/navigation";
import NavigationBar from "@/components/NavigationBar";
import Footer from "@/components/Footer";

export default function SiteLayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // Hide layout for admin pages
  const isAdminPage = pathname.startsWith("/admin");

  // Hide layout for article slug pages only
  const isArticleSlug =
    pathname.startsWith("/articles/") && pathname.split("/").length === 3;

  const hideLayout = isAdminPage || isArticleSlug;

  if (hideLayout) {
    return <>{children}</>;
  }

  return (
    <>
      <NavigationBar />
      {children}
      <Footer />
    </>
  );
}