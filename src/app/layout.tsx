import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import { ThemeProvider } from '@/components/theme/ThemeProvider';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
	variable: '--font-inter',
	subsets: ['latin'],
	display: 'swap',
});

const siteUrl = (
	process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
	'https://mrfixit.mrfixitsolutions.workers.dev'
).replace(/\/+$/, '');

export const metadata: Metadata = {
	metadataBase: new URL(siteUrl),
	title: {
		default: 'MrFixIt IT Solutions | Practical Technology Solutions',
		template: '%s | MrFixIt IT Solutions',
	},
	description:
		'Practical technology solutions for Kenyan businesses, individuals, households and educational institutions. IT support, cybersecurity consulting, website development and network troubleshooting.',
	applicationName: 'MrFixIt IT Solutions',
	category: 'technology',
	openGraph: {
		type: 'website',
		siteName: 'MrFixIt IT Solutions',
		locale: 'en_KE',
		title: 'MrFixIt IT Solutions | Practical Technology Solutions',
		description:
			'Practical technology solutions for Kenyan businesses, individuals, households and educational institutions. IT support, cybersecurity consulting, website development and network troubleshooting.',
	},
	twitter: {
		card: 'summary',
		title: 'MrFixIt IT Solutions | Practical Technology Solutions',
		description:
			'Practical technology solutions for Kenyan businesses, individuals, households and educational institutions. IT support, cybersecurity consulting, website development and network troubleshooting.',
	},
};

const themeInitScript = `(function(){try{var t=localStorage.getItem('mrfixit-theme');var d=t==='dark'||(t!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);var r=document.documentElement;r.classList.toggle('dark',d);r.style.colorScheme=d?'dark':'light';}catch(e){}})();`;

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang='en'
			suppressHydrationWarning
			className={`${inter.variable} h-full antialiased`}>
			<head>
				<script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
			</head>
			<body className='flex min-h-full flex-col bg-background text-foreground'>
				<ThemeProvider>
					<a
						href='#main-content'
						className='sr-only z-[100] rounded-md bg-surface-primary p-3 text-heading focus:not-sr-only focus:absolute focus:left-4 focus:top-4'>
						Skip to main content
					</a>

					<Header />

					<main id='main-content' className='flex-1'>
						{children}
					</main>

					<Footer />
				</ThemeProvider>
			</body>
		</html>
	);
}
