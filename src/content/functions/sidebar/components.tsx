import type { JSX } from "solid-js";
import { backgroundColorClass } from "@content/utils/color";
import { fontSizeClass } from "@content/utils/fontSize";
import { translate } from "@content/i18n";

interface CreateSidebarButtonOptions {
    id: string;
    svg: () => JSX.Element;
    onclick: (e?: Event) => void;
    url: string | (() => string);
}

/**
 * サイドバー用のボタンコンポーネントを作成します。
 * @param options ボタンのオプション
 * @returns サイドバーボタンの JSX 要素
 */
export function createSidebarButton(options: CreateSidebarButtonOptions): () => JSX.Element {
    const { id, svg, onclick, url } = options;
    const rawHref = url;
    const href = typeof rawHref === "function" ? rawHref() : rawHref;

    return () => (
        <a
            id={`TUICSidebar_${id}`}
            href={href}
            role="link"
            tabindex="0"
            class="twcss-flex flex flex-col grow items-start py-[4px] w-full outline-none cursor-pointer TUICOriginalContent TUICSidebarButton"
            data-tuic-hide="false"
            onClick={onclick}
            onKeyDown={(e: KeyboardEvent) => {
                if (e.key === "Enter") {
                    e.preventDefault();
                    onclick();
                }
            }}
        >
            <div
                class={`twcss-flex rounded-full max-w-full items-center flex-row justify-center ${
                    fontSizeClass("p-[11px]", "p-[11px]", "p-[12px]", "p-[13px]", "p-[14px]")
                } duration-[0.2s] transition-bgcolor-shadow`}
            >
                <div class="twcss-flex">
                    <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        class={`inline-block fill-current max-w-full relative select-none align-text-bottom ${
                            backgroundColorClass("text-tw-dark-text", "text-tw-darkblue-text", "text-tw-light-text")
                        } h-[1.75rem] w-[1.75rem]`}
                    >
                        <g>{svg()}</g>
                    </svg>
                </div>
                <div
                    dir="ltr"
                    class={`twcss-text-explicit max-w-full overflow-hidden text-ellipsis whitespace-nowrap text-align-inherit wrap-break-word font-tw ${fontSizeClass(
                        "text-[18px] leading-[22px]",
                        "text-[19px] leading-[23px]",
                        "text-[20px] leading-[24px]",
                        "text-[22px] leading-[26px]",
                        "text-[24px] leading-[29px]",
                    )} font-normal shrink ${fontSizeClass(
                        "mr-[14px] ml-[18px]",
                        "mr-[15px] ml-[19px]",
                        "mr-[16px] ml-[20px]",
                        "mr-[18px] ml-[22px]",
                        "mr-[19px] ml-[24px]",
                    )} min-w-[0px] ${backgroundColorClass("text-tw-dark-text", "text-tw-darkblue-text", "text-tw-light-text")}`}
                >
                    <span class="twcss-text-inherit min-w-[0px] text-align-inherit wrap-break-word font-tw">
                        {translate("sidebarButtons-" + id)}
                    </span>
                </div>
            </div>
        </a>
    );
}
