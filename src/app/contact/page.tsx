import {
	ArrowUpRight,
	CheckCircle2,
	Clock,
	FileCheck2,
	Globe,
	Info,
	Laptop,
	Mail,
	MapPin,
	MessageSquare,
	Network,
	Phone,
	ShieldCheck,
} from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'Contact',
	description:
		'Contact MrFixIt IT Solutions via WhatsApp, email, or telephone. Remote IT support across Kenya where practical and appointment-only on-site visits in Kamakis, Ruiru, and nearby areas.',
	alternates: {
		canonical: '/contact',
	},
};

const WHATSAPP_BASE = 'https://wa.me/254791326693';

function whatsappUrl(message: string) {
	return `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
}

const GENERAL_WHATSAPP_URL = whatsappUrl(
	'Hello MrFixIt IT Solutions, I would like to enquire about your IT services.',
);

const serviceEnquiries = [
	{
		title: 'IT Support, Diagnostics & Computer Maintenance',
		summary:
			'Computer diagnostics and fault isolation, OS and software installation, performance optimisation, malware removal assistance, backup and recovery assistance, printer and peripheral configuration, and computer lab software configuration and routine maintenance.',
		boundary:
			'Diagnostics and software assistance only — no physical hardware repair or component replacement.',
		icon: Laptop,
		ctaLabel: 'Enquire About IT Support',
		whatsappHref: whatsappUrl(
			'Hello MrFixIt IT Solutions, I need assistance with IT support, diagnostics, or computer maintenance.',
		),
	},
	{
		title: 'Cybersecurity & Computer Security Consulting',
		summary:
			'Basic security assessments, website security reviews, vulnerability assessments with written authorisation and an agreed scope, firewall and endpoint configuration, system hardening, backup planning, and cybersecurity awareness.',
		boundary:
			'Security and vulnerability testing requires written authorisation and an agreed scope in advance.',
		icon: ShieldCheck,
		ctaLabel: 'Enquire About Cybersecurity',
		whatsappHref: whatsappUrl(
			'Hello MrFixIt IT Solutions, I would like to enquire about cybersecurity and computer security consulting.',
		),
	},
	{
		title: 'Website Design & Development',
		summary:
			'Small-business websites, company profile websites, school and institutional websites, landing pages, service catalogues, website redesigns, and ongoing website maintenance.',
		boundary:
			'Website design, development, and maintenance scoped and quoted around your requirements.',
		icon: Globe,
		ctaLabel: 'Enquire About Websites',
		whatsappHref: whatsappUrl(
			'Hello MrFixIt IT Solutions, I would like to enquire about website design and development.',
		),
	},
	{
		title: 'Network & IT Infrastructure',
		summary:
			'LAN and Wi-Fi connectivity troubleshooting, router and switch configuration, network fault diagnosis, internet diagnostics, performance assessment, and network security configuration.',
		boundary:
        'Troubleshooting and configuration only — no physical router/switch installations, Wi-Fi/internet installations, structured cabling installation, new LAN deployment, or fibre installation/termination.',
		icon: Network,
		ctaLabel: 'Enquire About Network Support',
		whatsappHref: whatsappUrl(
			'Hello MrFixIt IT Solutions, I need assistance with network troubleshooting or configuration.',
		),
	},
];

const enquiryChecklist = [
	'Whether you are enquiring as an individual or household, small business, school, or organisation.',
	'A brief description of the issue, device or network setup, or website requirement.',
	'Whether you prefer remote support or an appointment-only on-site visit in Kamakis, Ruiru, or nearby areas.',
];

export default function ContactPage() {
	return (
		<>
			{/* 1. Contact Introduction */}
			<section className='border-b border-transparent bg-navy text-white dark:border-border'>
				<div className='mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10'>
					<div className='max-w-3xl'>
						<p className='text-sm font-semibold uppercase tracking-wider text-cyan'>
							Contact Us
						</p>
						<h1 className='mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.15]'>
							Get in touch with MrFixIt IT Solutions
						</h1>
						<p className='mt-5 text-base leading-7 text-slate-200 sm:text-lg sm:leading-8'>
							Whether you are an individual, household, small or
							medium-sized business, school, or organisation
							without dedicated ICT staff, reach out via WhatsApp,
							email, or telephone to discuss your IT requirements
							and request a quotation.
						</p>

						<div className='mt-8 flex flex-col gap-4 sm:flex-row sm:items-center'>
							<a
								href={GENERAL_WHATSAPP_URL}
								target='_blank'
								rel='noopener noreferrer'
								className='inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-cyan px-6 py-3 text-sm font-semibold text-navy transition-colors hover:bg-white'>
								Enquire on WhatsApp
								<ArrowUpRight size={18} aria-hidden='true' />
							</a>

							<a
								href='mailto:main.mrfixit@gmail.com'
								className='inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10'>
								<Mail size={18} aria-hidden='true' />
								Email main.mrfixit@gmail.com
							</a>
						</div>
					</div>
				</div>
			</section>

			{/* 2. Direct Contact Channels */}
			<section className='bg-background py-16 sm:py-20'>
				<div className='mx-auto max-w-7xl px-5 sm:px-8 lg:px-10'>
					<div className='max-w-2xl'>
						<p className='text-sm font-semibold uppercase tracking-wider text-accent'>
							Direct Channels
						</p>
						<h2 className='mt-2 text-2xl font-bold tracking-tight text-heading sm:text-3xl'>
							How to reach us
						</h2>
						<p className='mt-4 text-base leading-7 text-text-secondary'>
							Use WhatsApp as our primary enquiry channel, or
							contact us by email or telephone during operating
							hours.
						</p>
					</div>

					<div className='mt-10 grid gap-6 md:grid-cols-3'>
						{/* WhatsApp */}
						<article className='flex flex-col justify-between rounded-xl border border-border bg-surface-subtle p-6 sm:p-8'>
							<div>
								<div className='flex items-center justify-between gap-3'>
									<div className='inline-flex h-11 w-11 items-center justify-center rounded-lg bg-surface-muted text-heading'>
										<MessageSquare
											size={22}
											aria-hidden='true'
										/>
									</div>
									<span className='rounded-md bg-navy px-2.5 py-1 text-xs font-semibold text-white'>
										Primary enquiry channel
									</span>
								</div>

								<h3 className='mt-5 text-xl font-bold text-heading'>
									WhatsApp
								</h3>
								<p className='mt-2 text-sm font-semibold text-text-primary'>
									+254 791 326 693
								</p>
								<p className='mt-3 text-sm leading-6 text-text-secondary'>
									Our primary enquiry channel for general IT
									questions, troubleshooting requests, and
									quotation enquiries with a pre-filled
									message.
								</p>
							</div>

							<div className='mt-6 border-t border-border pt-5'>
								<a
									href={GENERAL_WHATSAPP_URL}
									target='_blank'
									rel='noopener noreferrer'
									className='inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-btn-primary-bg px-5 py-2.5 text-sm font-semibold text-btn-primary-text transition-colors hover:bg-btn-primary-hover-bg hover:text-btn-primary-hover-text'>
									Start WhatsApp Enquiry
									<ArrowUpRight
										size={18}
										aria-hidden='true'
									/>
								</a>
							</div>
						</article>

						{/* Email */}
						<article className='flex flex-col justify-between rounded-xl border border-border bg-surface-subtle p-6 sm:p-8'>
							<div>
								<div className='inline-flex h-11 w-11 items-center justify-center rounded-lg bg-surface-muted text-heading'>
									<Mail size={22} aria-hidden='true' />
								</div>

								<h3 className='mt-5 text-xl font-bold text-heading'>
									Business Email
								</h3>
								<p className='mt-2 break-all text-sm font-semibold text-text-primary'>
									main.mrfixit@gmail.com
								</p>
								<p className='mt-3 text-sm leading-6 text-text-secondary'>
									Ideal for detailed project briefs, business
									or school support enquiries, and written
									scope discussions.
								</p>
							</div>

							<div className='mt-6 border-t border-border pt-5'>
								<a
									href='mailto:main.mrfixit@gmail.com'
									className='inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-border bg-surface-primary px-5 py-2.5 text-sm font-semibold text-heading transition-colors hover:border-heading'>
									<Mail size={16} aria-hidden='true' />
									Send Email
								</a>
							</div>
						</article>

						{/* Telephone */}
						<article className='flex flex-col justify-between rounded-xl border border-border bg-surface-subtle p-6 sm:p-8'>
							<div>
								<div className='inline-flex h-11 w-11 items-center justify-center rounded-lg bg-surface-muted text-heading'>
									<Phone size={22} aria-hidden='true' />
								</div>

								<h3 className='mt-5 text-xl font-bold text-heading'>
									Business Telephone
								</h3>
								<p className='mt-2 text-sm font-semibold text-text-primary'>
									+254 791 326 693
								</p>
								<p className='mt-3 text-sm leading-6 text-text-secondary'>
									Call directly during normal operating hours
									(Monday–Friday, 7:00 AM–7:00 PM EAT) to
									discuss your requirements.
								</p>
							</div>

							<div className='mt-6 border-t border-border pt-5'>
								<a
									href='tel:+254791326693'
									className='inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-border bg-surface-primary px-5 py-2.5 text-sm font-semibold text-heading transition-colors hover:border-heading'>
									<Phone size={16} aria-hidden='true' />
									Call +254 791 326 693
								</a>
							</div>
						</article>
					</div>
				</div>
			</section>

			{/* 3. Service Area, Operating Hours & No Walk-In Notice */}
			<section className='border-y border-border bg-surface-subtle py-16 sm:py-20'>
				<div className='mx-auto max-w-7xl px-5 sm:px-8 lg:px-10'>
					<div className='max-w-2xl'>
						<p className='text-sm font-semibold uppercase tracking-wider text-accent'>
							Availability &amp; Coverage
						</p>
						<h2 className='mt-2 text-2xl font-bold tracking-tight text-heading sm:text-3xl'>
							Operating hours, service area, and appointment
							policy
						</h2>
					</div>

					<div className='mt-10 grid gap-6 md:grid-cols-3'>
						<article className='rounded-xl border border-border bg-surface-primary p-6 sm:p-8'>
							<div className='flex items-start gap-3'>
								<Clock
									size={20}
									className='mt-1 shrink-0 text-accent'
									aria-hidden='true'
								/>
								<div>
									<h3 className='text-lg font-bold text-heading'>
										Operating Hours
									</h3>
									<p className='mt-2 text-sm font-semibold text-text-primary'>
										Monday–Friday, 7:00 AM–7:00 PM EAT
									</p>
									<p className='mt-2 text-sm leading-6 text-text-secondary'>
										Enquiries and support are handled within
										normal Kenyan business hours (East
										Africa Time).
									</p>
								</div>
							</div>
						</article>

						<article className='rounded-xl border border-border bg-surface-primary p-6 sm:p-8'>
							<div className='flex items-start gap-3'>
								<Globe
									size={20}
									className='mt-1 shrink-0 text-accent'
									aria-hidden='true'
								/>
								<div>
									<h3 className='text-lg font-bold text-heading'>
										Remote Support Across Kenya
									</h3>
									<p className='mt-2 text-sm leading-6 text-text-secondary'>
										Remote support is available throughout
										Kenya where practical. Any remote access
										session requires the customer&apos;s
										explicit permission first.
									</p>
								</div>
							</div>
						</article>

						<article className='rounded-xl border border-border bg-surface-primary p-6 sm:p-8'>
							<div className='flex items-start gap-3'>
								<MapPin
									size={20}
									className='mt-1 shrink-0 text-accent'
									aria-hidden='true'
								/>
								<div>
									<h3 className='text-lg font-bold text-heading'>
										Initial On-Site Coverage
									</h3>
									<p className='mt-2 text-sm font-semibold text-text-primary'>
										Kamakis, Ruiru and nearby areas
									</p>
									<p className='mt-2 text-sm leading-6 text-text-secondary'>
										On-site visits are strictly by
										appointment and must be confirmed in
										advance.
									</p>
								</div>
							</div>
						</article>
					</div>

					<div className='mt-8 rounded-xl border border-border bg-surface-primary p-6 sm:p-8'>
						<div className='flex items-start gap-3'>
							<Info
								size={20}
								className='mt-0.5 shrink-0 text-heading'
								aria-hidden='true'
							/>
							<div className='text-sm leading-6 text-text-secondary'>
								<strong className='font-semibold text-heading'>
									No physical office or walk-in service:
								</strong>{' '}
								MrFixIt IT Solutions has no physical office or
								public walk-in address, and walk-in customers
								are not accepted. All on-site visits are
								strictly by appointment and confirmed in
								advance.
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* 4. Service-Specific WhatsApp Enquiries */}
			<section className='bg-background py-16 sm:py-20'>
				<div className='mx-auto max-w-7xl px-5 sm:px-8 lg:px-10'>
					<div className='max-w-2xl'>
						<p className='text-sm font-semibold uppercase tracking-wider text-accent'>
							Enquire by Service
						</p>
						<h2 className='mt-2 text-2xl font-bold tracking-tight text-heading sm:text-3xl'>
							Pre-filled WhatsApp enquiries by service division
						</h2>
						<p className='mt-4 text-base leading-7 text-text-secondary'>
							Select the service division that matches your needs
							to open WhatsApp with a tailored enquiry message.
						</p>
					</div>

					<div className='mt-10 grid gap-6 md:grid-cols-2'>
						{serviceEnquiries.map((service) => {
							const Icon = service.icon;
							return (
								<article
									key={service.title}
									className='flex flex-col justify-between rounded-xl border border-border bg-surface-subtle p-6 sm:p-8'>
									<div>
										<div className='inline-flex h-11 w-11 items-center justify-center rounded-lg bg-surface-muted text-heading'>
											<Icon
												size={22}
												aria-hidden='true'
											/>
										</div>

										<h3 className='mt-5 text-xl font-bold text-heading'>
											{service.title}
										</h3>

										<p className='mt-3 text-sm leading-6 text-text-secondary'>
											{service.summary}
										</p>

										<p className='mt-3 text-xs font-medium leading-6 text-text-secondary'>
											{service.boundary}
										</p>
									</div>

									<div className='mt-6 border-t border-border pt-5'>
										<a
											href={service.whatsappHref}
											target='_blank'
											rel='noopener noreferrer'
											className='inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-heading'>
											{service.ctaLabel}
											<ArrowUpRight
												size={16}
												aria-hidden='true'
											/>
										</a>
									</div>
								</article>
							);
						})}
					</div>
				</div>
			</section>

			{/* 5. Enquiry Instructions & Quotation Process */}
			<section className='border-t border-transparent bg-navy py-16 text-white sm:py-20 dark:border-border'>
				<div className='mx-auto max-w-7xl px-5 sm:px-8 lg:px-10'>
					<div className='grid gap-8 lg:grid-cols-12 lg:items-start'>
						<div className='lg:col-span-6'>
							<p className='text-sm font-semibold uppercase tracking-wider text-cyan'>
								Enquiry Guide
							</p>
							<h2 className='mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl'>
								What to include in your enquiry
							</h2>
							<p className='mt-4 text-base leading-7 text-slate-200'>
								Sharing a few clear details upfront helps us
								review your request and prepare an accurate
								quotation.
							</p>

							<ul className='mt-6 space-y-3.5 text-sm leading-6 text-slate-200'>
								{enquiryChecklist.map((item) => (
									<li
										key={item}
										className='flex items-start gap-2.5'>
										<CheckCircle2
											size={18}
											className='mt-0.5 shrink-0 text-cyan'
											aria-hidden='true'
										/>
										<span>{item}</span>
									</li>
								))}
							</ul>
						</div>

						<div className='lg:col-span-6'>
							<div className='rounded-xl border border-white/15 bg-white/5 p-6 sm:p-8'>
								<div className='flex items-center gap-2.5 text-base font-bold text-white'>
									<FileCheck2
										size={20}
										className='shrink-0 text-cyan'
										aria-hidden='true'
									/>
									<h3>
										Quotation-based pricing and approval
									</h3>
								</div>

								<p className='mt-4 text-sm leading-7 text-slate-200'>
									All services are quotation-based. After
									reviewing your enquiry, we provide a clear
									quotation outlining the proposed scope and
									cost. Customers must approve a quotation
									before any chargeable work begins.
								</p>

								<p className='mt-4 text-sm leading-7 text-slate-200'>
									Sending an enquiry via WhatsApp, email, or
									telephone does not automatically confirm an
									appointment or guarantee service
									availability. Any on-site visit is scheduled
									and confirmed in advance.
								</p>

								<div className='mt-6 flex flex-col gap-3 sm:flex-row'>
									<a
										href={GENERAL_WHATSAPP_URL}
										target='_blank'
										rel='noopener noreferrer'
										className='inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-cyan px-6 py-3 text-sm font-semibold text-navy transition-colors hover:bg-white'>
										Request a Quotation
										<ArrowUpRight
											size={18}
											aria-hidden='true'
										/>
									</a>

									<a
										href='tel:+254791326693'
										className='inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10'>
										<Phone size={16} aria-hidden='true' />
										Call +254 791 326 693
									</a>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
		</>
	);
}
