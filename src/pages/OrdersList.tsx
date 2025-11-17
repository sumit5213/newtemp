import { useState, useEffect } from "react";
import PageMeta from "../components/common/PageMeta";
import PageBreadcrumb from "../components/common/PageBreadCrumb";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import Switch from "../components/form/switch/Switch";
import Badge from "../components/ui/badge/Badge";

const COLUMN_CONFIG = [
  { key: "id", header: "Order ID", defaultVisible: true },
  { key: "customerName", header: "Customer Name", defaultVisible: true },
  { key: "orderDate", header: "Order Date", defaultVisible: true },
  { key: "status", header: "Status", defaultVisible: true },
  { key: "budget", header: "Budget", defaultVisible: true },
  { key: "bookingAmount", header: "Booking Amount", defaultVisible: true },
  { key: "paymentMethod", header: "Payment Method", defaultVisible: false },
];

interface Order {
  id: string;
  customerName: string;
  orderDate: string;
  status: string;
  budget: string;
  bookingAmount: string;
  paymentMethod: string;
  [key: string]: any; 
}

const getInitialVisibility = () => {
  const initialState: Record<string, boolean> = {};
  COLUMN_CONFIG.forEach(col => {
    initialState[col.key] = col.defaultVisible;
  });
  return initialState;
};


export default function OrdersList() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [columnVisibility, setColumnVisibility] = useState<Record<string, boolean>>(getInitialVisibility());

  useEffect(() => {
    fetch("/orders-data.json")
      .then((res) => res.json())
      .then((data) => setOrders(data))
      .catch((err) => console.error("Failed to fetch orders:", err));
  }, []);

  // Handle toggle switch change
  const handleVisibilityChange = (key: string, isChecked: boolean) => {
    setColumnVisibility(prev => ({
      ...prev,
      [key]: isChecked,
    }));
  };

  const visibleColumns = COLUMN_CONFIG.filter(col => columnVisibility[col.key]);

  const renderStatusBadge = (status: string) => {
    let color: "success" | "warning" | "error" = "success";
    if (status === "Pending") {
      color = "warning";
    } else if (status === "Cancel") {
      color = "error";
    }
    return <Badge size="sm" color={color}>{status}</Badge>;
  };

  return (
    <>
      <PageMeta
        title="All Orders | Admin"
        description="View and manage all orders."
      />
      <PageBreadcrumb pageTitle="All Orders" />

      {/* --- Column Toggle Switches --- */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] mb-6">
        <h3 className="mb-4 text-base font-medium text-gray-800 dark:text-white/90">
          Toggle Table Columns
        </h3>
        <div className="flex flex-wrap items-center gap-4">
          {COLUMN_CONFIG.map((col) => (
            <Switch
              key={col.key}
              label={col.header}
              defaultChecked={columnVisibility[col.key]}
              onChange={(isChecked) => handleVisibilityChange(col.key, isChecked)}
            />
          ))}
        </div>
      </div>

      {/* --- Dynamic Table --- */}
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        {/* Container for vertical scrolling */}
        <div className="max-h-[600px] overflow-y-auto custom-scrollbar">
          {/* Container for horizontal scrolling */}
          <div className="max-w-full overflow-x-auto">
            <Table className="min-w-[900px]">
              {/* Table Header */}
              <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
                <TableRow>
                  {visibleColumns.map((col) => (
                    <TableCell
                      key={col.key}
                      isHeader
                      className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400 whitespace-nowrap"
                    >
                      {col.header}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHeader>

              {/* Table Body */}
              <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
                {orders.map((order) => (
                  <TableRow key={order.id}>
                    {visibleColumns.map((col) => (
                      <TableCell key={col.key} className="px-5 py-4 text-start text-gray-500 text-theme-sm dark:text-gray-400 whitespace-nowrap">
                        {col.key === 'status'
                          ? renderStatusBadge(order.status)
                          : order[col.key]
                        }
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </>
  );
}