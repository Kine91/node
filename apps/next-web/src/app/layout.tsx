import './global.css';

export const metadata = {
  title: 'Next.js interview practice',
  description: 'Practice React components, routing, and server rendering.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
