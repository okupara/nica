import { Button } from "./_components/button";
import { Specimen } from "../_components/specimen";

/**
 * ボタンの見た目を探索するためのページ。
 * 見た目の調整は _components/button.tsx の buttonVariants 側で行う。
 */
export default function ButtonExplorePage() {
  return (
    <main className="min-h-full bg-gray-iron-25 px-8 py-12">
      <div className="mx-auto flex max-w-4xl flex-col gap-8">
        <header className="flex flex-col gap-2">
          <h1 className="font-semibold text-2xl text-gray-iron-950 tracking-tight">
            Button exploration
          </h1>
          <p className="text-gray-iron-600 text-sm">
            figma-colors.css のプリミティブトークンだけで組んだ見た目の叩き台。
            バリエーションは cva で定義している。
          </p>
        </header>

        <Specimen label="Variants" hint="size: md">
          <Button variant="solid">Solid</Button>
          <Button variant="primary">Primary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="subtle">Subtle</Button>
          <Button variant="soft">Soft</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
        </Specimen>

        <Specimen label="Sizes" hint="md / lg">
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </Specimen>

        <Specimen
          label="Subtle (Figma)"
          hint="node 46:17 / 90x33・radius 10px・下方向の inset shadow"
        >
          <Button variant="subtle">Live Preview</Button>
        </Specimen>

        <Specimen label="States" hint="disabled は opacity-40、focus は Tab で確認">
          <Button disabled>Disabled</Button>
          <Button variant="outline" disabled>
            Disabled
          </Button>
          <Button className="bg-gray-iron-800">Hover (固定)</Button>
          <Button variant="primary" className="bg-orange-600">
            Hover (固定)
          </Button>
        </Specimen>

        <Specimen
          label="Double border"
          hint="ring prop: coss.com/ui と同じ ::after を -inset で押し出す手法"
        >
          <Button variant="outline" ring>
            ::after ring
          </Button>
          <Button
            variant="outline"
            className="outline outline-gray-iron-200 outline-offset-4"
          >
            outline-offset
          </Button>
        </Specimen>

        <Specimen
          label="className override"
          hint="tailwind-merge が競合クラスを解決するので後勝ちで上書きできる"
        >
          <Button className="rounded-full">rounded-full</Button>
          <Button className="h-14 px-8 text-base">サイズ上書き</Button>
          <Button variant="primary" className="bg-yellow-400 text-gray-iron-950 hover:bg-yellow-500">
            配色上書き
          </Button>
          <Button className="border border-gray-iron-950 inset-shadow-[0_1px_--theme(--color-white/28%)] h-10">内側ハイライト</Button>
        </Specimen>

        <Specimen label="On dark" hint="onDark prop: compoundVariants で配色を差し替え">
          <div className="flex w-full flex-wrap items-center gap-4 rounded-lg bg-gray-iron-950 p-6">
            <Button onDark>Solid</Button>
            <Button onDark variant="primary">
              Primary
            </Button>
            <Button onDark variant="outline">
              Outline
            </Button>
            <Button onDark variant="soft">
              Soft
            </Button>
            <Button onDark variant="ghost">
              Ghost
            </Button>
            <Button onDark variant="link">
              Link
            </Button>
          </div>
        </Specimen>
      </div>
    </main>
  );
}
