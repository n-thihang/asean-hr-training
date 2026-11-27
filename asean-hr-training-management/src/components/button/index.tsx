"use client";
import { colors } from "@/text";
import React from "react";

type Props = {
  color?: string;
  title: string;
  type?: "button" | "submit" | "reset";
  iconStart?: React.ReactNode;
  iconEnd?: React.ReactNode;
  outline?: boolean;
  disable?: boolean;
  size?: "small" | "medium" | "large";
  onClick?: () => void;
  children?: React.ReactNode;
  className?: string;
};

const sizeClasses = {
  small: "px-3 py-2 text-sm font-medium",
  medium: "px-5 py-2.5 text-sm font-medium",
  large: "px-5 py-3 text-sm sm:text-base font-medium",
};

const Button = ({
  color = "red",
  title,
  type = "button",
  iconStart,
  iconEnd,
  outline = false,
  disable = false,
  size = "medium",
  onClick,
  children,
  className,
  ...props
}: Props) => {
  const buttonClasses = `
    inline-flex items-center rounded-md
    ${outline ? `border border-${color} bg-transparent text-${color}` : `${colors.active}`}
    ${sizeClasses[size]}
    ${disable ? "opacity-50 cursor-not-allowed" : ""}
    ${color} text-nowrap
    ${className}
  `;

  return (
    <button type={type} onClick={disable ? undefined : onClick} className={buttonClasses} disabled={disable} {...props}>
      {iconStart ? <div className='me-2'>{iconStart}</div> : null}
      <span className='btn-psn-content'>{title}</span>
      {iconEnd ? <div className='ms-2'>{iconEnd}</div> : null}
      {children}
    </button>
  );
};

export default Button;
