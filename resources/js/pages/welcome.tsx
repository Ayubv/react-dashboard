import { useState } from "react";
import {
	Menu,
	X,
	LayoutDashboard,
	ShoppingCart,
	Package,
	Users,
	Settings,
	Feather,
	Hop,
	TrendingUp,
	Bell

} from "lucide-react";





import {
	ResponsiveContainer,
	AreaChart,
	Area,
	XAxis,
	YAxis,
	Tooltip,
	CartesianGrid,
} from "recharts";

const menuItems = [
	{ name: "Dashboard", icon: LayoutDashboard },
	{ name: "Orders", icon: ShoppingCart },
	{ name: "Products", icon: Package },
	{ name: "Customers", icon: Users },
	{ name: "Settings", icon: Settings },
];

export default function SidebarLayout() {




	const [showNotification, setShowNotification] = useState(false);
	const notifications = [
		"New order received",
		"Payment completed",
		"New user registered",
		"Server updated"
	];







	// ✅ FIX: missing states
	const [collapsed, setCollapsed] = useState(false);
	const [mobileOpen, setMobileOpen] = useState(false);
	const [active, setActive] = useState("Dashboard");

	const data = [
		{ name: "A", uv: 4000 },
		{ name: "B", uv: 3000 },
		{ name: "C", uv: -1000 },
		{ name: "D", uv: 500 },
		{ name: "E", uv: -2000 },
		{ name: "F", uv: -250 },
		{ name: "G", uv: 3490 },
	];

	return (
		<div className="flex min-h-screen bg-gray-100">

			{/* 🔥 MOBILE OVERLAY */}
			{mobileOpen && (
				<div
					className="fixed inset-0 bg-black/40 z-30 md:hidden"
					onClick={() => setMobileOpen(false)}
				/>
			)}

			{/* ================= SIDEBAR ================= */}
			<div
				className={`
          fixed top-0 left-0 h-full z-40 overflow-hidden
          transition-all duration-300 text-white

          bg-gradient-to-b from-blue-900/80 via-indigo-900/70 to-purple-900/80
          backdrop-blur-xl border-r border-white/10
          shadow-[0_20px_60px_-10px_rgba(0,0,0,0.6),0_0_40px_rgba(59,130,246,0.25)]

          ${collapsed ? "md:w-16" : "md:w-64"}
          w-64
          ${mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
			>

				{/* HEADER */}
				<div className="flex items-center justify-between p-4 border-b border-blue-800">

					{!collapsed && (
						<h1 className="text-xl font-bold">Admin</h1>
					)}

					<button
						onClick={() => setCollapsed(!collapsed)}
						className="hidden md:block"
					>
						{collapsed ? <X size={22} /> : <Menu size={22} />}
					</button>

					<button
						onClick={() => setMobileOpen(false)}
						className="md:hidden"
					>
						<X size={22} />
					</button>
				</div>

				{/* MENU */}
				<nav className="p-4 space-y-2">
					{menuItems.map((item) => {
						const Icon = item.icon;
						const isActive = active === item.name;

						return (
							<div
								key={item.name}
								onClick={() => setActive(item.name)}
								className={`
                  flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer
                  ${isActive ? "bg-blue-700" : "hover:bg-blue-800"}
                `}
							>
								<Icon size={20} />
								{!collapsed && <span>{item.name}</span>}
							</div>
						);
					})}
				</nav>
			</div>

			{/* ================= MAIN ================= */}
			<div
				className={`
          flex-1 transition-all duration-300
          ${collapsed ? "md:ml-16" : "md:ml-64"}
        `}
			>

				{/* TOPBAR */}
				<div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white shadow-[0_20px_60px_-10px_rgba(0,0,0,0.6),0_0_40px_rgba(59,130,246,0.25)] relative">

					{/* MOBILE MENU */}
					<button
						onClick={() => setMobileOpen(true)}
						className="md:hidden bg-blue-600 p-2 rounded-lg"
					>
						<Menu size={22} />
					</button>

					<h2 className="text-xl font-bold">Dashboard</h2>

					{/* RIGHT ICONS */}
					<div className="flex items-center gap-4">

						{/* 🔔 NOTIFICATION */}
						<div className="relative">

							<button
								onClick={() => setShowNotification(!showNotification)}
								className="relative bg-white/10 p-2 rounded-full hover:bg-white/20 transition"
							>
								<Bell size={20} />

								{/* red dot */}
								<span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
							</button>

							{/* DROPDOWN */}
							{showNotification && (
								<div className="absolute right-0  mt-3 w-72 bg-white/90 backdrop-blur-xl text-gray-800 rounded-2xl shadow-[0_20px_60px_-10px_rgba(0,0,0,0.25)] overflow-hidden z-50 border border-white/40">

									{/* HEADER */}
									<div className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-blue-500 to-indigo-500 text-white">
										<h3 className="font-semibold">Notifications</h3>
										<span className="text-xs bg-white/20 px-2 py-1 rounded-full">
											New
										</span>
									</div>

									{/* LIST */}
									<div className="max-h-64 overflow-y-auto">

										{notifications.map((n, i) => (
											<div
												key={i}
												className="flex items-start gap-3 p-3 hover:bg-blue-50 transition cursor-pointer border-b last:border-none"
											>

												{/* DOT */}
												<div className="w-2 h-2 mt-2 rounded-full bg-blue-500 animate-pulse" />

												{/* TEXT */}
												<div>
													<p className="text-sm font-medium text-gray-700">
														{n}
													</p>
													<p className="text-xs text-gray-400">
														Just now
													</p>
												</div>

											</div>
										))}

									</div>

									{/* FOOTER */}
									<div className="p-3 text-center text-xs text-gray-500 border-t bg-gray-50">
										View all notifications
									</div>

								</div>
							)}

						</div>

						{/* PROFILE */}
						<div className="w-10 h-10 bg-gray-300 rounded-full" />

					</div>
				</div>

				{/* CONTENT */}
				<div className="p-6 space-y-6 min-h-screen overflow-y-auto bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">

					{/* HEADER */}
					<div className="bg-white/70 backdrop-blur-xl p-6 rounded-2xl shadow border border-white/40">
						<h1 className="flex items-center gap-2 text-3xl font-bold text-green-800">
							<Feather size={28} />
							Welcome
						</h1>

						<p className="flex items-center gap-2 text-gray-600 mt-1">
							Responsive sidebar fixed
							<Hop size={18} className="text-green-600" />
						</p>
					</div>

					{/* STATS */}
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
						{[
							{ title: "Users", value: "1,240" },
							{ title: "Orders", value: "320" },
							{ title: "Revenue", value: "$48K" },
							{ title: "Products", value: "89" },
						].map((item) => (
							<div
								key={item.title}
								className="bg-white p-5 rounded-2xl shadow hover:shadow-xl transition"
							>
								<p className="text-gray-500 text-sm">{item.title}</p>
								<h2 className="text-2xl font-bold">{item.value}</h2>
							</div>
						))}
					</div>

					{/* CHART */}
					<div className="bg-white rounded-2xl shadow-lg p-6">

						<div className="flex items-center justify-between mb-4">
							<h3 className="flex items-center gap-2 font-bold">
								<TrendingUp size={20} className="text-blue-500" />
								Performance
							</h3>
							<span className="text-sm text-gray-400">Last 7 days</span>
						</div>

						<div className="h-72 w-full">
							<ResponsiveContainer width="100%" height="100%">
								<AreaChart data={data}>

									<defs>
										<linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
											<stop offset="5%" stopColor="#22c55e" stopOpacity={0.8} />
											<stop offset="95%" stopColor="#ef4444" stopOpacity={0.3} />
										</linearGradient>
									</defs>

									<CartesianGrid strokeDasharray="3 3" opacity={0.1} />
									<XAxis dataKey="name" />
									<YAxis />
									<Tooltip />

									<Area
										type="monotone"
										dataKey="uv"
										stroke="#22c55e"
										fill="url(#colorUv)"
										strokeWidth={3}
									/>

								</AreaChart>
							</ResponsiveContainer>
						</div>

					</div>

				</div>
			</div>
		</div>
	);
}
