import { renderSolid } from "@content/utils/renderLifecycle";
import { getPref } from "@content/settings";
import type { JSX } from "solid-js";

const IconElement = (): JSX.Element => {
    return (
        <div
            class="self-end mb-0.5 TUICOriginalContent TUICDMIconBox"
            style={{ "grid-area": "avatar" }}
        >
            <div id="base-ui-_r_3h_">
                <a
                    class="min-size flex overflow-hidden rounded-full bg-gray-300 min-h-8 min-w-8 size-8 transition duration-200 hover:brightness-90"
                    href={document.querySelector<HTMLAnchorElement>(
                        `[data-testid="dm-conversation-header"] a[href]:has([data-testid="dm-conversation-username"])`,
                    ).href}
                    onClick={(e) => {
                        e.preventDefault();
                        document.querySelector<HTMLElement>(
                            `[data-testid="dm-conversation-header"] a[href]:has([data-testid="dm-conversation-username"])`,
                        ).click();
                    }}
                >
                    <img
                        draggable="false"
                        alt="user avatar"
                        class="size-full brightness-100 [dynamic-range-limit:standard]"
                        decoding="async"
                        loading="lazy"
                        src={document.querySelector<HTMLImageElement>(
                            `[data-testid="dm-conversation-header"] a[href]:has([data-testid="dm-conversation-username"]) img`,
                        ).src}
                    />
                </a>
            </div>
        </div>
    );
};

export function dmPage() {
    if (getPref("dmPage.showIcon")) {
        if (
            document.querySelector(
                `:is([data-testid="DM_Conversation_Avatar"]:not([data-testid="conversation"] *) [data-testid="UserAvatar-Container-unknown"] [role="presentation"] > div+div+div > div > div > div > div,[data-testid="DmScrollerContainer"] [data-testid="UserAvatar-Container-unknown"]:not([href$="/followers_you_follow"] *) [style*="background-image:"])`,
            )
        ) {
            for (const elem of document.querySelectorAll(`[data-testid="messageEntry"]:not([role="button"]):not(.TUICDMIcon)`)) {
                elem.classList.add("TUICDMIcon");
                if (elem.parentElement.querySelector(`[data-testid="messageEntry"] > div > div+div+div:not(.TUICDMIconBox)`)) {
                    continue;
                }
                //old Element
                elem.querySelector("div > div+div+div.TUICDMIconBox")?.remove();

                const elemParent = elem.parentElement.querySelector(`[data-testid="messageEntry"] > div`);
                renderSolid(IconElement, elemParent);
            }
        }
    } else {
        document.querySelectorAll(".TUICDMIconBox").forEach((elem) => {
            elem.remove();
        });
    }
}
