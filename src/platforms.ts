import type { ComponentType } from "react";
import { AndroidLogo, AppleLogo, WindowsLogo, type IconWeight } from "@phosphor-icons/react";
import { LinuxIcon } from "./components/icons/LinuxIcon";
import type { FormatId } from "./release";

export type PlatformId = "windows" | "mac" | "linux" | "android";

export type Format = { id: FormatId; name: string; extension: string; hint: string };

export type Platform = {
  id: PlatformId;
  name: string;
  icon: ComponentType<{ size?: number | string; weight?: IconWeight }>;
  /** The one that suits most people comes first. */
  formats: Format[];
};

export const platforms: Platform[] = [
  {
    id: "windows",
    name: "Windows",
    icon: WindowsLogo,
    formats: [
      { id: "exe", name: "Installer", extension: ".exe", hint: "Best for most people" },
      { id: "msi", name: "MSI package", extension: ".msi", hint: "For IT departments" },
    ],
  },
  {
    id: "mac",
    name: "macOS",
    icon: AppleLogo,
    formats: [
      { id: "dmgArm", name: "Apple silicon", extension: ".dmg", hint: "M1 and newer" },
      { id: "dmgIntel", name: "Intel", extension: ".dmg", hint: "Macs with an Intel chip" },
    ],
  },
  {
    id: "linux",
    name: "Linux",
    icon: LinuxIcon,
    formats: [
      { id: "appImage", name: "AppImage", extension: ".AppImage", hint: "Any distribution" },
      { id: "deb", name: "Debian package", extension: ".deb", hint: "Ubuntu, Debian, Mint" },
      { id: "rpm", name: "RPM package", extension: ".rpm", hint: "Fedora, openSUSE" },
    ],
  },
  {
    id: "android",
    name: "Android",
    icon: AndroidLogo,
    formats: [{ id: "apk", name: "Android app", extension: ".apk", hint: "Phones and tablets" }],
  },
];

/** What the visitor's device can run. `ios` has no app; `null` is a system we don't recognise. */
export type Device = { platform: PlatformId | "ios" | null; format: FormatId | null };

type UserAgentData = {
  getHighEntropyValues?: (hints: string[]) => Promise<{ architecture?: string }>;
};

export async function detectDevice(): Promise<Device> {
  const ua = navigator.userAgent;

  // iPads ask for desktop pages by default and then call themselves Macs, but no Mac has a touch screen.
  if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) {
    return { platform: "ios", format: null };
  }
  if (/Android/.test(ua)) return { platform: "android", format: "apk" };
  if (/Windows/.test(ua)) return { platform: "windows", format: "exe" };
  if (/Macintosh/.test(ua)) {
    // Only Chromium tells the chip; every browser's user agent says Intel, even on Apple silicon.
    const data = (navigator as { userAgentData?: UserAgentData }).userAgentData;
    const values = await data?.getHighEntropyValues?.(["architecture"]).catch(() => undefined);
    return { platform: "mac", format: values?.architecture === "x86" ? "dmgIntel" : "dmgArm" };
  }
  if (/Linux|X11/.test(ua) && !/CrOS/.test(ua)) {
    if (/Ubuntu|Debian|Mint/i.test(ua)) return { platform: "linux", format: "deb" };
    if (/Fedora|Red Hat|SUSE/i.test(ua)) return { platform: "linux", format: "rpm" };
    return { platform: "linux", format: "appImage" };
  }
  return { platform: null, format: null };
}
