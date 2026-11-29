import Navbar from "@/Components/Navbar";
import "./globals.css";
import { Toaster } from "sonner";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
    >
      <body className="min-h-full flex flex-col">
        <Navbar></Navbar>
        <Toaster position="top-right" />
        <main>
          {children}
        </main>
      </body>
    </html>
  );
}
