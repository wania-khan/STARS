import React from "react";
import Navbar from "@/app/components/Navbar";
import { ReactNode } from "react";
import Footer from "@/app/components/Footer";

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <>
      <div className="sticky top-0 z-50">
        <Navbar />
      </div>
      <div
        style={{ display: "flex", flexDirection: "row" }}
      >
        <main
          className="overflow-hidden"
          style={{ flexGrow: 1 }}
        >
          {children}
        </main>
      </div>
      <Footer/>
    </>
  );
};

export default Layout;