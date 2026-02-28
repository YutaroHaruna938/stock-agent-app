import "./globals.css";

export const metadata = {
  title: "Stock Agent App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}


