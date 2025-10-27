/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */

import { ErrorData } from "@src/types/base";
// import { DataType } from "@src/types/kyc";
// import { ProviderBalance, TransformedData } from "@src/types/providers";
import { clsx, type ClassValue } from "clsx";
import { Dispatch, SetStateAction } from "react";
import { DateRange } from "react-day-picker";
import { toast } from "sonner";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const getInitials = (name: string): string => {
  const [first, second = ""] = name.split(" ");

  return (first + second).toUpperCase();
};

const formatNumberWithCommas = (number: number) => {
  return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

const formatStringWithCommas = (number: string) => {
  return number.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

const copyToClipboard = async (text: string): Promise<void> => {
  // Create a temporary element to hold the text
  const el: HTMLTextAreaElement = document.createElement("textarea");
  el.value = text;
  el.setAttribute("readonly", "");
  el.style.position = "absolute";
  el.style.left = "-9999px";

  // Append the temporary element to the DOM
  document.body.appendChild(el);

  try {
    // Use the modern Clipboard API to copy the text
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(text);
      toast.success("Copied");
    } else {
      // Fallback for browsers that do not support the Clipboard API
      throw new Error("Clipboard API not supported");
    }
  } catch (error) {
    // Display an error toast
    toast.error("Failed to copy text: ", {
      description: JSON.stringify(error),
    });
  } finally {
    // Remove the temporary element from the DOM
    if (el.parentNode) {
      el.parentNode.removeChild(el);
    }
  }
};

const validatePassword = (value: string) => {
  const passwordRegex = /^(?=.*[0-9])(?=.*[A-Za-z])[A-Za-z\d]+$/;
  return passwordRegex.test(value);
};

const trimAndAppendEllipsis = (input: string): string => {
  if (input.length <= 20) {
    return input;
  }
  return `${input.slice(0, 20)}...`;
};
const formatCurrency = (amount: number, decimal?: boolean) => {
  if (isNaN(amount)) {
    return "";
  }
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: decimal ? 0 : undefined,
  }).format(amount);
};
const userAgentData = () => {
  const { userAgent, platform } = navigator;
  let browserName;

  switch (true) {
    case /Firefox/i.test(userAgent):
      browserName = "Mozilla Firefox";
      break;
    case /Opera|OPR/i.test(userAgent):
      browserName = "Opera";
      break;
    case /Trident/i.test(userAgent):
      browserName = "Microsoft Internet Explorer";
      break;
    case /Edge/i.test(userAgent):
      browserName = "Microsoft Edge";
      break;
    case /Chrome/i.test(userAgent):
      browserName = "Google Chrome";
      break;
    case /Safari/i.test(userAgent):
      browserName = "Apple Safari";
      break;
    default:
      browserName = "Unknown";
  }
  return `${browserName} (${platform})`;
};
const unicodeFlagToHTML = (flagUnicode: string) => {
  // Split the Unicode string into individual code points
  const codePoints = flagUnicode
    .split(" ")
    .map((unicode) => parseInt(unicode.substring(2), 16));

  // Convert code points to characters
  const flagCharacters = codePoints.map((codePoint) =>
    String.fromCodePoint(codePoint)
  );

  // Join characters into a string
  const flag = flagCharacters.join("");

  return flag;
};
const handleErrorResponse = (error: any) => {
  if (error?.data?.dev_error?.message) {
    return toast.error("Error", {
      description: error.data.dev_error.message,
      duration: 5000,
    });
  }
  if (typeof error?.data?.data === "object") {
    const { data } = error.data as ErrorData;
    const msg = data?.map((m, index) => `${index + 1}. ${m.error}`).join("\n");
    return toast.error("Error", {
      description: removeHyphens(msg ?? ""),
      duration: 5000,
    });
  }
  if (typeof error?.data?.message === "object") {
    const { message } = error.data as ErrorData;
    const msg = message
      .map((m, index) => `${index + 1}. ${m.error}`)
      .join("\n");
    return toast.error("Error", {
      description: removeHyphens(msg ?? ""),
      duration: 5000,
    });
  }
  if (typeof error?.data?.message === "string") {
    return toast.error("Error", { description: error.data.message });
  }
  if (error?.message) {
    return toast.error("Error", { description: error.message });
  }
  if (error?.error) {
    return toast.error("Error", {
      description: error.error,
    });
  }
  if (typeof error === "string") {
    return toast.error("Error", { description: error });
  }
  return toast.error("Error", { description: "Something went wrong!" });
};

const getSection = (data?: DataType) => data?.kyc_section_status?.section;

const getSectionStatus = (data?: DataType) => data?.kyc_section_status?.status;

