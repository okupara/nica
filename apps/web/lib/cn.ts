import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * 条件付きクラスの結合と、Tailwind の競合クラスの解決をまとめて行う。
 * 後から渡したクラスが勝つので、呼び出し側からの上書きができる。
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
