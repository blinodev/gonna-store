import "./globals.css";
import Navbar from "./components/Navbar";
import Hydrate from "./components/Hydrate";

export const metadata = {
  title: "Loja Gonna",
  description: "Loja Gonna E-Commerce utilizando a versão 13",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="bg-slate-700">
        <Hydrate>
          <Navbar />
          <main className="min-h-screen pt-16 px-6 bg-white text-black">
            {children}
          </main>
        </Hydrate>
      </body>
    </html>
  );
}