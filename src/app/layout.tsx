import type { Metadata } from "next";
import { UserSwitcher } from "./user-switcher";
import "./globals.css";

export const metadata: Metadata = {
  title: "Evening Bags",
  description: "Hearth & Crumb evening bags",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <header className="flex items-center justify-between border-b px-6 py-4">
          <span className="font-semibold">Hearth & Crumb · Evening Bags</span>
          <UserSwitcher />
        </header>
        <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-8">{children}</main>
      </body>
    </html>
  );
}
