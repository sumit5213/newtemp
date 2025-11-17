import { Routes, Route } from "react-router";
import NotFound from "./pages/OtherPage/NotFound";
import AppLayout from "./layout/AppLayout";
import { ScrollToTop } from "./components/common/ScrollToTop";

// Import your pages
import Dashboard from "./pages/Dashboard";
import History from "./pages/History";

// Import new sub-pages
import OrdersList from "./pages/OrdersList"; // Renamed from Orders
import OrderDetails from "./pages/OrderDetails";
import PaymentMethods from "./pages/PaymentMethods"; // Renamed from Payment
import Invoices from "./pages/Invoices";

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<AppLayout />}>
          <Route index path="/" element={<Dashboard />} />
          <Route path="/history" element={<History />} />
          
          <Route path="/orders" element={<OrdersList />} />
          <Route path="/orders/details" element={<OrderDetails />} />

          <Route path="/payment" element={<PaymentMethods />} />
          <Route path="/payment/invoices" element={<Invoices />} />

        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}