import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Wrench, Monitor, HardDrive, Cpu, LucideIcon, ArrowRight, Check } from "lucide-react";

const services = [
	{
		id: "laptop-repair",
		icon: Wrench,
		title: "Laptop Repair",
		description:
			"Comprehensive diagnostics and repair for all major brands. We fix what others can't.",
		details: [
			"Screen & Keyboard Replacement",
			"Battery & Charging Port Fixes",
			"Motherboard-Level Repair",
			"Liquid Damage Recovery",
		],
		pricing: "From $49",
	},
	{
		id: "screen-replacement",
		icon: Monitor,
		title: "Screen Replacement",
		description:
			"High-quality OEM and aftermarket screens. Crystal clear, fast turnaround.",
		details: [
			"Cracked LCD/LED Repair",
			"Touchscreen Calibration",
			"Dead Pixel & Line Fixes",
			"90-Day Warranty on all screens",
		],
		pricing: "From $99",
	},
	{
		id: "data-recovery",
		icon: HardDrive,
		title: "Data Recovery",
		description:
			"Retrieving your digital life from the brink. If it's not gone, we'll get it back.",
		details: [
			"Failed Hard Drive/SSD Recovery",
			"Deleted File Retrieval",
			"Corrupted Storage Repair",
			"Free Diagnostic & Quote",
		],
		pricing: "From $199",
	},
	{
		id: "hardware-upgrades",
		icon: Cpu,
		title: "Hardware Upgrades",
		description: "Unleash your machine's true potential. More speed, more power.",
		details: [
			"RAM & SSD Upgrades",
			"Graphics Card Installation",
			"Performance Cooling Solutions",
			"Full System Optimization",
		],
		pricing: "From $39 + parts",
	},
];

const Services = () => {
	return (
		<div className="min-h-screen bg-gray-950 text-white">
			<Navigation />

			<main className="pt-24">
				{/* Hero Section */}
				<section className="relative py-20 md:py-32 text-center overflow-hidden">
					<div className="absolute inset-0 bg-grid-cyan-500/10 [mask-image:linear-gradient(to_bottom,white_10%,transparent_90%)]"></div>
					<div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-gray-950/80 to-transparent"></div>
					<div className="relative z-10 max-w-4xl mx-auto px-4">
						<h1 className="gta-heading text-5xl md:text-7xl mb-4">
							OUR{" "}
							<span className="text-cyan-400" style={{ fontWeight: "bold" }}>
								SERVICES
							</span>
						</h1>
						<p className="text-xl md:text-2xl text-gray-300 font-light max-w-3xl mx-auto">
							Elite tech solutions delivered by certified professionals. We're the
							pit crew for your digital life.
						</p>
					</div>
				</section>

				{/* Services List */}
				<section className="py-16 -mt-16 relative z-20">
					<div className="max-w-7xl mx-auto px-4">
						<div className="space-y-16">
							{services.map((service, index) => (
								<div
									key={service.id}
									id={service.id}
									className="glass-card border-white/10 overflow-hidden grid grid-cols-1 lg:grid-cols-5 gap-8 items-center p-8 scroll-mt-24"
								>
									<div
										className={`lg:col-span-2 ${
											index % 2 === 0 ? "lg:order-1" : "lg:order-2"
										}`}
									>
										<div className="w-20 h-20 rounded-full bg-gray-900/80 border-2 border-fuchsia-500/50 flex items-center justify-center mb-6">
											<service.icon className="h-10 w-10 text-fuchsia-500" />
										</div>
										<h2 className="gta-heading text-3xl md:text-4xl mb-3 text-fuchsia-500">
											{service.title}
										</h2>
										<p className="text-gray-300 font-light mb-6">
											{service.description}
										</p>
										<div className="flex items-baseline gap-4">
											<span className="gta-heading text-3xl text-cyan-400">
												{service.pricing}
											</span>
											<Button
												asChild
												size="lg"
												className="group bg-fuchsia-600 hover:bg-fuchsia-700 text-white font-bold text-md rounded-lg h-12 px-6 transition-all duration-300 shadow-[0_0_15px_rgba(217,70,239,0.5)] hover:shadow-[0_0_25px_rgba(217,70,239,0.8)]"
											>
												<Link to="/contact">
													BOOK NOW
													<ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
												</Link>
											</Button>
										</div>
									</div>
									<div
										className={`lg:col-span-3 ${
											index % 2 === 0 ? "lg:order-2" : "lg:order-1"
										}`}
									>
										<ul className="space-y-4">
											{service.details.map((detail, i) => (
												<li key={i} className="flex items-center gap-3">
													<Check className="h-5 w-5 text-cyan-400 flex-shrink-0" />
													<span className="text-gray-300 font-light">
														{detail}
													</span>
												</li>
											))}
										</ul>
									</div>
								</div>
							))}
						</div>
					</div>
				</section>

				{/* CTA Section */}
				<section className="py-20 md:py-32">
					<div className="max-w-4xl mx-auto px-4 text-center">
						<h2 className="gta-heading text-4xl md:text-5xl mb-4">
							READY TO{" "}
							<span className="text-fuchsia-500" style={{ fontWeight: "bold" }}>
								UPGRADE
							</span>{" "}
							YOUR EXPERIENCE?
						</h2>
						<p className="text-lg text-gray-400 font-light mb-8">
							Schedule your service online or visit our store for immediate
							assistance.
						</p>
						<Button
							asChild
							size="lg"
							className="group bg-cyan-500 hover:bg-cyan-600 text-gray-900 font-bold text-lg rounded-lg h-14 px-8 transition-all duration-300 shadow-[0_0_15px_rgba(34,211,238,0.5)] hover:shadow-[0_0_25px_rgba(34,211,238,0.8)]"
						>
							<Link to="/contact">
								SCHEDULE SERVICE
								<ArrowRight className="ml-2 h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
							</Link>
						</Button>
					</div>
				</section>
			</main>

			<Footer />
		</div>
	);
};

export default Services;