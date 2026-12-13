/* =========================================
   Hamkari Online
   File: assets/js/config.js
   Application Configuration
   ========================================= */

export const CONFIG = Object.freeze({

    // اطلاعات عمومی سامانه
    app: {
        name: "همکاری آنلاین",
        version: "1.0.0",
        language: "fa",
        direction: "rtl"
    },

    // تنظیمات Supabase
    supabase: {
        url: "",
        anonKey: ""
    },

    // تنظیمات LiveKit
    livekit: {
        serverUrl: ""
    },

    // تنظیمات اتاق‌ها
    rooms: {
        minPasswordLength: 6,
        maxParticipants: 20,
        defaultRoomDuration: 120
    },

    // تنظیمات فایل‌ها
    files: {
        maxFileSizeMB: 50,
        allowedExtensions: [
            "pdf",
            "doc",
            "docx",
            "xls",
            "xlsx",
            "ppt",
            "pptx",
            "jpg",
            "jpeg",
            "png",
            "gif",
            "zip",
            "txt",
            "csv",
            "json",
            "geojson",
            "tif",
            "tiff",
            "shp",
            "kml",
            "kmz"
        ]
    },

    // تنظیمات رابط کاربری
    ui: {
        notificationDuration: 4000,
        defaultPanel: "whiteboard-panel"
    }

});

// بررسی تنظیمات اتصال
export function checkConfiguration() {

    const missing = [];

    if (!CONFIG.supabase.url) {
        missing.push("Supabase URL");
    }

    if (!CONFIG.supabase.anonKey) {
        missing.push("Supabase Anon Key");
    }

    if (!CONFIG.livekit.serverUrl) {
        missing.push("LiveKit Server URL");
    }

    return {
        ready: missing.length === 0,
        missing
    };

}
