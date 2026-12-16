import "./globals.css";

export const metadata = {
  title: "Social Network",
  description: "Connect with friends, share posts and join groups.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-secondary text-txtColor">{children}</body>
    </html>
  );
}
