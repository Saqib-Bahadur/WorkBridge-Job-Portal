import { Outlet } from "react-router-dom";
import ProviderNavbar from "./ProviderNavbar";
import ProviderFooter from "./ProviderFooter";
const ProviderDashBoard = () => {
  return (
   <div className="min-h-screen flex flex-col bg-gray-100">

  {/* Fixed Navbar */}
  <div className="fixed top-0 left-0 w-full z-50">
    <ProviderNavbar />
  </div>

  {/* Main Content */}
  <main className="flex-1 pt-20 p-6">
    <Outlet />
  </main>

  {/* Footer */}
  <ProviderFooter />

</div>
  )
}

export default ProviderDashBoard;