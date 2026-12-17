import { createFilter, type FilterPattern } from "vite";
import type { NodePath, PluginObj, types, BabelFile, TransformOptions } from "@babel/core";

type BabelHub = NodePath["hub"] & { file?: BabelFile };

export interface SolidClassPluginOptions {
    /** クラス属性を変換するファイル */
    include?: FilterPattern;
    /** クラス変換から除外するファイル */
    exclude?: FilterPattern;
    /** クラストークンの正確な置換 */
    classMap?: Readonly<Record<string, string>>;
    /** classMap の後の各静的クラス値への追加の変換 */
    // transform?: (classValue: string, id: string) => string;
}

const getClassAttributeName = (node: types.JSXAttribute): string | undefined => {
    return typeof node.name.name === "string" ? node.name.name : undefined;
};

const getMemberPropertyName = (node: types.Node): string | undefined => {
    if (node.type !== "MemberExpression" && node.type !== "OptionalMemberExpression") return undefined;

    if (node.computed === true) {
        type Prop = typeof node.property & { value: string };
        return typeof (node.property as Prop).value === "string" ? (node.property as Prop).value : undefined;
    }
    type Prop = typeof node.property & { name: string };
    return typeof (node.property as Prop).name === "string" ? (node.property as Prop).name : undefined;
};

const createClassValueTransformer = (options: SolidClassPluginOptions) => {
    const classMap = options.classMap ?? {};

    return (classValue: string, id: string): string => {
        const mappedValue = classValue.replace(/\S+/g, (className) => {
            return Object.hasOwn(classMap, className) ? `${className} ${classMap[className]}` : className;
        });
        return /*options.transform ? options.transform(mappedValue, id) : */mappedValue;
    };
};

const rewriteClassValue = (
    node: types.Node,
    transform: (classValue: string) => string,
    seen = new Set<types.Node>(),
): void => {
    if (seen.has(node)) return;
    seen.add(node);

    if (node.type === "StringLiteral" && typeof node.value === "string") {
        node.value = transform(node.value);
        return;
    }

    if (node.type === "TemplateElement") {
        if (typeof node.value.raw === "string") node.value.raw = transform(node.value.raw);
        if (typeof node.value.cooked === "string") node.value.cooked = transform(node.value.cooked);
        return;
    }

    for (const [key, value] of Object.entries(node)) {
        // Babel メタデータはクラス式の一部ではないため、
        // 書き換えてはいけない文字列を含めることができます
        if (key === "loc" || key === "extra" || key === "leadingComments" || key === "innerComments" || key === "trailingComments") continue;
        if (typeof value === "object" && value !== null) {
            rewriteClassValue(value as types.Node, transform, seen);
        } else if (Array.isArray(value)) {
            for (const child of value) rewriteClassValue(child, transform, seen);
        }
    }
};

/**
 * Solid クラス プリセットによって使用される Babel プラグイン
 *
 * これは JSX がまだ利用可能な間に実行されるため、
 * Solid が生成した JavaScript の正規表現に依存せずに静的クラス値を変更できます
 * また、Solid コードの DOM 要素に直接割り当てられたクラス値も処理します
 */
export function solidClassBabelPlugin(_api: unknown, options: SolidClassPluginOptions = {}): PluginObj {
    const filter = createFilter(options.include ?? /\.[cm]?[jt]sx(?:$|\?)/i, options.exclude ?? /node_modules/);
    const transformClassValue = createClassValueTransformer(options);

    return {
        name: "solid-class",
        visitor: {
            // JSX の class / className
            JSXAttribute(path) {
                const id = (path.hub as BabelHub)?.file?.opts?.filename ?? "";
                if (!filter(id)) return;

                const attributeName = getClassAttributeName(path.node);
                if (attributeName !== "class" && attributeName !== "className") return;

                rewriteClassValue(path.node.value, (classValue) => transformClassValue(classValue, id));
            },
            // element.className = ...
            AssignmentExpression(path) {
                const id = (path.hub as BabelHub)?.file?.opts?.filename ?? "";
                if (!filter(id)) return;

                const propertyName = getMemberPropertyName(path.node.left);
                if (propertyName !== "class" && propertyName !== "className") return;

                rewriteClassValue(path.node.right, (classValue) => transformClassValue(classValue, id));
            },
        },
    };
}

