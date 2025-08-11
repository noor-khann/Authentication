import { Providers } from "./providers";

export const metadata = {
  title: 'NextAuth App',
  description: 'Google login with NextAuth',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
