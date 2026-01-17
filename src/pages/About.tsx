import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Award, Users, Clock, Shield, LucideIcon } from "lucide-react";

const stats: { icon: LucideIcon; value: string; label: string }[] = [
	{ icon: Users, value: "10,000+", label: "Happy Customers" },
	{ icon: Award, value: "15+", label: "Years of Experience" },
	{ icon: Clock, value: "24-HOUR", label: "Turnaround Target" },
	{ icon: Shield, value: "1-YEAR", label: "Warranty on Parts" },
];

const values = [
	{
		title: "Transparency",
		description:
			"Clear pricing, honest diagnostics. You'll always know what you're paying for and why.",
	},
	{
		title: "Quality",
		description:
			"We use certified parts and stand behind our work with comprehensive warranties.",
	},
	{
		title: "Sustainability",
		description:
			"Reducing e-waste through expert repair and refurbishment. Every device saved makes a difference.",
	},
	{
		title: "Customer First",
		description:
			"Your satisfaction is our success. We're here to help every step of the way.",
	},
];

const About = () => {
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
							ABOUT{" "}
							<span className="text-cyan-400">LOYAL-TECH</span>
						</h1>
						<p className="text-xl md:text-2xl text-gray-300 font-light max-w-3xl mx-auto">
							Forged in 2009, we're the city's premier destination for elite tech
							repairs and high-performance refurbished gear.
						</p>
					</div>
				</section>

				{/* Stats Section */}
				<section className="py-16 -mt-16 relative z-20">
					<div className="max-w-7xl mx-auto px-4">
						<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
							{stats.map((stat, index) => (
								<div
									key={index}
									className="glass-card p-6 text-center border-white/10 hover:border-fuchsia-500/50 transition-colors duration-300"
								>
									<div className="flex justify-center mb-4">
										<div className="w-16 h-16 rounded-full bg-gray-900/80 flex items-center justify-center border-2 border-cyan-400/50">
											<stat.icon className="h-8 w-8 text-cyan-400" />
										</div>
									</div>
									<p className="gta-heading text-3xl text-fuchsia-500 mb-2">
										{stat.value}
									</p>
									<p className="text-sm text-gray-400 uppercase tracking-widest">
										{stat.label}
									</p>
								</div>
							))}
						</div>
					</div>
				</section>

				{/* Story Section */}
				<section className="py-20 md:py-28">
					<div className="max-w-5xl mx-auto px-4 grid md:grid-cols-5 gap-12 items-center">
						<div className="md:col-span-2">
							<h2 className="gta-heading text-4xl md:text-5xl mb-4">
								OUR{" "}
								<span className="text-fuchsia-500">ORIGIN</span> STORY
							</h2>
						</div>
						<div className="md:col-span-3 space-y-6 text-gray-300 font-light leading-relaxed text-lg">
							<p>
								Founded in the back alleys of the tech world in 2009, Loyal-Tech
								started as a clandestine operation with a single mission: provide
								brutally honest, high-caliber tech services that the people could
								rely on. What began as a one-person crusade against planned
								obsolescence has grown into an elite squad of certified
								technicians, serving thousands of clients who demand the best.
							</p>
							<p>
								We believe technology is a weapon, and it should be accessible to
								everyone. That's why we expanded beyond repairs to offer
								black-market-quality refurbished devices and aggressive trade-in
								programs. Every device that crosses our bench receives the same
								meticulous attention to detail we'd give our own gear.
							</p>
						</div>
					</div>
				</section>

				{/* Values Section */}
				<section className="py-20 md:py-28 bg-gray-950/50">
					<div className="max-w-7xl mx-auto px-4">
						<div className="text-center mb-16">
							<h2 className="gta-heading text-4xl md:text-5xl">
								THE{" "}
								<span className="text-cyan-400">LOYAL-TECH</span> CODE
							</h2>
						</div>
						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
							{values.map((value) => (
								<div
									key={value.title}
									className="glass-card p-8 border-white/10 hover:border-cyan-400/50 transition-colors duration-300 flex flex-col"
								>
									<h3 className="gta-heading text-2xl text-cyan-400 mb-4">
										{value.title}
									</h3>
									<p className="text-gray-400 font-light flex-grow">
										{value.description}
									</p>
								</div>
							))}
						</div>
					</div>
				</section>
			</main>
			<Footer />
		</div>
	);
};

export default About;