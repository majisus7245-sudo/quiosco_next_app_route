import OrderSidebar from "@/components/order/OrderSidebar";
import OrderSummary from "@/components/order/OrderSummary";
import ToastNotification from "@/components/UI/ToastNotification";

export default function OrderLayout({ children }: Readonly<{ children: React.ReactNode}>) { 
    return (
        <>
            <div className="md:flex">
                <OrderSidebar />

                <main className=" flex-1 md:h-screen md:overflow-y-scroll p-5">
                    {children}
                </main>

                <OrderSummary />
            </div>

            <ToastNotification />
        </>
    )
}