"use client";

import { useEffect } from "react";

export default function PlivoChat() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    // Avoid double-injection (Next.js dev/StrictMode runs effects twice)
    if (document.getElementById("_ac")) return;

    // Plivo widget configuration
    window.__C_CHAT_CONFIG = {
      appInfo: {
        appId: "ec44eb38-ff3b-4469-8125-82b9e8c8b93b",
        appKey:
          "7ae9932e7d2fda8a812509c6be3b38f67d98ded0497571c502fe4c69f970d784",
        region: "ap-south-1",
        device: "web",
      },
    };

    // Inject the widget script (mirrors Plivo's snippet)
    const origin = "https://agent-chat.plivo.com";
    const js = document.createElement("script");
    js.id = "_ac";
    js.src = origin + "/assets/js/widget.js";
    js.async = true;
    js.onload = () => {
      if (typeof window._moduleAC?.init === "function") {
        window._moduleAC.init(origin);
      }
    };
    const fjs = document.getElementsByTagName("script")[0];
    fjs.parentNode.insertBefore(js, fjs);
  }, []);

  return null;
}