const calculateMinimumBirthYear = () => {
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth() + 1; // Month is zero-indexed

  const minimumBirthYear = currentYear - 18;

  // Check if the current month and day have passed the birthdate for the required age
  if (
    currentMonth < 12 ||
    (currentMonth === 12 && currentDate.getDate() < 31)
  ) {
    return minimumBirthYear + 1;
  }

  return minimumBirthYear;
};

const getRandomValidDayInYear = () => {
  const year = calculateMinimumBirthYear();
  const randomMonth = Math.floor(Math.random() * 12) + 1; // Random month from 1 to 12
  const daysInMonth = new Date(year, randomMonth, 0).getDate(); // Get the number of days in the random month
  const randomDay = Math.floor(Math.random() * daysInMonth) + 1; // Random day from 1 to daysInMonth
  return new Date(year, randomMonth - 1, randomDay); // Create a Date object with the random month and day
};

const exportToCSV = (dataArr: any[], sheetName: string) => {
  if (!dataArr || dataArr.length === 0) {
    toast.error("Error", {
      description: "Cannot export an empty data record!",
    });
    return;
  }

  // Extract and format headers
  const headers = Object.keys(dataArr[0]).map(
    (header) => header.charAt(0).toUpperCase() + header.slice(1)
  );

  // Initialize CSV content with headers
  const csvRows = [headers.join(",")];

  // Add rows
  dataArr.forEach((item) => {
    const values = Object.values(item).map(
      (value) => `"${String(value).replace(/"/g, '""')}"`
    );
    csvRows.push(values.join(","));
  });

  // Create CSV content
  const csvContent = csvRows.join("\n");

  // Create Blob and download link
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const objUrl = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = objUrl;
  link.download = `${sheetName}-transactions.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(objUrl);
};

// Define the type for the data object

// Function to transform keys
const transformKey = (key: string) => {
  const transformedKey = key
    .replace(/_/g, " ") // Replace underscores with spaces
    .replace(/\b\w/g, (char) => char.toUpperCase()); // Capitalize first letter of each word
  return transformedKey;
};

const removeHyphens = (str: string): string => {
  return str.replace(/[_-]/g, " ");
};

const handleDateReset = (
  setRange: Dispatch<SetStateAction<DateRange | undefined>>,
  setDate: Dispatch<
    SetStateAction<{
      start_date?: string | undefined;
      end_date?: string | undefined;
    }>
  >,
  initialRange: DateRange
) => {
  setRange(initialRange);
  setDate({
    start_date: initialRange.from && undefined,
    end_date: initialRange.to && undefined,
  });
};
const transformProviderBalance = (data?: ProviderBalance): TransformedData => {
  const result: TransformedData = {};

  data?.settings.forEach(({ service, network, providers }) => {
    // Ensure service exists in result
    if (!result[service]) {
      result[service] = {};
    }

    // Ensure network exists under the service
    if (!result[service]![network]) {
      result[service]![network] = {
        providers: [],
      };
    }

    providers.forEach((provider) => {
      if (provider) {
        const { id, provider: providerName, tag, status } = provider;

        // Push provider data
        result[service]![network]!.providers.push({
          id,
          provider: providerName,
          tag,
          status,
          network,
          service,
        });
      }
    });
  });

  return result;
};

function trimObjectValues<T extends Record<string, string | undefined>>(
  obj: T
): T {
  const trimmed = {} as T;
  for (const key in obj) {
    const value = obj[key];
    trimmed[key] = (
      typeof value === "string" ? value.trim() : value
    ) as T[typeof key];
  }
  return trimmed;
}

const safeJsonParse = (value: any): any => {
  if (typeof value !== "string") {
    return value; // It's already an object, array, or primitive.
  }
  try {
    let parsed = JSON.parse(value);
    // If the result of the first parse is still a string, it might be double-stringified.
    if (typeof parsed === "string") {
      parsed = JSON.parse(parsed);
    }
    return parsed;
  } catch (e) {
    return value; // Return the original string if it's not valid JSON.
  }
};

export {
  safeJsonParse,
  calculateMinimumBirthYear,
  cn,
  copyToClipboard,
  exportToCSV,
  formatCurrency,
  formatNumberWithCommas,
  formatStringWithCommas,
  getInitials,
  getRandomValidDayInYear,
  getSection,
  getSectionStatus,
  handleDateReset,
  handleErrorResponse,
  removeHyphens,
  transformKey,
  transformProviderBalance,
  trimAndAppendEllipsis,
  trimObjectValues,
  unicodeFlagToHTML,
  userAgentData,
  validatePassword,
};
