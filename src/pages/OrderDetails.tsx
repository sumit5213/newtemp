import PageBreadcrumb from "../components/common/PageBreadCrumb";
import PageMeta from "../components/common/PageMeta";

export default function OrderDetails() {
  return (
    <div>
      <PageMeta
        title="Order Details | Admin"
        description="View details for a specific order."
      />
      <PageBreadcrumb pageTitle="Order Details" />
      <div className="rounded-2xl border border-gray-200 bg-white px-5 py-7 dark:border-gray-800 dark:bg-white/[0.03] xl:px-10 xl:py-12" style={{ minHeight: 'calc(100vh - 200px)' }}>
        <div className="mx-auto w-full max-w-[630px] text-center">
          <h3 className="mb-4 font-semibold text-gray-800 text-theme-xl dark:text-white/90 sm:text-2xl">
            Order Details Page
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 sm:text-base">
            Content for a single order's details would go here.
          </p>
        </div>
      </div>
    </div>
  );
}