import type { Metadata } from "next";

// This layout overrides the parent /admin layout for the login route only,
// removing the admin header (which would show a Logout button when not logged in).
export const metadata: Metadata = {
  title: "Admin Login — KAFA Cafe & Resto",
  robots: { index: false, follow: false },
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
