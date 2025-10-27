import { ReactNode } from 'react';

interface ChildrenProps {
  children: ReactNode;
}

type Status = 'pending' | 'fulfilled' | 'failed' | 'successful';

interface ResponseType<T> {
  status: boolean | string;
  message: string;
  success?: boolean;
  code?: '00' | '01' | '02';
  data: T;
}
interface LegacyResponseType<T> {
  status: boolean | string;
  message: string;
  code?: '00' | '01' | '02';
  data: T;
}
interface ErrorMsg {
  field: string;
  error: string;
}
interface ErrorData {
  error: string;
  message: ErrorMsg[];
  statusCode: number;
}

interface DataPaginationInfo {
  total: number;
  pages: number;
  current_page: number;
  has_next: boolean;
  has_previous: boolean;
}

export type {
  ChildrenProps,
  DataPaginationInfo,
  ErrorData,
  ResponseType,
  Status,
  LegacyResponseType,
};
