import Sidebar from "@/components/Sidebar";

export default function DocsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <main className="flex-1 px-8 py-10">
        {children}
      </main>
    </div>
  );
}
