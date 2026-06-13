import type { Metadata } from "next";
import "./globals.css";
import { ToastProvider } from "@/components/ui/Toast";
export const metadata: Metadata = {
  title: "Diamond Residence — Experience Quiet Luxury",
  description: "Premium hotel accommodation in Benin City, Nigeria. Rooms from ₦25,000 per night.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><ToastProvider>{children}</ToastProvider></body></html>;
}
