import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export const isProduction = import.meta.env.MODE === "production";

export const cn = (...inputs: Array<ClassValue>): string => twMerge(clsx(inputs));
