import { Info } from "lucide-react";
import { ChangeEvent, HTMLInputTypeAttribute, HTMLProps, memo } from "react";
import {
  ControllerRenderProps,
  FieldValues,
  useFormContext,
} from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./form";
import { Input } from "./input";

interface FormInputProps extends Omit<HTMLProps<HTMLInputElement>, "ref"> {
  name: string;
  label?: string;
  placeholder: string;
  type?: HTMLInputTypeAttribute;
  formatAsCurrency?: boolean;
  showIcon?: boolean;
  icon?: React.ReactNode;
}

const FormInput = ({
  label,
  name,
  placeholder,
  type,
  formatAsCurrency,
  showIcon,
  icon,
  ...rest
}: FormInputProps) => {
  const handleNumericInput = (e: ChangeEvent<HTMLInputElement>) => {
    if (formatAsCurrency) {
      const inputValue = e.target.value.trim();
      const formatted = handleNumericCurrencyFormat(inputValue);
      return formatted;
    } else {
      const inputValue = e.target.value.trim();
      const cleaned = inputValue.replace(/(?!^\+|\d)\D/g, "");
      return cleaned;
    }
  };

  const handleNumericCurrencyFormat = (value: string) => {
    const rawValue = value.replace(/[^\d.]/g, ""); // Allow digits and one decimal point
    const decimalIndex = rawValue.indexOf(".");

    if (decimalIndex !== -1) {
      // If there is a decimal point
      const integerPart = rawValue.slice(0, decimalIndex);
      let decimalPart = rawValue.slice(decimalIndex + 1, decimalIndex + 3); // Allow only two digits after the decimal point

      // Truncate decimal part if it exceeds two digits
      if (decimalPart.length > 2) {
        decimalPart = decimalPart.slice(0, 2);
      }

      const formattedValue = `${integerPart.replace(
        /\B(?=(\d{3})+(?!\d))/g,
        ","
      )}.${decimalPart}`;
      return formattedValue;
    } else {
      // If there is no decimal point
      const formattedValue = rawValue.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      return formattedValue;
    }
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement>,
    field: ControllerRenderProps<FieldValues, string>
  ) => {
    const value = type === "tel" ? handleNumericInput(e) : e.target.value;
    field.onChange(value);
  };

  const { control } = useFormContext();

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          {label && (
            <FormLabel className="flex items-center gap-2 text-[0.813rem] font-normal">
              {label}
              {showIcon && <Info className="mr-2" size={14} color="#DB4718" />}
            </FormLabel>
          )}
          <FormControl>
            <Input
              placeholder={placeholder}
              {...field}
              onChange={(e) => handleChange(e, field)}
              type={type}
              icon={icon}
              {...rest}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default memo(FormInput);
