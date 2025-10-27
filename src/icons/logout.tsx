import React from "react";

type Props = {
  className?: string;
  width?: string;
  height?: string;
};

function Logout({ className, width, height }: Props) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 20 21"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12.5 15.1876C12.4383 16.731 11.1525 18.041 9.43 17.9993C9.02917 17.9893 8.53333 17.8493 7.5425 17.5701C5.15833 16.8976 3.08833 15.7668 2.59167 13.2343C2.5 12.7701 2.5 12.246 2.5 11.1976V9.80263C2.5 8.75513 2.5 8.23097 2.59167 7.76513C3.08833 5.23347 5.15833 4.10263 7.5425 3.43013C8.53417 3.15097 9.02917 3.01097 9.43 3.00097C11.1525 2.9593 12.4383 4.2693 12.5 5.81263M17.5 10.5001H8.33333M17.5 10.5001C17.5 9.9168 15.8383 8.8268 15.4167 8.4168M17.5 10.5001C17.5 11.0835 15.8383 12.1735 15.4167 12.5835"
        stroke="#FF0000"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default Logout;
