import { Calendar, Wrench, CreditCard, CheckCircle, LucideIcon } from "lucide-react";

const steps: { icon: LucideIcon; title: string; description: string }[] = [
	{
		icon: Calendar,
		title: "Book & Brief",
		description:
			"Schedule your service online. Tell us what you need; we'll handle the rest.",
	},
	{
		icon: Wrench,
		title: "Expert Execution",
		description:
			"Our certified technicians get to work, using cutting-edge tools and techniques.",
	},
	{
		icon: CreditCard,
		title: "Clear & Pay",
		description:
			"No hidden fees. We provide a transparent quote. Pay securely when you're ready.",
	},
	{
		icon: CheckCircle,
		title: "Receive & Rely",
		description:
			"Get your gear back, fully optimized. All our work is backed by a solid warranty.",
	},
];

const ProcessFlow = () => {
	return (
		<section className="py-20 md:py-32 relative">
			<div className="absolute inset-0 bg-grid-fuchsia-500/10 [mask-image:linear-gradient(to_top,white_10%,transparent_90%)]"></div>
			<div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
				<div className="text-center mb-16">
					<h2 className="gta-heading text-3xl md:text-5xl text-white mb-4">
						THE{" "}
						<span className="text-fuchsia-500" style={{ fontWeight: "800" }}>
							4-STEP
						</span>{" "}
						PROTOCOL
					</h2>
					<p className="text-lg text-gray-400 font-light tracking-wide">
						From broken to brilliant. Our process is streamlined for speed and
						quality.
					</p>
				</div>

				<div className="relative">
					{/* Desktop connecting line */}
					<div className="hidden lg:block absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent transform -translate-y-[60px]"></div>

					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
						{steps.map((step, index) => (
							<div key={index} className="relative text-center group">
								{/* Mobile connecting line */}
								{index < steps.length - 1 && (
									<div className="lg:hidden absolute h-[calc(100%_-_80px)] w-px bg-gradient-to-b from-cyan-400/50 to-fuchsia-500/50 left-1/2 top-20 -translate-x-1/2"></div>
								)}

								<div className="relative z-10 flex flex-col items-center">
									<div className="relative mb-6">
										<div className="w-24 h-24 rounded-full bg-gray-900 border-2 border-white/10 flex items-center justify-center transition-all duration-300 group-hover:border-fuchsia-500 group-hover:scale-105">
											<step.icon className="h-10 w-10 text-cyan-400 transition-all duration-300 group-hover:text-fuchsia-500 group-hover:scale-110" />
										</div>
										<div className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-fuchsia-500 flex items-center justify-center text-white font-black text-sm font-display shadow-[0_0_10px_rgba(217,70,239,0.7)]">
											{index + 1}
										</div>
									</div>

									<h3 className="gta-heading text-xl text-white mb-2 transition-colors duration-300 group-hover:text-cyan-400">
										{step.title}
									</h3>
									<p className="text-gray-400 text-sm max-w-xs mx-auto">
										{step.description}
									</p>
								</div>

								{/* Background glow on hover */}
								<div
									className="absolute inset-0 bg-fuchsia-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-50 transition-opacity duration-500 -z-10"
									style={{
										top: "-20px",
										height: "150px",
									}}
								></div>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
};

export default ProcessFlow;