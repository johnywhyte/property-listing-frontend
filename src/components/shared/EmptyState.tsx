import { cn } from "@/lib/utils";
import Image from "next/image";
// import empty from 'public/empty.png';
import { HTMLAttributes } from "react";

interface EmptyStateProps {
  title?: string;
  subTitle?: string;
  className?: HTMLAttributes<HTMLDivElement>["className"];
}
const EmptyState = ({ title, subTitle, className }: EmptyStateProps) => {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-2 py-8",
        className
      )}
    >
      <Image
        width={150}
        height={150}
        src="/empty.png"
        alt="empty state"
        priority
      />
      <div className="-mt-10 w-full max-w-[300px]">
        <h4 className="m-auto text-center font-jakarta text-lg font-semibold">
          {title}
        </h4>
        <p className="m-auto text-center text-xs text-[#8F8F8F]">{subTitle}</p>
      </div>
    </div>
  );
};

export default EmptyState;
