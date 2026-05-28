import "./globals.css";
import Sidebar from "@/components/Sidebar";

export const metadata = {
  title: "MedDecide CDSS | Clinical Decision Support System",
  description: "A serverless medical decision support dashboard for triage, differential diagnosis, and drug interaction safety check.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        {/* We can load additional google fonts or CSS here if needed */}
      </head>
      <body>
        <div className="app-container">
          <Sidebar />
          <main className="main-content">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
