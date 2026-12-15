
"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./footer";

export default function LayoutShell({ children }) {
  const pathname = usePathname();
  const isSecondExpression = pathname.startsWith("/second-expression");
  const isAdmin = pathname === "/admin" || pathname.startsWith("/admin/");
  const isReceipt = pathname === "/receipt" || pathname.startsWith("/receipt/");
  const showSiteChrome = !isSecondExpression && !isAdmin && !isReceipt;

  return (
    <>
      {showSiteChrome && <Navbar />}
      {children}
      {showSiteChrome && <Footer />}
    </>
  );
}
