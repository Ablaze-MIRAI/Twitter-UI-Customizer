import path from "node:path";
import { readFile } from "node:fs/promises";

/** 既存の Firefox に一時アドオンを読み込むための設定 */
export interface FirefoxAttachOptions {
    /** 拡張機能のビルド出力先 */
    sourceDir: string;
    /** Firefox のデバッガサーバのポート番号 */
    debuggerPort: number;
}

/** listAddons が返す拡張機能 */
interface FirefoxAddon {
    /** 拡張機能の ID */
    id: string;
    /** 一時アドオンとして読み込まれているか */
    temporarilyInstalled?: boolean;
}

/** listAddons の応答 */
interface ListAddonsResponse {
    /** Firefox に読み込まれている拡張機能 */
    addons: FirefoxAddon[];
}

/** web-ext が使用する Firefox のリモート接続クライアント */
interface FirefoxRemoteClient {
    /** Firefox のデバッガサーバにリクエストを送信します。 */
    request: (request: string) => Promise<unknown>;
}

/** web-ext の Firefox リモート接続 */
interface FirefoxRemote {
    /** Firefox のデバッガサーバにリクエストを送るクライアント */
    client: FirefoxRemoteClient;
    /** 指定したディレクトリの拡張機能を一時アドオンとして読み込みます。 */
    installTemporaryAddon: (addonPath: string, openDevTools?: boolean) => Promise<{ addon: { id: string } }>;
    /** 指定した ID の一時アドオンをリロードします。 */
    reloadAddon: (addonId: string) => Promise<void>;
    /** Firefox とのリモート接続を切断します。 */
    disconnect: () => void;
}

/** web-ext のリモート接続モジュール */
interface FirefoxRemoteModule {
    /** 指定したポートの Firefox に接続します。 */
    connect: (port: number) => Promise<FirefoxRemote>;
}

/**
 * Firefox のデバッガサーバに接続します。
 */
async function connectFirefoxRemote(debuggerPort: number): Promise<FirefoxRemote> {
    const webExtEntry = import.meta.resolve("web-ext");
    const remoteModule = (await import(new URL("./lib/firefox/remote.js", webExtEntry).href)) as FirefoxRemoteModule;
    return await remoteModule.connect(debuggerPort);
}

/**
 * ビルド出力の manifest.json から拡張機能の ID を取得します。
 */
async function getExtensionId(sourceDir: string): Promise<string> {
    const manifestPath = path.join(sourceDir, "manifest.json");
    const manifest = JSON.parse(await readFile(manifestPath, "utf8")) as {
        browser_specific_settings?: { gecko?: { id?: string } };
    };
    const id = manifest.browser_specific_settings?.gecko?.id;
    if (!id) {
        throw new Error(`Extension ID is not defined in ${manifestPath}`);
    }
    return id;
}

/**
 * 起動済みの Firefox に拡張機能を一時アドオンとして読み込みます。
 * 既に一時アドオンとして読み込まれている場合はリロードします。
 */
export async function attachToFirefox({ sourceDir, debuggerPort }: FirefoxAttachOptions): Promise<void> {
    const extensionId = await getExtensionId(sourceDir);
    const remote = await connectFirefoxRemote(debuggerPort);
    try {
        const response = (await remote.client.request("listAddons")) as ListAddonsResponse;
        const installed = response.addons.find((addon) => addon.id === extensionId);
        if (installed?.temporarilyInstalled) {
            await remote.reloadAddon(extensionId);
        } else {
            await remote.installTemporaryAddon(sourceDir, false);
        }
    } finally {
        remote.disconnect();
    }
}
