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
 * lh 側は leading-5 / leading-5.5 / leading-6 / leading-8 でも同じ値になるが
 * （Tailwind v4 の spacing スケールは小数倍を受け付ける）、size が px 固定で
 * ある以上、行間だけ spacing 由来にすると --spacing の変更で崩れる。
 * 2つの軸の値の出どころを揃えるために px で書いている。
 *
 * size と lh は競合しない。arbitrary な text-[Npx] は font-size しか吐かず
 * （text-sm のような名前付きクラスと違い line-height を持たない）、
 * クラスの出力順も tailwind-merge も、ここでは何も解決していない。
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
    lh: "6",
  },
});

/** 文章を入れる想定のインライン／ブロック要素だけを許可する */
type TextElement = "p" | "span" | "div" | "label" | "strong" | "em" | "small";

type TextOwnProps<E extends TextElement> = VariantProps<typeof textVariants> & {
  /** 出力する要素。既定は span */
  as?: E;
  className?: string;
  children?: React.ReactNode;
};

/**
 * as に渡した要素の属性と ref がそのまま使える。
 * as="label" なら htmlFor が通り、ref は HTMLLabelElement に推論される。
 */
export type TextProps<E extends TextElement = "span"> = TextOwnProps<E> &
  Omit<React.ComponentPropsWithRef<E>, keyof TextOwnProps<E>>;

export function Text<E extends TextElement = "span">({
  as,
  className,
  size,
  lh,
  ...props
}: TextProps<E>) {
  // E は TextElement に縛ってあるので、ここで受け取れる要素は限られている。
  // ジェネリクスのまま JSX に渡すと props を解決できないので ElementType に寄せる。
  const Component = (as ?? "span") as React.ElementType;

  return (
    <Component
      data-slot="text"
      className={cn(textVariants({ size, lh }), className)}
      {...props}
    />
  );
}
