import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../../components/admin/table"

import Badge from "../../components/admin/Badge";

interface Order {
  id: number;
  user: {
    image: string;
    name: string;
    role: string;
  };
  product: string;
  team: {
    images: string[];
  };
  amount: string;
  status: string;
}

const orders: Order[] = [
  {
    id: 1,
    user: {
      image: "/images/user/user-17.jpg",
      name: "Rahul Sharma",
      role: "Customer",
    },
    product: "Floral Invitation Envelope",
    team: {
      images: [
        "/images/user/user-22.jpg",
        "/images/user/user-23.jpg",
        "/images/user/user-24.jpg",
      ],
    },
    amount: "₹520",
    status: "Delivered",
  },
  {
    id: 2,
    user: {
      image: "/images/user/user-18.jpg",
      name: "Sneha Patel",
      role: "Customer",
    },
    product: "Wedding Card Set",
    team: {
      images: ["/images/user/user-25.jpg", "/images/user/user-26.jpg"],
    },
    amount: "₹1200",
    status: "Pending",
  },
  {
    id: 3,
    user: {
      image: "/images/user/user-17.jpg",
      name: "Aman Kumar",
      role: "Customer",
    },
    product: "Gift Tag Pack",
    team: {
      images: ["/images/user/user-27.jpg"],
    },
    amount: "₹760",
    status: "Shipped",
  },
  {
    id: 4,
    user: {
      image: "/images/user/user-20.jpg",
      name: "Kavya Reddy",
      role: "Customer",
    },
    product: "Decorative Envelope Set",
    team: {
      images: [
        "/images/user/user-28.jpg",
        "/images/user/user-29.jpg",
        "/images/user/user-30.jpg",
      ],
    },
    amount: "₹310",
    status: "Cancelled",
  },
];

export default function AdminOrderTable() {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/10 dark:bg-white/[0.03]">
      <div className="max-w-full overflow-x-auto">
        <Table>
          
          {/* TABLE HEADERS */}
          <TableHeader className="border-b border-gray-100 dark:border-white/[0.06]">
            <TableRow>
              <TableCell
                isHeader
                className="px-5 py-3 font-medium text-gray-500 text-start text-sm dark:text-gray-400"
              >
                Customer
              </TableCell>

              <TableCell
                isHeader
                className="px-5 py-3 font-medium text-gray-500 text-start text-sm dark:text-gray-400"
              >
                Product
              </TableCell>

              <TableCell
                isHeader
                className="px-5 py-3 font-medium text-gray-500 text-start text-sm dark:text-gray-400"
              >
                Team
              </TableCell>

              <TableCell
                isHeader
                className="px-5 py-3 font-medium text-gray-500 text-start text-sm dark:text-gray-400"
              >
                Status
              </TableCell>

              <TableCell
                isHeader
                className="px-5 py-3 font-medium text-gray-500 text-start text-sm dark:text-gray-400"
              >
                Amount
              </TableCell>
            </TableRow>
          </TableHeader>

          {/* TABLE BODY */}
          <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.04]">
            {orders.map((order) => (
              <TableRow key={order.id}>
                
                {/* USER */}
                <TableCell className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={order.user.image}
                      alt={order.user.name}
                      className="w-10 h-10 rounded-full"
                    />
                    <div>
                      <p className="font-medium text-gray-800 dark:text-white/90">
                        {order.user.name}
                      </p>
                      <p className="text-gray-500 dark:text-gray-400 text-sm">
                        {order.user.role}
                      </p>
                    </div>
                  </div>
                </TableCell>

                {/* PRODUCT */}
                <TableCell className="px-4 py-3 text-gray-600 dark:text-gray-300">
                  {order.product}
                </TableCell>

                {/* TEAM */}
                <TableCell className="px-4 py-3">
                  <div className="flex -space-x-2">
                    {order.team.images.map((img, index) => (
                      <img
                        key={index}
                        src={img}
                        className="w-7 h-7 rounded-full border-2 border-white dark:border-gray-900"
                      />
                    ))}
                  </div>
                </TableCell>

                {/* STATUS */}
                <TableCell className="px-4 py-3">
                  <Badge
                    size="sm"
                    color={
                      order.status === "Delivered"
                        ? "success"
                        : order.status === "Pending"
                        ? "warning"
                        : order.status === "Shipped"
                        ? "info"
                        : "error"
                    }
                  >
                    {order.status}
                  </Badge>
                </TableCell>

                {/* AMOUNT */}
                <TableCell className="px-4 py-3 text-gray-700 dark:text-gray-300">
                  {order.amount}
                </TableCell>

              </TableRow>
            ))}
          </TableBody>

        </Table>
      </div>
    </div>
  );
}
