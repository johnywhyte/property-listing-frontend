"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { cn } from "@/lib/utils";
import { HTMLProps, memo, useEffect, useState } from "react";
import { useFormContext } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./form";

type Options =
  | {
      id: number | string;
      name: string;
    }
  | undefined;

interface FormSelectProps extends Omit<HTMLProps<HTMLSelectElement>, "ref"> {
  name: string;
  label: string;
  placeholder: string;
  defaultValue?: string;
  disabled?: boolean;
  options?: Options[];
  className?: string;
  loading?: boolean;
}

const FormSelect = ({
  label,
  name,
  placeholder,
  options,
  disabled,
  defaultValue,
  className,
  loading,
  ...rest
}: FormSelectProps) => {
  const { control, setValue } = useFormContext();
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [selectedValue, setSelectedValue] = useState(defaultValue); // State to hold selected value

  useEffect(() => {
    setSelectedValue(defaultValue); // Update selected value when defaultValue prop changes
  }, [defaultValue]);

  const handleChange = (val: string) => {
    setSelectedValue(val);
    setValue(name, val, { shouldDirty: true, shouldTouch: true });
  };

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel className="text-[0.813rem] font-normal">{label}</FormLabel>
          <Select
            // {...field}
            onValueChange={handleChange}
            value={field.value}
            disabled={disabled}
          >
            <FormControl>
              <SelectTrigger
                className={cn("data-[placeholder]:text-[#898989]", className)}
                loading={loading}
              >
                <SelectValue {...rest} {...field} placeholder={placeholder} />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              {options?.map((item, i) => (
                <SelectItem
                  key={`item-${i + 1}-${item?.id}`}
                  value={String(item?.id)}
                >
                  {item?.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};
export default memo(FormSelect);
