import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";
import { cn } from "@/lib/cn";

/**
 * 本文テキスト。font-size と line-height を独立した軸として持つ。
 *
 * NOTE: size の名前は Tailwind 標準のスケールと値がずれている
 * （Tailwind の text-lg は 18px、text-base は 16px）。
 * 標準クラスに寄せると意図と違うサイズになるので px を明示している。
 * sm の 13px は標準スケールにそもそも存在しない。
 *
 * line-height も同じ理由で px 指定。Tailwind の leading-* は spacing
 * スケール（0.25rem 刻み）由来なので 22px を素直に書けない。
 * text-* は Tailwind では line-height も一緒に設定するが、lh が
 * 必ず後ろに出力されるため上書きされる。
 */
export const textVariants = cva("", {
  variants: {
    size: {
      lg: "text-[16px]",
      base: "text-[14px]",
      sm: "text-[13px]",
      xs: "text-[12px]",
    },
    lh: {
      "5": "leading-[20px]",
      "5.5": "leading-[22px]",
      "6": "leading-[24px]",
      "8": "leading-[32px]",
    },
  },
  defaultVariants: {
    size: "base",
    lh: "5.5",
  },
});

/** 文章を入れる想定のインライン／ブロック要素だけを許可する */
type TextElement = "p" | "span" | "div" | "label" | "strong" | "em" | "small";

export type TextProps = React.ComponentProps<"p"> &
  VariantProps<typeof textVariants> & {
    /** 出力する要素。既定は span */
    as?: TextElement;
  };

export function Text({ as = "span", className, size, lh, ...props }: TextProps) {
  // ユニオンのままだと JSX が props を解決できないので ElementType に寄せる。
  // 許可する要素は TextElement 側で絞っている。
  const Component = as as React.ElementType;

  return (
    <Component
      data-slot="text"
      className={cn(textVariants({ size, lh }), className)}
      {...props}
    />
  );
}
