import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function AppShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-[#09090B] text-white flex">

      <Sidebar />

      <section className="ml-72 flex flex-1 flex-col">

        <Navbar />

        <div className="p-8 pt-28">
          {children}
        </div>

      </section>

    </main>
  );
}