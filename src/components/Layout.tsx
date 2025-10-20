import { Outlet } from "react-router-dom";
import Header from "./Header.tsx";
import Footer from "./Footer.tsx";

export default function Layout() {
  return (
<div className="flex flex-col min-h-screen">
      {/* Always visible at the top */}
      <Header />

      {/* Fills all remaining space, so the footer is pushed to the bottom
          when the page content is short */}
      <main className="flex-grow">
        <Outlet /> {/* Renders the current route’s content */}
      </main>

      {/* Stays at the bottom of the viewport when content is short,
          otherwise follows the normal document flow */}
      <Footer />
    </div>
  );
}
