import { Specimen } from "../_components/specimen";
import { Text } from "./_components/text";

const SIZES = [
  { value: "lg", px: 16 },
  { value: "base", px: 14 },
  { value: "sm", px: 13 },
  { value: "xs", px: 12 },
] as const;

const LINE_HEIGHTS = [
  { value: "5", px: 20 },
  { value: "5.5", px: 22 },
  { value: "6", px: 24 },
  { value: "8", px: 32 },
] as const;

const SAMPLE =
  "請求書の内容を確認してください。Invoice #1024 / 2026-12-07 に発行されました。";

/**
 * Text の見た目を確認するためのページ。
 * 値の調整は _components/text.tsx の textVariants 側で行う。
 */
export default function TextExplorePage() {
  return (
    <main className="min-h-full bg-gray-iron-25 px-8 py-12">
      <div className="mx-auto flex max-w-4xl flex-col gap-8">
        <header className="flex flex-col gap-2">
          <h1 className="font-semibold text-2xl text-gray-iron-950 tracking-tight">
            Text exploration
          </h1>
          <Text size="base" lh="5.5" className="text-gray-iron-600">
            size と lh を独立した軸として持つ本文コンポーネント。
            既定は size=base（14px）/ lh=6（24px）。
          </Text>
        </header>

        <Specimen label="Size" hint="lh=6 で固定">
          <div className="flex w-full flex-col gap-4">
            {SIZES.map(({ value, px }) => (
              <div key={value} className="flex flex-col gap-1">
                <span className="font-mono text-gray-iron-500 text-xs">
                  size=&quot;{value}&quot; / {px}px
                </span>
                <Text size={value}>{SAMPLE}</Text>
              </div>
            ))}
          </div>
        </Specimen>

        <Specimen label="Line height" hint="size=base で固定・背景で行の高さを可視化">
          <div className="flex w-full flex-col gap-4">
            {LINE_HEIGHTS.map(({ value, px }) => (
              <div key={value} className="flex flex-col gap-1">
                <span className="font-mono text-gray-iron-500 text-xs">
                  lh=&quot;{value}&quot; / {px}px
                </span>
                <Text
                  lh={value}
                  className="max-w-md [&>span]:bg-orange-100"
                >
                  <span>
                    行の高さを確認するための長めのサンプルです。折り返した
                    ときの行間が変わることを確認できます。
                  </span>
                </Text>
              </div>
            ))}
          </div>
        </Specimen>

        <Specimen label="Size × line height" hint="全組み合わせ">
          <div className="w-full overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr>
                  <th className="border-gray-iron-200 border-b p-2 font-mono font-normal text-gray-iron-500 text-xs">
                    size \ lh
                  </th>
                  {LINE_HEIGHTS.map(({ value }) => (
                    <th
                      key={value}
                      className="border-gray-iron-200 border-b p-2 font-mono font-normal text-gray-iron-500 text-xs"
                    >
                      {value}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SIZES.map(({ value: size }) => (
                  <tr key={size}>
                    <th className="border-gray-iron-100 border-b p-2 font-mono font-normal text-gray-iron-500 text-xs">
                      {size}
                    </th>
                    {LINE_HEIGHTS.map(({ value: lh }) => (
                      <td
                        key={lh}
                        className="border-gray-iron-100 border-b p-2 align-top"
                      >
                        <Text size={size} lh={lh} className="block w-40">
                          テキストの行間と文字サイズ
                        </Text>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Specimen>

        <Specimen label="as" hint="span / p / label / strong などに差し替えられる">
          <div className="flex w-full flex-col gap-2">
            <Text>as 省略時は span</Text>
            <Text as="p">as=&quot;p&quot;</Text>
            <Text as="label">as=&quot;label&quot;</Text>
            <Text as="strong" className="font-semibold">
              as=&quot;strong&quot;
            </Text>
          </div>
        </Specimen>

        <Specimen
          label="className override"
          hint="tailwind-merge が競合クラスを解決するので後勝ちで上書きできる"
        >
          <div className="flex w-full flex-col gap-2">
            <Text className="text-gray-iron-500">色の上書き</Text>
            <Text className="font-semibold">太さの上書き</Text>
            <Text size="lg" className="text-[20px] leading-[28px]">
              サイズと行間の上書き
            </Text>
          </div>
        </Specimen>
      </div>
    </main>
  );
}
