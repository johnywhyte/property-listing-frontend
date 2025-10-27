"use client";
import { HttpsIcon, VisibleIcon, VisibleOffIcon } from "@/icons";
import { cn } from "@/lib/utils";
import { CheckCheck, X } from "lucide-react";
import * as React from "react";
import { useState } from "react"; // Import useState hook

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  instantValidate?: boolean;
  isVerified?: boolean | null;
  hasProtocol?: boolean;
  icon?: React.ReactNode;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type,
      instantValidate,
      isVerified,
      hasProtocol,
      icon,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false);

    const togglePasswordVisibility = () => {
      setShowPassword((prevShowPassword) => !prevShowPassword);
    };

    return (
      <div className={cn("relative w-full")}>
        {hasProtocol && (
          <span className="absolute inset-y-0 left-2 flex items-center">
            <HttpsIcon />
          </span>
        )}
        {icon && (
          <span className="absolute inset-y-0 left-3 flex items-center text-gray-500">
            {icon} {/* <-- Render the passed icon here */}
          </span>
        )}
        <input
          type={showPassword ? "text" : type}
          className={cn(
            `flex h-[2.625rem] w-full text-ellipsis rounded-[5px] border border-input bg-[#F4F7FA] px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-xs placeholder:font-light placeholder:text-muted-foreground hover:border-black focus-visible:border-black focus-visible:bg-white focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50`,
            className,
            `${instantValidate && (isVerified ? "border-[#20A91D] hover:border-[#20A91D80]" : isVerified === false ? "border-[#EB001B] hover:border-[#EB001B80]" : "")}`,
            `${hasProtocol || icon ? "ps-[60px]" : ""}`
          )}
          ref={ref}
          {...props}
        />
        {type === "password" && (
          <button
            type="button"
            className="absolute inset-y-0 right-0 flex cursor-pointer items-center pr-3"
            onClick={togglePasswordVisibility}
          >
            <span className="material-icons">
              {showPassword ? <VisibleOffIcon /> : <VisibleIcon />}
            </span>
          </button>
        )}
        {instantValidate && (
          <button
            type="button"
            className="absolute inset-y-0 right-0 flex cursor-pointer items-center pr-3"
          >
            <span className="material-icons">
              {isVerified ? (
                <CheckCheck strokeWidth={1.25} size={20} color="#20A91D" />
              ) : isVerified === false ? (
                <X strokeWidth={1.25} size={20} color="#EB001B" />
              ) : null}
            </span>
          </button>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export { Input };
