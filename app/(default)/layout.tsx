import AOSInit from "@/components/aos-init";
import Footer from "@/components/ui/footer";
import Header from "@/components/ui/header";

export default function DefaultLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AOSInit />

      <Header />

      <main className="grow">{children}</main>

      <Footer />
    </>
  );
}
