import type { Metadata } from "next";
import { UserSwitcher } from "./user-switcher";
import "./globals.css";

export const metadata: Metadata = {
  title: "Evening Bags",
  description: "Hearth & Crumb evening bags",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <header className="header">
          <strong>Hearth & Crumb · Evening Bags</strong>
          <UserSwitcher />
        </header>
        <main className="main">{children}</main>
      </body>
    </html>
  );
}
