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
      appId: '286f9203-e6d4-4e7d-aa14-b869cb418284',
      appKey: '48e702f207154a15e56fecd20c82c3ff2cfcfec6ba155a33f6e9e4e65d58ebea',
      region: 'ap-south-1',
      device: 'web'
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
