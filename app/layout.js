import "./globals.css";

export const metadata = {
  title: "Creator Program | The AI Time Machine",
  description: "Earn Rs 50 per post sharing The AI Time Machine on your Instagram.",
  robots: { index: false },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
