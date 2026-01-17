import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import laptop1 from "@/assets/laptop-1.jpg";
import laptop2 from "@/assets/laptop-2.jpg";
import phones from "@/assets/phones-1.jpg";
import { ArrowRight, Check, ShieldCheck, Tag, Truck } from "lucide-react";

const products = [
	{
		id: "laptops",
		category: "Refurbished Laptops",
		items: [
			{
				image: laptop1,
				name: "Dell Latitude 7420",
				specs: ["Intel Core i7", "16GB RAM", "512GB SSD", '14" FHD'],
				condition: "Grade A",
				price: "$649",
			},
			{
				image: laptop2,
				name: "HP EliteBook 840 G6",
				specs: ["Intel Core i5", "8GB RAM", "256GB SSD", '14" FHD'],
				condition: "Grade A",
				price: "$449",
			},
			{
				image: laptop1,
				name: "Lenovo ThinkPad T490",
				specs: ["Intel Core i7", "16GB RAM", "512GB SSD", '14" FHD'],
				condition: "Grade B",
				price: "$579",
			},
		],
	},
	{
		id: "mobile",
		category: "Mobile Devices",
		items: [
			{
				image: phones,
				name: "iPhone 12 Pro",
				specs: ["128GB", "Unlocked", '6.1" Display'],
				condition: "Grade A",
				price: "$499",
			},
			{
				image: phones,
				name: "Samsung Galaxy S21",
				specs: ["256GB", "Unlocked", '6.2" Display'],
				condition: "Grade A",
				price: "$429",
			},
		],
	},
	{
		id: "accessories",
		category: "Accessories",
		items: [
			{
				image: laptop2,
				name: "Laptop Chargers",
				specs: ["Universal", "65W-90W", "Certified"],
				condition: "New",
				price: "$29",
			},
		],
	},
];

const benefits = [
	{
		icon: Tag,
		title: "Unbeatable Prices",
		description:
			"Get premium tech for up to 70% off retail prices. More power for your dollar.",
	},
	{
		icon: ShieldCheck,
		title: "Certified Quality",
		description:
			"Every device undergoes a rigorous 30-point inspection and is backed by our warranty.",
	},
	{
		icon: Truck,
		title: "Fast & Secure",
		description:
			"Quickly get your hands on your new gear with our secure and insured shipping.",
	},
];

const Products = () => {
	return (
		<div className="min-h-screen bg-gray-950 text-white">
			<Navigation />

			<main className="pt-24">
				{/* Hero Section */}
				<section className="relative py-20 md:py-32 text-center overflow-hidden">
					<div className="absolute inset-0 bg-grid-fuchsia-500/10 [mask-image:linear-gradient(to_bottom,white_10%,transparent_90%)]"></div>
					<div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-gray-950/80 to-transparent"></div>
					<div className="relative z-10 max-w-4xl mx-auto px-4">
						<h1 className="gta-heading text-5xl md:text-7xl mb-4">
							CERTIFIED{" "}
							<span className="text-fuchsia-500">REFURBISHED</span>
						</h1>
						<p className="text-xl md:text-2xl text-gray-300 font-light max-w-3xl mx-auto">
							High-performance gear at street prices. Tested, cleaned, and
							certified for duty.
						</p>
					</div>
				</section>

				{/* Products Grid */}
				<div className="relative z-10 -mt-16">
					{products.map((category) => (
						<section
							key={category.id}
							id={category.id}
							className="py-16 md:py-24 scroll-mt-24"
						>
							<div className="max-w-7xl mx-auto px-4">
								<h2 className="gta-heading text-4xl md:text-5xl text-center mb-12">
									{category.category}
								</h2>
								<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
									{category.items.map((item, index) => (
										<div
											key={index}
											className="glass-card border-white/10 rounded-xl overflow-hidden flex flex-col group"
										>
											<div className="relative aspect-video overflow-hidden">
												<img
													src={item.image}
													alt={item.name}
													className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
												/>
												<div className="absolute top-4 right-4 bg-fuchsia-500 text-white px-3 py-1 rounded-full text-xs gta-heading tracking-widest">
													{item.condition}
												</div>
											</div>
											<div className="p-6 flex flex-col flex-grow">
												<h3 className="gta-heading text-2xl text-cyan-400 mb-3">
													{item.name}
												</h3>
												<ul className="space-y-2 mb-6">
													{item.specs.map((spec, i) => (
														<li
															key={i}
															className="flex items-center gap-2 text-sm text-gray-300 font-light"
														>
															<Check className="w-4 h-4 text-cyan-400" />
															{spec}
														</li>
													))}
												</ul>
												<div className="mt-auto flex items-center justify-between">
													<span className="gta-heading text-3xl text-white">
														{item.price}
													</span>
													<Button
														asChild
														className="group/button bg-cyan-500 hover:bg-cyan-600 text-gray-900 font-bold rounded-lg px-4 py-2 transition-all duration-300"
													>
														<Link to="/contact">
															BUY NOW
															<ArrowRight className="ml-2 h-4 w-4 transform group-hover/button:translate-x-1 transition-transform" />
														</Link>
													</Button>
												</div>
											</div>
										</div>
									))}
								</div>
							</div>
						</section>
					))}
				</div>

				{/* Benefits Section */}
				<section className="py-20 md:py-32 bg-gray-950/50">
					<div className="max-w-7xl mx-auto px-4">
						<div className="text-center mb-16">
							<h2 className="gta-heading text-4xl md:text-5xl">
								WHY GO{" "}
								<span className="text-cyan-400">REFURBISHED?</span>
							</h2>
						</div>
						<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
							{benefits.map((benefit) => (
								<div
									key={benefit.title}
									className="glass-card p-8 border-white/10 text-center"
								>
									<div className="flex justify-center mb-6">
										<div className="w-20 h-20 rounded-full bg-gray-900/80 flex items-center justify-center border-2 border-cyan-400/50">
											<benefit.icon className="h-8 w-8 text-cyan-400" />
										</div>
									</div>
									<h3 className="gta-heading text-2xl text-cyan-400 mb-3">
										{benefit.title}
									</h3>
									<p className="text-gray-400 font-light">
										{benefit.description}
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

export default Products;