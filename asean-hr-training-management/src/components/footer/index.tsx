import { Layout } from "antd";
import React from "react";
import { useResize } from "@hooks/*";
import "./index.scss";

const { Footer } = Layout;

// type FooterCustomProps = {};

const FooterCustom = () => {
  const currentYear = new Date().getFullYear();
  const { breakpoint } = useResize();

  return (
    <Footer className={`${breakpoint}`}>
      <p>Powered by {currentYear} PASONA Inc.</p>
      <p>Copyright© {currentYear} PASONA Inc.</p>
    </Footer>
  );
};

export default FooterCustom;
