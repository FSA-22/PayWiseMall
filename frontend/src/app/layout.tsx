import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import { siteUrl } from '@/lib/site';
import { Toaster } from 'sonner';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: 'PayWise Mall',
    template: '%s | PayWise Mall',
  },
  description:
    'PayWise Mall is an online marketplace connecting customers with participating vendors and supporting savings towards selected products.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={cn(
        'h-full',
        'antialiased',
        jetbrainsMono.variable,
        'font-sans',
        inter.variable,
      )}
    >
      <body className="min-h-full flex flex-col font-sans">
        {children}

        <Toaster
          position="top-right"
          richColors
          expand
          visibleToasts={3}
          toastOptions={{
            className: 'toast animate-in fade-in slide-in-from-top-2',
          }}
        />
      </body>
    </html>
  );
}
