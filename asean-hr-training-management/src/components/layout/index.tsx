"use client";
import { PropsWithChildren, useCallback, useEffect, useMemo, useState } from "react";
import { Layout } from "antd";
import type { MenuProps } from "antd";
import { RouteType } from "@/types/common";
import SiderBar from "@components/sider-bar/sider-bar";
import HeaderCustom from "@components/header";
import FooterCustom from "@components/footer";
import { useResize } from "@hooks/*";
import "./index.scss";
import { usePathname } from "next/navigation";

type MenuItem = Required<MenuProps>["items"][number];
const { Content } = Layout;

type AdminLayoutProps = PropsWithChildren & {
  routes: RouteType[];
};

const mapRoutesToMenuItems = (routes: RouteType[]): MenuItem[] => {
  return routes.map((route) => {
    const hasChildren = route.children && route.children.length > 0;
    return {
      key: route.key,
      icon: route.icon,
      label: route.label,
      children: hasChildren ? mapRoutesToMenuItems(route.children!) : undefined,
    };
  });
};

const LayoutCustom = ({ children, routes }: AdminLayoutProps) => {
  const [collapsed, setCollapsed] = useState<boolean>();
  const [isLoaded, setIsLoaded] = useState(false);
  // const menuItems = useMemo(() => mapRoutesToMenuItems(routes), [routes]);
  const menuItems = useMemo(() => {
    return mapRoutesToMenuItems(routes) as unknown as RouteType[];
  }, [routes]);

  const pathname = usePathname();
  const { breakpoint } = useResize();

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleCollapse = useCallback((value: boolean) => {
    setCollapsed(value);
  }, []);

  // const [theme, setTheme] = useState<MenuItem>("dark");
  // const changeTheme = (value: boolean) => {
  //   setTheme(value ? "dark" : "light");
  // };
  return (
    <Layout className={`layout-container  ${breakpoint} ${isLoaded ? "fade-in" : ""}`} hasSider={true}>
      {/* Siderbar */}
      <SiderBar menuItems={menuItems} collapsed={!!collapsed} onCollapse={handleCollapse} />
      <Layout className='inner-layout'>
        {/* Header */}
        <HeaderCustom collapsed={!!collapsed} setCollapsed={setCollapsed} pathname={pathname} />
        {/*  */}
        <Content className='content-area'>
          {/* <Switch
              checked={theme === "dark"}
              onChange={changeTheme}
              checkedChildren='Dark'
              unCheckedChildren='Light'
            /> */}
          {/* Content Container */}
          <div className='content-container'>{children}</div>
        </Content>
        {/* Footer */}
        {/* <FooterCustom /> */}
      </Layout>
    </Layout>
  );
};

export default LayoutCustom;
