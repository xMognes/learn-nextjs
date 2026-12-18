import React from "react";
import Sidebar from "@/components/dashboard/sidebar";
import "./dashboard.css";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex">
        <div className="flex min-h-svh">
          <Sidebar />
          <div className="p-10">{children}</div>
        </div>
      </body>
    </html>
  );
}