/**
 * vite-plugin-solid の Babel プリセット
 *
 * `passPerPreset: true` を使用すると、このプリセットは vite-plugin-solid の
 * デフォルトのプリセットより前に実行され、引き続き JSX 属性を参照できます。
 */
export function solidClassBabelPreset(_api: unknown, options: SolidClassPluginOptions = {}) {
    return {
        plugins: [[solidClassBabelPlugin, options]],
    };
}

export const solidBabelOption: TransformOptions & { passPerPreset: boolean } = {
    passPerPreset: true,
    presets: [[solidClassBabelPreset, {
        // 例: { "class-before": "class-after" }
        classMap: {
            "twcss-text-explicit": "css-146c3p1 css-901oao",
            "twcss-text-inherit": "css-1jxf684 css-901oao css-16my406",
            "twcss-cover-hidden": "css-9pa8cd",
            "twcss-flex": "css-g5y9jx css-175oi2r",

            "flex-1": "r-13awgt0",
            block: "r-1adg3ll",
            "border-solid": "r-1phboty",
            "overflow-hidden": "r-1udh08x",
            "inline-block": "r-4qtqp9",
            flex: "r-6koalj",
            "overflow-visible": "r-bztko3",
            "m-[0px]": "r-crgep1",
            "webkit-box": "r-krxsd3",
            "rounded-full": "r-sdzlij",
            "p-[0px]": "r-t60dpp",
            "m-[-8px]": "r-xf4iuw",
            "inline-flex": "r-xoduu5",
            "p-[12px]": "r-xyw6el",
            "rounded-[4px]": "r-z2wwpe",

            "px-[12px]": "r-3o4zer",
            "py-[4px]": "r-cnw61z",
            "mx-auto": "r-f8sm7e",
            "px-[4px]": "r-n7gxbd",
            "px-[20px]": "r-u9wvl5",
            "py-[16px]": "r-w7s2jr",

            "ml-[12px]": "r-1cwvpvk",
            "mr-[10px]": "r-1l8l4mf",
            "mr-[20px]": "r-1rtiivn",
            "mr-[8px]": "r-1wron08",
            "pr-[12px]": "r-faml9v",

            "pointer-events-auto!": "r-105ug2t",
            "min-h-[22px]": "r-12sks89",
            "w-[18px]": "r-12ym1je",
            "leading-[24px]": "r-135wba7",
            "w-full": "r-13qz1uu",
            "text-tw-light-text2": "r-14j79pv",
            "font-normal": "r-16dba41",
            grow: "r-16y2uox",
            "justify-center": "r-1777fci",
            "text-tw-light-text": "r-18jsvk2",
            "flex-row": "r-18u37iz",
            "w-[20px]": "r-19wmn03",
            "w-[40px]": "r-1aockid",
            "items-center": "r-1awozwy",
            "text-[14px]": "r-1b43r93",
            "min-h-[24px]": "r-1ceczpf",
            "text-tw-accent-blue": "r-1cvl2hr",
            "leading-[16px]": "r-1cwl3u0",
            "left-[0px]": "r-1d2f490",
            "border-t-tw-light-border": "r-1dgieki",
            "border-t-solid": "r-1efd50x",
            "text-[11px]": "r-1gkfh8e",
            "justify-start": "r-1h0z5md",
            "items-start": "r-1habvwh",
            "h-[18px]": "r-1hjwoze",
            "text-[17px]": "r-1inkyih",
            "self-center": "r-1kihuf0",
            "cursor-pointer": "r-1loqt21",
            "basis-auto": "r-1mlwlqe",
            "text-tw-dark-text": "r-1nao33i",
            "bg-transparent": "r-1niwhzg",
            "outline-none": "r-1ny4l3l",
            "bottom-[0px]": "r-1p0dtai",
            "h-full": "r-1pi2tsx",
            "font-tw": "r-1tl8opc",
            "text-align-inherit": "r-1ttztb7",
            "text-ellipsis": "r-1udbk01",
            "top-1/2": "r-1v2oles",
            //"font-extrabold": "r-1vr29t4",
            shrink: "r-1wbh5a2",
            "justify-between": "r-1wtj0ep",
            "-z-1": "r-1wyyakw",
            fixed: "r-1xcajam",
            "h-[1.25em]": "r-1xvli5t",
            "max-w-[600px]": "r-1ye8kvj",
            "whitespace-nowrap": "r-3s2u2q",
            "z-0": "r-417010",
            "bg-cover": "r-4gszlv",
            "leading-[12px]": "r-56xrmm",
            "border-t-[1px]": "r-5kkj8d",
            "pointer-events-none!": "r-633pao",
            "transition-bgcolor-shadow": "r-6416eg",
            "box-orient-vertical": "r-8akbws",
            "top-[-2px]": "r-8jfcpp",
            "text-tw-red": "r-9l7dzd",
            "text-[15px]": "r-a023e6",
            "text-[20px]": "r-adyw6z",
            "transform-gpu": "r-agouwx",
            "backface-hidden": "r-aqfbo4",
            "font-bold": "r-b88u0q",
            "min-w-[0px]": "r-bcqeeo",
            relative: "r-bnwqim",
            "min-h-[20px]": "r-bt1l66",
            "w-[1.75rem]": "r-cnnz9e",
            "max-w-full": "r-dnmrzs",
            "flex-col": "r-eqz5dr",
            "h-[40px]": "r-eu3ka",
            "opacity-[0.5]": "r-icoktb",
            "top-[0px]": "r-ipm5af",
            "text-white": "r-jwli3a",
            "pb-[12px]": "r-kzbkwu",
            "bg-tw-accent-blue": "r-l5o3uw",
            "select-none": "r-lrvibr",
            "h-[1.75rem]": "r-lwhw9o",
            "align-text-bottom": "r-m6rgpd",
            "text-[13px]": "r-n6v787",
            "duration-[0.2s]": "r-o7ynqc",
            "items-end": "r-obd0qt",
            "opacity-[0]": "r-orgf3d",
            "font-inherit": "r-poiln3",
            "wrap-break-word": "r-qvutc0",
            "leading-[20px]": "r-rjixqe",
            "bg-no-repeat": "r-u6sd8q",
            absolute: "r-u8s1d",
            "text-tw-darkblue-text": "r-vlxjld",
            "bg-center": "r-vvn4in",
            "fill-current": "r-yyyyoo",
            "h-[20px]": "r-z80fyv",
            "right-[0px]": "r-zchlnj",

            "m-[4px]": "r-1064s9p",
            "min-h-[64px]": "r-adacv",
            "mx-[-11px]": "r-wxmri3",
            "rounded-[32px]": "r-nsiyw1",
            "border-2": "r-d045u9",
            "ml-[5px]": "r-wizibn",
            "w-[80%]": "r-6e0ovw",
            "cursor-inherit": "r-1ei5mc7",
            "ml-[11px]": "r-11yx9uu",
            "ml-[13px]": "r-1lhssrw",
            "ml-[14px]": "r-1ikyxcj",
            "min-h-[18px]": "r-hudz2g",
            "min-h-[19px]": "r-3vrnjh",
            "font-tw2": "r-37j5jr",
            "text-[18px]": "r-1i10wst",
            "leading-[18px]": "r-14yzgew",
            "leading-[19px]": "r-hjklzo",
            "leading-[22px]": "r-hbpseb",
            "transition-property-color": "r-clp7b1",
            "text-tw-dark-text2": "r-1bwzh9t",
            "text-tw-darkblue-text2": "r-115tad6",
            "w-[1.25em]": "r-1hdv0qi",
            "my-[2px]": "r-1xuzw63",
            "text-[12px]": "r-1enofrn",
            "text-[16px]": "r-ubezar",
            "leading-[14px]": "r-1f529hi",
            "leading-[15px]": "r-fxxt2n",
            "pr-[11px]": "r-t38ddu",
            "pr-[13px]": "r-vn1hr7",
            "pr-[14px]": "r-kpt88i",
            "p-[11px]": "r-q81ovl",
            "p-[13px]": "r-kq9wsh",
            "p-[14px]": "r-1slz7xr",
            "text-[19px]": "r-1b6yd1w",
            "text-[22px]": "r-evnaw",
            "text-[24px]": "r-1x35g6",
            "leading-[23px]": "r-7ptqe7",
            "leading-[26px]": "r-eaezby",
            "leading-[29px]": "r-1h1c4di",
            "mr-[14px]": "r-b8s2zf",
            "mr-[15px]": "r-9p5ork",
            "mr-[16px]": "r-1prj4y5",
            "mr-[18px]": "r-i0ley5",
            "mr-[19px]": "r-ikuq2u",
            "ml-[18px]": "r-fv9tdh",
            "ml-[19px]": "r-egpt5t",
            "ml-[20px]": "r-uhwcr3",
            "ml-[22px]": "r-k1rd3f",
            "ml-[24px]": "r-1ck5maq",
            "h-[1.5em]": "r-50lct3",
            "w-[1.5em]": "r-1srniue",
            "border-t-tw-dark-border": "r-2sztyj",
            "border-t-tw-darkblue-border": "r-1kfrmmb",
            "py-[14px]": "r-1ml3abn",
            "py-[15px]": "r-1d7mnkm",
            "py-[18px]": "r-1la3zjv",
            "py-[19px]": "r-lgtrmy",
            "gap-[2px]": "r-z5qs1h",
            "px-[11px]": "r-1m1l54l",
            "px-[13px]": "r-u4gi5m",
            "px-[14px]": "r-gu64tb",
            "pt-[11px]": "r-1b3ntt7",
            "pt-[12px]": "r-ttdzmv",
            "pt-[13px]": "r-19urhcx",
            "pt-[14px]": "r-5t7p9m",
            "pb-[11px]": "r-1t982j2",
            "pb-[13px]": "r-ig955",
            "pb-[14px]": "r-i03k3n",
            "w-[47px]": "r-uahozn",
            "w-[49px]": "r-phn5h3",
            "w-[52px]": "r-1kz6sp",
            "w-[57px]": "r-13nck5o",
            "w-[62px]": "r-gaci75",
            "left-1/2": "r-1wyvozj",
            "translate-negativehalf": "r-desppf",
            "left-[-2px]": "r-ggadg3",
            "rounded-[29px]": "r-1rezrw",
            "rounded-[30px]": "r-1llaxt6",
            "rounded-[35px]": "r-1xomwt0",
            "rounded-[38px]": "r-1n043jc",
            "top-[calc(env(safe-area-inset-bottom)-53)]": "r-yz1j6i",
            "mb-[29px]": "r-1vxqurs",
            "mb-[30px]": "r-1yflyrw",
            "mb-[32px]": "r-zd98yo",
            "mb-[35px]": "r-1v456y7",
            "mb-[38px]": "r-sr82au",
            "mr-[7px]": "r-ogg1b9",
            "mr-[9px]": "r-uzdrn4",
            "flex-nowrap": "r-tzz3ar",
            "text-[10px]": "r-10x49cs",
            "leading-[11px]": "r-1p6fy00",
            "leading-[13px]": "r-1akm30i",
        },
    }]],
};

export const classMap: Record<string, string> = solidBabelOption.presets[0][1].classMap;
export const convert = (str: string) => str.split(" ").filter((a) => a !== "").map((c) =>
    Object.entries(classMap).find((value) => value[1].includes(c))?.[0] ?? c,
).join(" ");
