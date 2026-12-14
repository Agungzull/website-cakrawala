import "./globals.css";

export const metadata = {
  title: "Cakrawala EduCentre",
  description: "Layanan edukasi personal, inovatif, dan terpadu.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}