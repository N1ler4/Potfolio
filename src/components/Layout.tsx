import { Outlet } from "react-router-dom";
import { ConfigProvider } from "antd";
import Navigation from "./Navigation";

const Layout = () => {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#1e40af",
          colorInfo: "#3b82f6",
        },
      }}
    >
      <div className="min-h-screen">
        <Navigation />
        <main className="pr-0 md:pr-20 lg:pr-24">
          <Outlet />
        </main>
      </div>
    </ConfigProvider>
  );
};

export default Layout;
