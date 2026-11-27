import { Button } from "antd";
import { useSelector } from "react-redux";
import { RootState } from "@stores/*";
import { Icon } from "@components/common/icons";
import { useResize } from "@hooks/*";

import "./index.scss";
import DynamicBreadcrumb from "@components/breadcrumb";

type HeaderCustomProps = {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  theme?: "light" | "dark";
  pathname: string;
};

const HeaderCustom = ({ collapsed, setCollapsed, pathname }: HeaderCustomProps) => {
  const firstName = useSelector((state: RootState) => state.auth.profile?.firstName || "Undefined");
  const { breakpoint } = useResize();

  const hasPathname = pathname.split("/").filter((part) => part).length;

  // console.log("collapsed header", collapsed);
  // console.log("hasPathname", hasPathname);

  return (
    <header className={`${breakpoint} wp-padding`}>
      <div className='top-header'>
        <div className='flex items-center justify-center space-x-2'>
          {breakpoint === "small-outer" ? (
            <Button
              type='text'
              icon={
                <Icon
                  alt=''
                  width={29}
                  height={22}
                  src={collapsed ? "/assets/icon/Vector.svg" : "/assets/icon/clarity_backup-line (1).svg"}
                  className='icon'
                />
              }
              onClick={() => setCollapsed(!collapsed)}
              className='CollapseButton'
            />
          ) : hasPathname < 2 ? (
            <div className='user'>
              <p className='hello-user'>Hello, {firstName} 👋</p>
              <p>Here’s their current status for today</p>
            </div>
          ) : (
            <DynamicBreadcrumb className='breadcrumb' />
          )}

          {breakpoint === "small-outer" && (
            <Button
              type='text'
              icon={
                <Icon
                  alt=''
                  width={29}
                  height={22}
                  src={collapsed ? "/assets/icon/Vector.svg" : "/assets/icon/clarity_backup-line (1).svg"}
                  className='icon'
                />
              }
              onClick={() => setCollapsed(!collapsed)}
              className='CollapseButton'
            />
          )}

          {breakpoint !== "small-outer" && hasPathname < 2 && (
            <div className='user'>
              <p className='hello-user'>Hello, {firstName} 👋</p>
              <p>Here’s their current status for today</p>
            </div>
          )}
        </div>
        <div className='flex items-center space-x-2 '>
          <Button
            type='text'
            icon={<Icon alt='' width={36} height={35} src={"/assets/icon/icon_User_Circle.svg"} className='icon' />}
            href={`/`}
            className='CollapseButton'
          />
        </div>
      </div>
      <hr className='border-b border-b-gray mt-3 mb-4' />
    </header>
  );
};

export default HeaderCustom;
