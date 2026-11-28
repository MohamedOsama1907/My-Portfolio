import { Outlet, ScrollRestoration } from "react-router";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import SocialSidebar, { MobileSocialMenu } from "../SocialSidebar/SocialSidebar";
import { useSmoothScroll } from "../../hooks/useSmoothScroll";
import ScrollProgress from "../ScrollProgress/ScrollProgress";
import PageTransition from "../PageTransition/PageTransition";

export default function Layout() {
  useSmoothScroll();

  return (
    <>
      <ScrollProgress />
      <ScrollRestoration />
      <Navbar />
      <div className="mx-auto flex min-h-[calc(100svh-7rem)] w-full max-w-[1920px] flex-col lg:flex-row lg:items-center mt-6 lg:mt-18">
        <div className="fixed start-0 top-1/2 z-40 hidden -translate-y-1/2 lg:block">
          <SocialSidebar />
        </div>
        <main className="lg:ps-[100px] mx-auto w-full min-w-0 max-w-[1180px] px-6">
          <PageTransition>
            <Outlet />
          </PageTransition>
        </main>
      </div>
      <MobileSocialMenu />
      <Footer />
    </>
  );
}
