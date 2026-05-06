import "./globals.css";

export const metadata = {
  title: "Riwi Explorer 3D",
  description: "Demo 3D navegable de Riwi Medellin"
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
