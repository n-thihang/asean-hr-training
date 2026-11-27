"use client";
import { Button, ConfigProvider, Layout, Menu } from "antd";
import { useState } from "react";
import {} from "antd/lib/menu/";
import { usePathname } from "next/navigation";
import { Icon } from "@components/common/icons";
import { useResize } from "@hooks/*";
import "./index.scss";
import { RouteType } from "@/types/common";
import MenuSub from "./component/MenuSub";

const { Sider } = Layout;

type SiderBarProps = {
  menuItems: RouteType[];
  collapsed: boolean;
  onCollapse: (collapsed: boolean) => void;
};

const SiderBar = ({ menuItems, collapsed, onCollapse }: SiderBarProps) => {
  const pathname = usePathname();
  const [openKeys, setOpenKeys] = useState<string[]>([]);
  const { breakpoint } = useResize();

  const handleOpenChange = (keys: string[]) => {
    setOpenKeys(keys.length ? [keys.pop() as string] : []);
  };

  const siderClassName = `sider-light ${breakpoint} ${collapsed ? "collapsed" : "expanded"}`;

  // console.log("breakpoint", breakpoint);
  // console.log("collapsed", collapsed);
  // console.log("breakpoint !== ", breakpoint !== "small-outer");

  return (
    <ConfigProvider>
      {breakpoint !== "small-outer" ? (
        <Sider
          trigger={null}
          collapsible
          collapsed={collapsed}
          onCollapse={onCollapse}
          breakpoint={"lg"}
          collapsedWidth={0}
          className={siderClassName}
        >
          <div className='logo-container'>
            <Button href='/' type='link' size='large' className={` ${collapsed ? "collapsed" : "expanded"}`}>
              <Icon
                alt=''
                height={collapsed ? 70 : 39}
                width={collapsed ? 70 : 205}
                src={collapsed ? "/Favicon-PSN.png" : "/logo-pasona.png"}
              />
            </Button>
            <Button
              type='text'
              icon={
                <Icon
                  alt=''
                  width={30}
                  height={30}
                  src={collapsed ? "/assets/icon/Vector.svg" : "/assets/icon/clarity_backup-line (1).svg"}
                  className='icon'
                />
              }
              onClick={() => onCollapse(!collapsed)}
              className='CollapseButton'
            />
          </div>
          <MenuSub menuItems={menuItems} collapsed={collapsed} />
        </Sider>
      ) : (
        <div className={`sider-light-small ${collapsed ? "collapsed" : "expanded"}`}>
          <Button href='/' type='link' size='large' className={`logo-button ${collapsed ? "collapsed" : "expanded"}`}>
            <Icon alt='' height={120} width={236} src='/logo-pasona.png' />
          </Button>
          {/* <Menu
            mode='inline'
            items={menuItems}
            selectedKeys={[pathname]}
            openKeys={openKeys}
            onOpenChange={handleOpenChange}
            className='small-menu text-xl flex flex-col gap-10'
          /> */}
        </div>
      )}
    </ConfigProvider>
  );
};
export default SiderBar;
