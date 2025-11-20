import { useState } from "react";
import ComponentCard from "../../components/admin/ComponentCard";
import LineChartOne from "../../components/admin/LineChartOne";
import AdminOrderTable from "../../components/admin/AdminOrderTable";
import TopProducts from "../../components/admin/TopProducts";

/* ------------------------
      TYPES
------------------------ */
type FilterType = "day" | "week" | "month" | "year";

/* ------------------------
    Dummy Stats Data
------------------------ */
const stats = [
    { title: "Total Sales", value: "₹1,25,320", change: "+12%" },
    { title: "Orders", value: "987", change: "+8%" },
    { title: "Users", value: "3,420", change: "+5%" },
    { title: "Revenue", value: "₹87,450", change: "+15%" },
];

export default function Dashboard() {
    const [filter, setFilter] = useState<FilterType>("month");

    return (
        <div className="
  space-y-10 min-h-screen 
  bg-gradient-to-br from-pink-50 via-white to-purple-50
  dark:bg-gradient-to-br dark:from-black dark:via-[#0f0f0f] dark:to-gray-900
  p-5
">



            {/* STAT CARDS */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((s, i) => (
                    <div
                        key={i}
                        className="
              bg-white/80 dark:bg-white/5 
              border border-pink-200/40 dark:border-pink-500/20
              backdrop-blur-xl
              rounded-2xl p-6 shadow-sm
            "
                    >
                        <p className="text-gray-600 dark:text-gray-300 text-sm">
                            {s.title}
                        </p>
                        <h2 className="text-3xl font-bold mt-2">{s.value}</h2>
                        <p className="text-pink-500 text-sm font-semibold mt-2">
                            {s.change}
                        </p>
                    </div>
                ))}
            </div>

            {/* GRAPH & FILTERS */}
            <ComponentCard
                title="Sales & Revenue Analytics"
                desc="Track daily, weekly, monthly, or yearly performance"
            >
                {/* FILTER BUTTONS */}
                <div className="flex gap-3 pb-4">
                    {["day", "week", "month", "year"].map((item) => (
                        <button
                            key={item}
                            onClick={() => setFilter(item as FilterType)}
                            className={`
                px-4 py-1.5 rounded-full text-sm font-medium capitalize
                border 
                ${filter === item
                                    ? "bg-pink-500 text-white border-pink-500"
                                    : "bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-300 border-gray-300 dark:border-gray-700 hover:bg-pink-100 dark:hover:bg-gray-800"
                                }
              `}
                        >
                            {item}
                        </button>
                    ))}
                </div>

                <LineChartOne filter={filter} />
            </ComponentCard>

            {/* 2 COLUMN SECTION — TOP PRODUCTS + RECENT ORDERS */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* LEFT: TOP PRODUCTS (You will add next) */}
                <ComponentCard title="Top Products" desc="Best selling items of the month">
                    <TopProducts />
                </ComponentCard>


                {/* RIGHT: RECENT ORDERS */}
                <ComponentCard title="Recent Orders" desc="Latest customer activity">
                    <AdminOrderTable />
                </ComponentCard>
            </div>

        </div>
    );
}
