import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
	variable: '--font-inter',
	subsets: ['latin'],
	display: 'swap',
});

export const metadata: Metadata = {
	title: {
		default: 'MrFixIt IT Solutions | Practical Technology Solutions',
		template: '%s | MrFixIt IT Solutions',
	},
	description:
		'Practical technology solutions for Kenyan businesses, individuals, households and educational institutions. IT support, cybersecurity consulting, website development and network troubleshooting.',
	applicationName: 'MrFixIt IT Solutions',
	category: 'technology',
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang='en' className={`${inter.variable} h-full antialiased`}>
			<body className='flex min-h-full flex-col'>
				<a
					href='#main-content'
					className='sr-only z-[100] rounded-md bg-white p-3 text-navy focus:not-sr-only focus:absolute focus:left-4 focus:top-4'>
					Skip to main content
				</a>

				<Header />

				<main id='main-content' className='flex-1'>
					{children}
				</main>

				<Footer />
			</body>
		</html>
	);
}
