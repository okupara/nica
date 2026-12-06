import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";
import { cn } from "@/lib/cn";

/**
 * 探索用のボタン。見た目の差分を cva の variants に集約する。
 *
 * NOTE: variants の定義順がそのままクラスの出力順になる。
 * link の px-0 を size の px-4 より後ろに出したいので size を先に置いている。
 * 最終的な競合解決は cn()（tailwind-merge）が行う。
 */
export const buttonVariants = cva(
  "[--btn-radius:10px] inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-(--btn-radius) font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-40",
  {
    variants: {
      size: {
        md: "h-8 px-3 text-sm",
        lg: "h-10 px-4 text-sm",
      },
      variant: {
        solid:
          "bg-gray-iron-950 text-gray-iron-25 hover:bg-gray-iron-800 focus-visible:outline-gray-iron-950",
        primary:
          "bg-orange-500 text-white hover:bg-orange-600 focus-visible:outline-orange-500",
        outline:
          "border border-gray-iron-300 bg-white text-gray-iron-900 hover:bg-gray-iron-50 focus-visible:outline-gray-iron-400",
        /**
         * Figma: node 46:17 (90x33 / text #242424 12px /
         * inset 0 -12px 12px rgba(220,220,220,.12))。
         *
         * ボーダーは GRADIENT_LINEAR。stops は #f5f5f5 -> #d9d9d9 で、
         * gradientTransform のスケールが 0.75294 なので CSS では終点を
         * 1 / 0.75294 = 132.8% に置くと Figma と同じ減衰になる。
         *
         * border-image は border-radius を無視するので、背景2枚重ねで描く。
         * 1枚目（面）を padding-box、2枚目（グラデーション）を border-box に
         * クリップし、border 自体は transparent にして下の層を透かしている。
         * hover は面の色だけ差し替えたいので --btn-surface を噛ませている。
         *
         * 高さ・余白・字送りを自前で持つ。variant は size より後ろに出力されるので
         * size の h-8 / px-3 / text-sm はこちらで上書きされる。
         */
        subtle:
          "[--btn-surface:#fff] h-auto border border-transparent bg-[linear-gradient(var(--btn-surface),var(--btn-surface)),linear-gradient(to_bottom,#f5f5f5_0%,#d9d9d9_132.8%)] bg-origin-border [background-clip:padding-box,border-box] px-2 py-2 font-normal text-gray-true-800 text-xs leading-[normal] shadow-[inset_0_-12px_12px_0_rgba(220,220,220,0.12)] hover:[--btn-surface:var(--gray-true-50)] focus-visible:outline-gray-true-200",
        soft: "bg-gray-iron-100 text-gray-iron-900 hover:bg-gray-iron-200 focus-visible:outline-gray-iron-400",
        ghost:
          "text-gray-iron-700 hover:bg-gray-iron-100 hover:text-gray-iron-950 focus-visible:outline-gray-iron-400",
        link: "px-0 text-gray-iron-900 underline underline-offset-4 hover:text-orange-600 focus-visible:outline-gray-iron-400",
      },
      /** ::after を -inset で押し出す二重ボーダー */
      ring: {
        true: "relative after:pointer-events-none after:absolute after:-inset-[5px] after:rounded-[calc(var(--btn-radius)+4px)] after:border after:border-gray-iron-200",
        false: "",
      },
      /** 暗い面の上に置くときの配色。compoundVariants で variant ごとに上書きする */
      onDark: {
        true: "",
        false: "",
      },
    },
    compoundVariants: [
      {
        onDark: true,
        variant: "solid",
        class:
          "bg-gray-iron-25 text-gray-iron-950 hover:bg-gray-iron-200 focus-visible:outline-gray-iron-25",
      },
      {
        onDark: true,
        variant: "outline",
        class:
          "border-gray-iron-700 bg-transparent text-gray-iron-100 hover:bg-gray-iron-800",
      },
      {
        onDark: true,
        variant: "ghost",
        class: "text-gray-iron-300 hover:bg-gray-iron-800 hover:text-gray-iron-25",
      },
      {
        onDark: true,
        variant: "soft",
        class: "bg-gray-iron-800 text-gray-iron-100 hover:bg-gray-iron-700",
      },
      {
        onDark: true,
        variant: "link",
        class: "text-gray-iron-100 hover:text-orange-400",
      },
    ],
    defaultVariants: {
      variant: "solid",
      size: "md",
      ring: false,
      onDark: false,
    },
  },
);

export type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants>;

export function Button({
  className,
  variant,
  size,
  ring,
  onDark,
  ...props
}: ButtonProps) {
  return (
    <button
      data-slot="button"
      className={cn(buttonVariants({ variant, size, ring, onDark }), className)}
      {...props}
    />
  );
}
