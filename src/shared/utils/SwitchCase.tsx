import { ReactNode } from "react";

type SwitchCases<K extends PropertyKey> = Record<K, ReactNode>;

type Props<K extends PropertyKey> = {
   value?: K | null;
   cases: SwitchCases<K>;
   defaultCase?: ReactNode;
};

export function SwitchCase<K extends PropertyKey>({ value, cases, defaultCase = null }: Props<K>) {
   if (value == null) return defaultCase;
   return cases[value] ?? defaultCase;
}
