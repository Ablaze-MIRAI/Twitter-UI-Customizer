import type { Plugin } from "vite";
import fs from "node:fs";
import { isMainThread } from "node:worker_threads";
import { attachToFirefox } from "./firefox-attach.ts";
import { type WebExtRunArgs, WebExtRun } from "./web-ext.ts";

const existEnvLocal = fs.existsSync(".env.local");
if (existEnvLocal) process.loadEnvFile(".env.local");

export default async (root: string, sourceDir: string, artifactsDir: string, mode: string): Promise<Plugin> => {
    let watch = false;
    const firefox_executable = process.env["TUIC_WEBEXT_FIREFOX_EXECUTABLE"];
    const firefox_profile = process.env["TUIC_WEBEXT_FIREFOX_PROFILE"] ?? "development";
    const firefox_debugger_port = process.env["TUIC_WEBEXT_FIREFOX_DEBUGGER_PORT"];
    const adb_device_id = process.env["TUIC_WEBEXT_ADB_DEVICE_ID"];
    const firefox_android_apk = process.env["TUIC_WEBEXT_FIREFOX_ANDROID_APP_ID"];
    const chromium_executable = process.env["TUIC_WEBEXT_CHROMIUM_EXECUTABLE"];
    const chromium_profile = process.env["TUIC_WEBEXT_CHROMIUM_PROFILE"];

    const firefox_keep_profile_changes = process.env["TUIC_WEBEXT_FIREFOX_KEEP_PROFILE_CHANGES"] === "true";
    const chromium_keep_profile_changes = process.env["TUIC_WEBEXT_CHROMIUM_KEEP_PROFILE_CHANGES"] === "true";

    // let worker;
    let webExtRunner: WebExtRun;

    if (existEnvLocal) {
        switch (mode) {
            case "firefox":
                console.log("firefox_executable          ", firefox_executable);
                console.log("firefox_profile             ", firefox_profile);
                console.log("firefox_debugger_port       ", firefox_debugger_port);
                console.log("firefox_keep_profile_changes", firefox_keep_profile_changes);
                break;
            case "firefox-android":
                console.log("adb_device_id               ", adb_device_id);
                console.log("firefox_apk                 ", firefox_android_apk);
                //console.log("firefox_profile             ", firefox_profile);
                //console.log("firefox_keep_profile_changes", firefox_keep_profile_changes);
                break;
            case "chromium":
                console.log("chromium_executable          ", chromium_executable);
                console.log("chromium_profile             ", chromium_profile);
                console.log("chromium_keep_profile_changes", chromium_keep_profile_changes);
                break;
        }
    }

    return {
        name: "web-ext",
        enforce: "post",
        apply: "build",
        options(options) {
            watch = options.watch !== undefined && options.watch !== false;

            switch (mode) {
                case "firefox":
                case "firefox-android":
                case "chromium":
                case "disable-web-ext":
                    break;
                default:
                    this.error("mode should be 'firefox', 'chromium', or 'disable-web-ext'");
            }
        },
        async closeBundle() {
            if (mode === "disable-web-ext") {
                return;
            }
            if (mode === "firefox" && watch && firefox_debugger_port !== undefined) {
                const debuggerPort = Number(firefox_debugger_port);
                if (!Number.isInteger(debuggerPort) || debuggerPort < 1 || debuggerPort > 65535) {
                    console.error(`TUIC_WEBEXT_FIREFOX_DEBUGGER_PORTの値が不正です: ${firefox_debugger_port}`);
                    return;
                }
                try {
                    await attachToFirefox({ sourceDir, debuggerPort });
                } catch (error) {
                    console.error(`Firefoxのデバッガサーバに接続できませんでした。ポート番号は${debuggerPort}です。`);
                    console.error("-start-debugger-serverを指定して起動したFirefoxを閉じずに実行してください。");
                    console.error(error);
                }
                return;
            }
            console.log(`Running web-ext in ${isMainThread ? "main thread" : "worker"} at ${sourceDir}`);

            const args: WebExtRunArgs = {
                mode,
                watch,
                sourceDir,
                artifactsDir,
                firefox: { executable: firefox_executable, profile: firefox_profile, keep_profile_changes: firefox_keep_profile_changes },
                firefox_android: { apk: firefox_android_apk, adb_device: adb_device_id },
                chromium: { executable: chromium_executable, profile: chromium_profile, keep_profile_changes: chromium_keep_profile_changes },
            };
            //TODO: この変数再利用＆Reload
            if (!webExtRunner) webExtRunner = new WebExtRun(args);
            await webExtRunner.run();

            // if (!worker) {
            // const args: WebExtRunArgs = {
            //     mode,
            //     watch,
            //     sourceDir,
            //     artifactsDir,
            //     firefox: { executable: firefox_executable, profile: firefox_profile, keep_profile_changes: firefox_keep_profile_changes },
            //     chromium: { executable: chromium_executable, profile: chromium_profile, keep_profile_changes: chromium_keep_profile_changes },
            // };
            //     worker = new Worker(root + "/scripts/vite-plugin/worker-web-ext.js", { workerData: args });
            // }

            //worker.postMessage("run");
        },
    };
};
