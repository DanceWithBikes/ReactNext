import ClientThemeProvider from "./_styles/ClientThemeProvider";

export const metadata = { title: "ReactEffector on Next" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
    <body>
      <ClientThemeProvider>
        {children}
      </ClientThemeProvider>
    </body>
    </html>
  );
}