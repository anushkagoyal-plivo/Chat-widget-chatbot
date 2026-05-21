import "./globals.css";
import PlivoChat from "./PlivoChat";

export const metadata = {
  title: "Atelier — Talk to us",
  description: "A simple site with a live chat widget.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <PlivoChat />
      </body>
    </html>
  );
}
