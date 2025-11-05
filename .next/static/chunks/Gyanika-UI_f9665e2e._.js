(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/Gyanika-UI/components/livekit/alert.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Alert",
    ()=>Alert,
    "AlertDescription",
    ()=>AlertDescription,
    "AlertTitle",
    ()=>AlertTitle,
    "alertVariants",
    ()=>alertVariants
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$class$2d$variance$2d$authority$40$0$2e$7$2e$1$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/class-variance-authority@0.7.1/node_modules/class-variance-authority/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/lib/utils.ts [app-client] (ecmascript)");
;
;
;
const alertVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$class$2d$variance$2d$authority$40$0$2e$7$2e$1$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cva"])([
    'relative w-full rounded-lg border px-4 py-3 text-sm grid grid-cols-[0_1fr] gap-y-0.5 items-start',
    'has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] has-[>svg]:gap-x-3 [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-current'
], {
    variants: {
        variant: {
            default: 'bg-card text-card-foreground',
            destructive: [
                'text-destructive bg-destructive/10 border-destructive/20',
                '[&>svg]:text-current *:data-[slot=alert-description]:text-destructive/90'
            ]
        }
    },
    defaultVariants: {
        variant: 'default'
    }
});
function Alert(param) {
    let { className, variant, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "alert",
        role: "alert",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(alertVariants({
            variant
        }), className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Gyanika-UI/components/livekit/alert.tsx",
        lineNumber: 32,
        columnNumber: 5
    }, this);
}
_c = Alert;
function AlertTitle(param) {
    let { className, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "alert-title",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('col-start-2 line-clamp-1 min-h-4 font-medium tracking-tight', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Gyanika-UI/components/livekit/alert.tsx",
        lineNumber: 43,
        columnNumber: 5
    }, this);
}
_c1 = AlertTitle;
function AlertDescription(param) {
    let { className, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "alert-description",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('text-muted-foreground col-start-2 grid justify-items-start gap-1 text-sm [&_p]:leading-relaxed', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Gyanika-UI/components/livekit/alert.tsx",
        lineNumber: 53,
        columnNumber: 5
    }, this);
}
_c2 = AlertDescription;
;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "Alert");
__turbopack_context__.k.register(_c1, "AlertTitle");
__turbopack_context__.k.register(_c2, "AlertDescription");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Gyanika-UI/components/livekit/alert-toast.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AlertToast",
    ()=>AlertToast,
    "toastAlert",
    ()=>toastAlert
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$sonner$40$2$2e$0$2e$7_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/sonner@2.0.7_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/sonner/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$phosphor$2d$icons$2b$react$40$2$2e$1$2e$10_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f40$phosphor$2d$icons$2f$react$2f$dist$2f$ssr$2f$Warning$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@phosphor-icons+react@2.1.10_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/@phosphor-icons/react/dist/ssr/Warning.es.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$alert$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/components/livekit/alert.tsx [app-client] (ecmascript)");
'use client';
;
;
;
;
function toastAlert(toast) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$sonner$40$2$2e$0$2e$7_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].custom((id)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AlertToast, {
            id: id,
            title: toast.title,
            description: toast.description
        }, void 0, false, {
            fileName: "[project]/Gyanika-UI/components/livekit/alert-toast.tsx",
            lineNumber: 16,
            columnNumber: 13
        }, this), {
        duration: 10_000
    });
}
function AlertToast(props) {
    const { title, description, id } = props;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$alert$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Alert"], {
        onClick: ()=>__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$sonner$40$2$2e$0$2e$7_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].dismiss(id),
        className: "bg-accent",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$phosphor$2d$icons$2b$react$40$2$2e$1$2e$10_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f40$phosphor$2d$icons$2f$react$2f$dist$2f$ssr$2f$Warning$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WarningIcon"], {
                weight: "bold"
            }, void 0, false, {
                fileName: "[project]/Gyanika-UI/components/livekit/alert-toast.tsx",
                lineNumber: 26,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$alert$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AlertTitle"], {
                children: title
            }, void 0, false, {
                fileName: "[project]/Gyanika-UI/components/livekit/alert-toast.tsx",
                lineNumber: 27,
                columnNumber: 7
            }, this),
            description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$alert$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AlertDescription"], {
                children: description
            }, void 0, false, {
                fileName: "[project]/Gyanika-UI/components/livekit/alert-toast.tsx",
                lineNumber: 28,
                columnNumber: 23
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Gyanika-UI/components/livekit/alert-toast.tsx",
        lineNumber: 25,
        columnNumber: 5
    }, this);
}
_c = AlertToast;
var _c;
__turbopack_context__.k.register(_c, "AlertToast");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Gyanika-UI/hooks/useRoom.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useRoom",
    ()=>useRoom
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$livekit$2d$client$40$2$2e$15$2e$8_$40$types$2b$dom$2d$mediacapture$2d$record$40$1$2e$0$2e$22$2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/livekit-client@2.15.8_@types+dom-mediacapture-record@1.0.22/node_modules/livekit-client/dist/livekit-client.esm.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$alert$2d$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/components/livekit/alert-toast.tsx [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
;
function useRoom(appConfig) {
    _s();
    const aborted = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const room = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useRoom.useMemo[room]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$livekit$2d$client$40$2$2e$15$2e$8_$40$types$2b$dom$2d$mediacapture$2d$record$40$1$2e$0$2e$22$2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Room"]()
    }["useRoom.useMemo[room]"], []);
    const [isSessionActive, setIsSessionActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useRoom.useEffect": ()=>{
            function onDisconnected() {
                setIsSessionActive(false);
            }
            function onMediaDevicesError(error) {
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$alert$2d$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toastAlert"])({
                    title: 'Encountered an error with your media devices',
                    description: "".concat(error.name, ": ").concat(error.message)
                });
            }
            room.on(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$livekit$2d$client$40$2$2e$15$2e$8_$40$types$2b$dom$2d$mediacapture$2d$record$40$1$2e$0$2e$22$2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoomEvent"].Disconnected, onDisconnected);
            room.on(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$livekit$2d$client$40$2$2e$15$2e$8_$40$types$2b$dom$2d$mediacapture$2d$record$40$1$2e$0$2e$22$2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoomEvent"].MediaDevicesError, onMediaDevicesError);
            return ({
                "useRoom.useEffect": ()=>{
                    room.off(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$livekit$2d$client$40$2$2e$15$2e$8_$40$types$2b$dom$2d$mediacapture$2d$record$40$1$2e$0$2e$22$2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoomEvent"].Disconnected, onDisconnected);
                    room.off(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$livekit$2d$client$40$2$2e$15$2e$8_$40$types$2b$dom$2d$mediacapture$2d$record$40$1$2e$0$2e$22$2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoomEvent"].MediaDevicesError, onMediaDevicesError);
                }
            })["useRoom.useEffect"];
        }
    }["useRoom.useEffect"], [
        room
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useRoom.useEffect": ()=>{
            return ({
                "useRoom.useEffect": ()=>{
                    aborted.current = true;
                    room.disconnect();
                }
            })["useRoom.useEffect"];
        }
    }["useRoom.useEffect"], [
        room
    ]);
    const tokenSource = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useRoom.useMemo[tokenSource]": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$livekit$2d$client$40$2$2e$15$2e$8_$40$types$2b$dom$2d$mediacapture$2d$record$40$1$2e$0$2e$22$2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TokenSource"].custom({
                "useRoom.useMemo[tokenSource]": async ()=>{
                    var _process_env_NEXT_PUBLIC_CONN_DETAILS_ENDPOINT;
                    const url = new URL((_process_env_NEXT_PUBLIC_CONN_DETAILS_ENDPOINT = __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_CONN_DETAILS_ENDPOINT) !== null && _process_env_NEXT_PUBLIC_CONN_DETAILS_ENDPOINT !== void 0 ? _process_env_NEXT_PUBLIC_CONN_DETAILS_ENDPOINT : '/api/connection-details', window.location.origin);
                    try {
                        var _appConfig_sandboxId;
                        const res = await fetch(url.toString(), {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                                'X-Sandbox-Id': (_appConfig_sandboxId = appConfig.sandboxId) !== null && _appConfig_sandboxId !== void 0 ? _appConfig_sandboxId : ''
                            },
                            body: JSON.stringify({
                                room_config: appConfig.agentName ? {
                                    agents: [
                                        {
                                            agent_name: appConfig.agentName
                                        }
                                    ]
                                } : undefined
                            })
                        });
                        return await res.json();
                    } catch (error) {
                        console.error('Error fetching connection details:', error);
                        throw new Error('Error fetching connection details!');
                    }
                }
            }["useRoom.useMemo[tokenSource]"])
    }["useRoom.useMemo[tokenSource]"], [
        appConfig
    ]);
    const startSession = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useRoom.useCallback[startSession]": ()=>{
            setIsSessionActive(true);
            if (room.state === 'disconnected') {
                const { isPreConnectBufferEnabled } = appConfig;
                Promise.all([
                    room.localParticipant.setMicrophoneEnabled(true, undefined, {
                        preConnectBuffer: isPreConnectBufferEnabled
                    }),
                    tokenSource.fetch({
                        agentName: appConfig.agentName
                    }).then({
                        "useRoom.useCallback[startSession]": (connectionDetails)=>room.connect(connectionDetails.serverUrl, connectionDetails.participantToken)
                    }["useRoom.useCallback[startSession]"])
                ]).catch({
                    "useRoom.useCallback[startSession]": (error)=>{
                        if (aborted.current) {
                            // Once the effect has cleaned up after itself, drop any errors
                            //
                            // These errors are likely caused by this effect rerunning rapidly,
                            // resulting in a previous run `disconnect` running in parallel with
                            // a current run `connect`
                            return;
                        }
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$alert$2d$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toastAlert"])({
                            title: 'There was an error connecting to the agent',
                            description: "".concat(error.name, ": ").concat(error.message)
                        });
                    }
                }["useRoom.useCallback[startSession]"]);
            }
        }
    }["useRoom.useCallback[startSession]"], [
        room,
        appConfig,
        tokenSource
    ]);
    const endSession = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useRoom.useCallback[endSession]": ()=>{
            setIsSessionActive(false);
        }
    }["useRoom.useCallback[endSession]"], []);
    return {
        room,
        isSessionActive,
        startSession,
        endSession
    };
}
_s(useRoom, "Vp924Qm0YwEyDvBtfQwhtwFf+78=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Gyanika-UI/components/app/session-provider.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SessionProvider",
    ()=>SessionProvider,
    "useSession",
    ()=>useSession
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$contexts$2d$BGRNBsB8$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__R__as__RoomContext$3e$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@livekit+components-react@2.9.15_@livekit+krisp-noise-filter@0.2.16_livekit-client@2.15.8_@ty_yekyi6zrdl5hlnuib5mo4n56ga/node_modules/@livekit/components-react/dist/contexts-BGRNBsB8.mjs [app-client] (ecmascript) <export R as RoomContext>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$app$2d$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/app-config.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$hooks$2f$useRoom$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/hooks/useRoom.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
;
;
;
const SessionContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])({
    appConfig: __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$app$2d$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_CONFIG_DEFAULTS"],
    isSessionActive: false,
    startSession: ()=>{},
    endSession: ()=>{}
});
const SessionProvider = (param)=>{
    let { appConfig, children } = param;
    _s();
    const { room, isSessionActive, startSession, endSession } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$hooks$2f$useRoom$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRoom"])(appConfig);
    const contextValue = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "SessionProvider.useMemo[contextValue]": ()=>({
                appConfig,
                isSessionActive,
                startSession,
                endSession
            })
    }["SessionProvider.useMemo[contextValue]"], [
        appConfig,
        isSessionActive,
        startSession,
        endSession
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$contexts$2d$BGRNBsB8$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__R__as__RoomContext$3e$__["RoomContext"].Provider, {
        value: room,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SessionContext.Provider, {
            value: contextValue,
            children: children
        }, void 0, false, {
            fileName: "[project]/Gyanika-UI/components/app/session-provider.tsx",
            lineNumber: 34,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/Gyanika-UI/components/app/session-provider.tsx",
        lineNumber: 33,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(SessionProvider, "6gGTiKlKyzInijsbd1ciAe8ccEw=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$hooks$2f$useRoom$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRoom"]
    ];
});
_c = SessionProvider;
function useSession() {
    _s1();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(SessionContext);
}
_s1(useSession, "gDsCjeeItUuvgOWf1v4qoK9RF6k=");
var _c;
__turbopack_context__.k.register(_c, "SessionProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Gyanika-UI/components/livekit/chat-entry.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ChatEntry",
    ()=>ChatEntry
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/lib/utils.ts [app-client] (ecmascript)");
;
;
const ChatEntry = (param)=>{
    let { name, locale, timestamp, message, messageOrigin, hasBeenEdited = false, className, ...props } = param;
    const time = new Date(timestamp);
    const title = time.toLocaleTimeString(locale, {
        timeStyle: 'full'
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
        title: title,
        "data-lk-message-origin": messageOrigin,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('group flex w-full flex-col gap-0.5', className),
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('text-muted-foreground flex items-center gap-2 text-sm', messageOrigin === 'local' ? 'flex-row-reverse' : 'text-left'),
                children: [
                    name && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        children: name
                    }, void 0, false, {
                        fileName: "[project]/Gyanika-UI/components/livekit/chat-entry.tsx",
                        lineNumber: 45,
                        columnNumber: 18
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "font-mono text-xs opacity-0 transition-opacity ease-linear group-hover:opacity-100",
                        children: [
                            hasBeenEdited && '*',
                            time.toLocaleTimeString(locale, {
                                timeStyle: 'short'
                            })
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Gyanika-UI/components/livekit/chat-entry.tsx",
                        lineNumber: 46,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/Gyanika-UI/components/livekit/chat-entry.tsx",
                lineNumber: 39,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('max-w-4/5 rounded-[20px]', messageOrigin === 'local' ? 'bg-muted ml-auto p-2' : 'mr-auto'),
                children: message
            }, void 0, false, {
                fileName: "[project]/Gyanika-UI/components/livekit/chat-entry.tsx",
                lineNumber: 51,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/Gyanika-UI/components/livekit/chat-entry.tsx",
        lineNumber: 33,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_c = ChatEntry;
var _c;
__turbopack_context__.k.register(_c, "ChatEntry");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Gyanika-UI/components/app/chat-transcript.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ChatTranscript",
    ()=>ChatTranscript
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$motion$40$12$2e$16$2e$0_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$motion$2f$dist$2f$es$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/motion@12.16.0_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/motion/dist/es/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$motion$40$12$2e$16$2e$0_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$motion$2f$dist$2f$es$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/motion@12.16.0_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/motion/dist/es/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$chat$2d$entry$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/components/livekit/chat-entry.tsx [app-client] (ecmascript)");
'use client';
;
;
;
const MotionContainer = __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$motion$40$12$2e$16$2e$0_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$motion$2f$dist$2f$es$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].create('div');
_c = MotionContainer;
const MotionChatEntry = __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$motion$40$12$2e$16$2e$0_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$motion$2f$dist$2f$es$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].create(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$chat$2d$entry$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ChatEntry"]);
_c1 = MotionChatEntry;
const CONTAINER_MOTION_PROPS = {
    variants: {
        hidden: {
            opacity: 0,
            transition: {
                ease: 'easeOut',
                duration: 0.3,
                staggerChildren: 0.1,
                staggerDirection: -1
            }
        },
        visible: {
            opacity: 1,
            transition: {
                delay: 0.2,
                ease: 'easeOut',
                duration: 0.3,
                stagerDelay: 0.2,
                staggerChildren: 0.1,
                staggerDirection: 1
            }
        }
    },
    initial: 'hidden',
    animate: 'visible',
    exit: 'hidden'
};
const MESSAGE_MOTION_PROPS = {
    variants: {
        hidden: {
            opacity: 0,
            translateY: 10
        },
        visible: {
            opacity: 1,
            translateY: 0
        }
    }
};
function ChatTranscript(param) {
    let { hidden = false, messages = [], ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$motion$40$12$2e$16$2e$0_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$motion$2f$dist$2f$es$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
        children: !hidden && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MotionContainer, {
            ...CONTAINER_MOTION_PROPS,
            ...props,
            children: messages.map((param)=>{
                let { id, timestamp, from, message, editTimestamp } = param;
                var _navigator;
                var _navigator_language;
                const locale = (_navigator_language = (_navigator = navigator) === null || _navigator === void 0 ? void 0 : _navigator.language) !== null && _navigator_language !== void 0 ? _navigator_language : 'en-US';
                const messageOrigin = (from === null || from === void 0 ? void 0 : from.isLocal) ? 'local' : 'remote';
                const hasBeenEdited = !!editTimestamp;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MotionChatEntry, {
                    locale: locale,
                    timestamp: timestamp,
                    message: message,
                    messageOrigin: messageOrigin,
                    hasBeenEdited: hasBeenEdited,
                    ...MESSAGE_MOTION_PROPS
                }, id, false, {
                    fileName: "[project]/Gyanika-UI/components/app/chat-transcript.tsx",
                    lineNumber: 71,
                    columnNumber: 15
                }, this);
            })
        }, void 0, false, {
            fileName: "[project]/Gyanika-UI/components/app/chat-transcript.tsx",
            lineNumber: 64,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/Gyanika-UI/components/app/chat-transcript.tsx",
        lineNumber: 62,
        columnNumber: 5
    }, this);
}
_c2 = ChatTranscript;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "MotionContainer");
__turbopack_context__.k.register(_c1, "MotionChatEntry");
__turbopack_context__.k.register(_c2, "ChatTranscript");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Gyanika-UI/components/livekit/shimmer-text.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ShimmerText",
    ()=>ShimmerText,
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/lib/utils.ts [app-client] (ecmascript)");
;
;
function ShimmerText(param) {
    let { children, className, ref } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('animate-text-shimmer inline-block !bg-clip-text text-transparent', className),
        children: children
    }, void 0, false, {
        fileName: "[project]/Gyanika-UI/components/livekit/shimmer-text.tsx",
        lineNumber: 15,
        columnNumber: 5
    }, this);
}
_c = ShimmerText;
const __TURBOPACK__default__export__ = ShimmerText;
var _c;
__turbopack_context__.k.register(_c, "ShimmerText");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Gyanika-UI/components/app/preconnect-message.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PreConnectMessage",
    ()=>PreConnectMessage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$motion$40$12$2e$16$2e$0_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$motion$2f$dist$2f$es$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/motion@12.16.0_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/motion/dist/es/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$motion$40$12$2e$16$2e$0_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$motion$2f$dist$2f$es$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/motion@12.16.0_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/motion/dist/es/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$shimmer$2d$text$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/components/livekit/shimmer-text.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/lib/utils.ts [app-client] (ecmascript)");
'use client';
;
;
;
;
const MotionMessage = __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$motion$40$12$2e$16$2e$0_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$motion$2f$dist$2f$es$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].create('p');
_c = MotionMessage;
const VIEW_MOTION_PROPS = {
    variants: {
        visible: {
            opacity: 1,
            transition: {
                ease: 'easeIn',
                duration: 0.5,
                delay: 0.8
            }
        },
        hidden: {
            opacity: 0,
            transition: {
                ease: 'easeIn',
                duration: 0.5,
                delay: 0
            }
        }
    },
    initial: 'hidden',
    animate: 'visible',
    exit: 'hidden'
};
function PreConnectMessage(param) {
    let { className, messages = [] } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$motion$40$12$2e$16$2e$0_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$motion$2f$dist$2f$es$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
        children: messages.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MotionMessage, {
            ...VIEW_MOTION_PROPS,
            "aria-hidden": messages.length > 0,
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('pointer-events-none text-center', className),
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$shimmer$2d$text$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ShimmerText"], {
                className: "text-sm font-semibold",
                children: "Agent is listening, ask it a question"
            }, void 0, false, {
                fileName: "[project]/Gyanika-UI/components/app/preconnect-message.tsx",
                lineNumber: 48,
                columnNumber: 11
            }, this)
        }, void 0, false, {
            fileName: "[project]/Gyanika-UI/components/app/preconnect-message.tsx",
            lineNumber: 43,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/Gyanika-UI/components/app/preconnect-message.tsx",
        lineNumber: 41,
        columnNumber: 5
    }, this);
}
_c1 = PreConnectMessage;
var _c, _c1;
__turbopack_context__.k.register(_c, "MotionMessage");
__turbopack_context__.k.register(_c1, "PreConnectMessage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Gyanika-UI/components/app/sphere-visualizer.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SphereVisualizer",
    ()=>SphereVisualizer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
const SphereVisualizer = (param)=>{
    let { isActive, audioLevel = 0 } = param;
    _s();
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const particlesRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const animationFrameRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SphereVisualizer.useEffect": ()=>{
            const canvas = canvasRef.current;
            if (!canvas) return;
            const ctx = canvas.getContext('2d');
            if (!ctx) return;
            const size = 500; // Increased canvas size for better quality
            canvas.width = size;
            canvas.height = size;
            const centerX = size / 2;
            const centerY = size / 2;
            const baseRadius = 120;
            // Initialize particles in a sphere formation
            const initParticles = {
                "SphereVisualizer.useEffect.initParticles": ()=>{
                    const particles = [];
                    const numParticles = 800; // More particles for denser sphere
                    for(let i = 0; i < numParticles; i++){
                        const theta = Math.random() * Math.PI * 2;
                        const phi = Math.acos(2 * Math.random() - 1);
                        particles.push({
                            theta,
                            phi,
                            targetTheta: theta,
                            targetPhi: phi,
                            radius: baseRadius + (Math.random() - 0.5) * 20,
                            size: Math.random() * 2 + 1,
                            opacity: Math.random() * 0.6 + 0.4,
                            pulsePhase: Math.random() * Math.PI * 2
                        });
                    }
                    particlesRef.current = particles;
                }
            }["SphereVisualizer.useEffect.initParticles"];
            initParticles();
            // Animation loop
            const animate = {
                "SphereVisualizer.useEffect.animate": ()=>{
                    // Clear with dark background
                    ctx.fillStyle = 'rgba(45, 40, 35, 1)';
                    ctx.fillRect(0, 0, size, size);
                    const time = Date.now() * 0.001;
                    const activity = isActive ? 1 + audioLevel * 0.5 : 0.3;
                    particlesRef.current.forEach({
                        "SphereVisualizer.useEffect.animate": (particle, index)=>{
                            // Gentle rotation
                            particle.theta += 0.002;
                            particle.phi += Math.sin(time + particle.pulsePhase) * 0.001;
                            // Pulse effect based on activity
                            const pulse = Math.sin(time * 2 + particle.pulsePhase) * 0.1 * activity;
                            const currentRadius = particle.radius * (1 + pulse);
                            // Convert spherical to Cartesian coordinates
                            const x = currentRadius * Math.sin(particle.phi) * Math.cos(particle.theta);
                            const y = currentRadius * Math.sin(particle.phi) * Math.sin(particle.theta);
                            const z = currentRadius * Math.cos(particle.phi);
                            // Simple perspective projection
                            const scale = 300 / (300 + z);
                            const projX = centerX + x * scale;
                            const projY = centerY + y * scale;
                            // Size and opacity based on depth (z-axis)
                            const depthOpacity = (z + currentRadius) / (currentRadius * 2);
                            const finalOpacity = particle.opacity * depthOpacity * activity;
                            const finalSize = particle.size * scale * (1 + activity * 0.3);
                            // Draw particle with glow
                            if (finalOpacity > 0 && finalSize > 0) {
                                // Outer glow
                                const gradient = ctx.createRadialGradient(projX, projY, 0, projX, projY, finalSize * 2);
                                gradient.addColorStop(0, "rgba(255, 255, 255, ".concat(finalOpacity * 0.8, ")"));
                                gradient.addColorStop(0.5, "rgba(220, 200, 180, ".concat(finalOpacity * 0.4, ")"));
                                gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
                                ctx.fillStyle = gradient;
                                ctx.beginPath();
                                ctx.arc(projX, projY, finalSize * 2, 0, Math.PI * 2);
                                ctx.fill();
                                // Core particle
                                ctx.fillStyle = "rgba(255, 255, 255, ".concat(finalOpacity, ")");
                                ctx.beginPath();
                                ctx.arc(projX, projY, finalSize, 0, Math.PI * 2);
                                ctx.fill();
                            }
                        }
                    }["SphereVisualizer.useEffect.animate"]);
                    // Add connecting lines for some particles (neural network effect)
                    if (isActive) {
                        ctx.strokeStyle = "rgba(255, 255, 255, ".concat(0.1 * activity, ")");
                        ctx.lineWidth = 0.5;
                        for(let i = 0; i < particlesRef.current.length; i += 20){
                            const p1 = particlesRef.current[i];
                            const p2 = particlesRef.current[(i + 1) % particlesRef.current.length];
                            const x1 = p1.radius * Math.sin(p1.phi) * Math.cos(p1.theta);
                            const y1 = p1.radius * Math.sin(p1.phi) * Math.sin(p1.theta);
                            const z1 = p1.radius * Math.cos(p1.phi);
                            const x2 = p2.radius * Math.sin(p2.phi) * Math.cos(p2.theta);
                            const y2 = p2.radius * Math.sin(p2.phi) * Math.sin(p2.theta);
                            const z2 = p2.radius * Math.cos(p2.phi);
                            const scale1 = 300 / (300 + z1);
                            const scale2 = 300 / (300 + z2);
                            const projX1 = centerX + x1 * scale1;
                            const projY1 = centerY + y1 * scale1;
                            const projX2 = centerX + x2 * scale2;
                            const projY2 = centerY + y2 * scale2;
                            const distance = Math.sqrt(Math.pow(projX2 - projX1, 2) + Math.pow(projY2 - projY1, 2));
                            if (distance < 50) {
                                ctx.beginPath();
                                ctx.moveTo(projX1, projY1);
                                ctx.lineTo(projX2, projY2);
                                ctx.stroke();
                            }
                        }
                    }
                    animationFrameRef.current = requestAnimationFrame(animate);
                }
            }["SphereVisualizer.useEffect.animate"];
            animate();
            return ({
                "SphereVisualizer.useEffect": ()=>{
                    if (animationFrameRef.current) {
                        cancelAnimationFrame(animationFrameRef.current);
                    }
                }
            })["SphereVisualizer.useEffect"];
        }
    }["SphereVisualizer.useEffect"], [
        isActive,
        audioLevel
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
        ref: canvasRef,
        className: "w-full h-full object-contain",
        style: {
            imageRendering: 'auto'
        }
    }, void 0, false, {
        fileName: "[project]/Gyanika-UI/components/app/sphere-visualizer.tsx",
        lineNumber: 172,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(SphereVisualizer, "6PpvaNwmUxZoGab6d6qCazrjpts=");
_c = SphereVisualizer;
var _c;
__turbopack_context__.k.register(_c, "SphereVisualizer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Gyanika-UI/components/app/tile-layout.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TileLayout",
    ()=>TileLayout,
    "useLocalTrackRef",
    ()=>useLocalTrackRef
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$livekit$2d$client$40$2$2e$15$2e$8_$40$types$2b$dom$2d$mediacapture$2d$record$40$1$2e$0$2e$22$2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/livekit-client@2.15.8_@types+dom-mediacapture-record@1.0.22/node_modules/livekit-client/dist/livekit-client.esm.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$motion$40$12$2e$16$2e$0_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$motion$2f$dist$2f$es$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/motion@12.16.0_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/motion/dist/es/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$motion$40$12$2e$16$2e$0_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$motion$2f$dist$2f$es$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/motion@12.16.0_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/motion/dist/es/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$components$2d$CwZ8kStA$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__V__as__VideoTrack$3e$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@livekit+components-react@2.9.15_@livekit+krisp-noise-filter@0.2.16_livekit-client@2.15.8_@ty_yekyi6zrdl5hlnuib5mo4n56ga/node_modules/@livekit/components-react/dist/components-CwZ8kStA.mjs [app-client] (ecmascript) <export V as VideoTrack>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__C__as__useLocalParticipant$3e$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@livekit+components-react@2.9.15_@livekit+krisp-noise-filter@0.2.16_livekit-client@2.15.8_@ty_yekyi6zrdl5hlnuib5mo4n56ga/node_modules/@livekit/components-react/dist/hooks-4Z76Vz30.mjs [app-client] (ecmascript) <export C as useLocalParticipant>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__t__as__useTracks$3e$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@livekit+components-react@2.9.15_@livekit+krisp-noise-filter@0.2.16_livekit-client@2.15.8_@ty_yekyi6zrdl5hlnuib5mo4n56ga/node_modules/@livekit/components-react/dist/hooks-4Z76Vz30.mjs [app-client] (ecmascript) <export t as useTracks>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__V__as__useVoiceAssistant$3e$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@livekit+components-react@2.9.15_@livekit+krisp-noise-filter@0.2.16_livekit-client@2.15.8_@ty_yekyi6zrdl5hlnuib5mo4n56ga/node_modules/@livekit/components-react/dist/hooks-4Z76Vz30.mjs [app-client] (ecmascript) <export V as useVoiceAssistant>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/lib/utils.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$app$2f$sphere$2d$visualizer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/components/app/sphere-visualizer.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
;
;
;
;
;
;
const MotionContainer = __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$motion$40$12$2e$16$2e$0_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$motion$2f$dist$2f$es$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].create('div');
_c = MotionContainer;
const ANIMATION_TRANSITION = {
    type: 'spring',
    stiffness: 675,
    damping: 75,
    mass: 1
};
const classNames = {
    // GRID
    // 2 Columns x 3 Rows
    grid: [
        'h-full w-full',
        'grid gap-x-2 place-content-center',
        'grid-cols-[1fr_1fr] grid-rows-[90px_1fr_90px]'
    ],
    // Agent
    // chatOpen: true,
    // hasSecondTile: true
    // layout: Column 1 / Row 1
    // align: x-end y-center
    agentChatOpenWithSecondTile: [
        'col-start-1 row-start-1',
        'self-center justify-self-end'
    ],
    // Agent
    // chatOpen: true,
    // hasSecondTile: false
    // layout: Column 1 / Row 1 / Column-Span 2
    // align: x-center y-center
    agentChatOpenWithoutSecondTile: [
        'col-start-1 row-start-1',
        'col-span-2',
        'place-content-center'
    ],
    // Agent
    // chatOpen: false
    // layout: Column 1 / Row 1 / Column-Span 2 / Row-Span 3
    // align: x-center y-center
    agentChatClosed: [
        'col-start-1 row-start-1',
        'col-span-2 row-span-3',
        'place-content-center'
    ],
    // Second tile
    // chatOpen: true,
    // hasSecondTile: true
    // layout: Column 2 / Row 1
    // align: x-start y-center
    secondTileChatOpen: [
        'col-start-2 row-start-1',
        'self-center justify-self-start'
    ],
    // Second tile
    // chatOpen: false,
    // hasSecondTile: false
    // layout: Column 2 / Row 2
    // align: x-end y-end
    secondTileChatClosed: [
        'col-start-2 row-start-3',
        'place-content-end'
    ]
};
function useLocalTrackRef(source) {
    _s();
    const { localParticipant } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__C__as__useLocalParticipant$3e$__["useLocalParticipant"])();
    const publication = localParticipant.getTrackPublication(source);
    const trackRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useLocalTrackRef.useMemo[trackRef]": ()=>publication ? {
                source,
                participant: localParticipant,
                publication
            } : undefined
    }["useLocalTrackRef.useMemo[trackRef]"], [
        source,
        publication,
        localParticipant
    ]);
    return trackRef;
}
_s(useLocalTrackRef, "ObPNTkQSJCMovei9bDU6MvKcbDY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__C__as__useLocalParticipant$3e$__["useLocalParticipant"]
    ];
});
function TileLayout(param) {
    let { chatOpen } = param;
    var _agentVideoTrack_publication_dimensions, _agentVideoTrack_publication_dimensions1, _publication_dimensions, _this, _publication_dimensions1, _this1;
    _s1();
    const { state: agentState, audioTrack: agentAudioTrack, videoTrack: agentVideoTrack } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__V__as__useVoiceAssistant$3e$__["useVoiceAssistant"])();
    const [screenShareTrack] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__t__as__useTracks$3e$__["useTracks"])([
        __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$livekit$2d$client$40$2$2e$15$2e$8_$40$types$2b$dom$2d$mediacapture$2d$record$40$1$2e$0$2e$22$2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Track"].Source.ScreenShare
    ]);
    const cameraTrack = useLocalTrackRef(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$livekit$2d$client$40$2$2e$15$2e$8_$40$types$2b$dom$2d$mediacapture$2d$record$40$1$2e$0$2e$22$2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Track"].Source.Camera);
    const isCameraEnabled = cameraTrack && !cameraTrack.publication.isMuted;
    const isScreenShareEnabled = screenShareTrack && !screenShareTrack.publication.isMuted;
    const hasSecondTile = isCameraEnabled || isScreenShareEnabled;
    const animationDelay = chatOpen ? 0 : 0.15;
    const isAvatar = agentVideoTrack !== undefined;
    var _agentVideoTrack_publication_dimensions_width;
    const videoWidth = (_agentVideoTrack_publication_dimensions_width = agentVideoTrack === null || agentVideoTrack === void 0 ? void 0 : (_agentVideoTrack_publication_dimensions = agentVideoTrack.publication.dimensions) === null || _agentVideoTrack_publication_dimensions === void 0 ? void 0 : _agentVideoTrack_publication_dimensions.width) !== null && _agentVideoTrack_publication_dimensions_width !== void 0 ? _agentVideoTrack_publication_dimensions_width : 0;
    var _agentVideoTrack_publication_dimensions_height;
    const videoHeight = (_agentVideoTrack_publication_dimensions_height = agentVideoTrack === null || agentVideoTrack === void 0 ? void 0 : (_agentVideoTrack_publication_dimensions1 = agentVideoTrack.publication.dimensions) === null || _agentVideoTrack_publication_dimensions1 === void 0 ? void 0 : _agentVideoTrack_publication_dimensions1.height) !== null && _agentVideoTrack_publication_dimensions_height !== void 0 ? _agentVideoTrack_publication_dimensions_height : 0;
    var _publication_dimensions_width, _publication_dimensions_height;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "pointer-events-none fixed inset-x-0 top-8 bottom-32 z-50 md:top-12 md:bottom-40",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative mx-auto h-full max-w-2xl px-4 md:px-0",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(classNames.grid),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])([
                            'grid',
                            !chatOpen && classNames.agentChatClosed,
                            chatOpen && hasSecondTile && classNames.agentChatOpenWithSecondTile,
                            chatOpen && !hasSecondTile && classNames.agentChatOpenWithoutSecondTile
                        ]),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$motion$40$12$2e$16$2e$0_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$motion$2f$dist$2f$es$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                            mode: "popLayout",
                            children: [
                                !isAvatar && // Audio Agent
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MotionContainer, {
                                    layoutId: "agent",
                                    initial: {
                                        opacity: 0,
                                        scale: 0
                                    },
                                    animate: {
                                        opacity: 1,
                                        scale: chatOpen ? 1 : 5
                                    },
                                    transition: {
                                        ...ANIMATION_TRANSITION,
                                        delay: animationDelay
                                    },
                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('aspect-square rounded-3xl border border-transparent transition-all duration-300 overflow-hidden', chatOpen ? 'h-[90px] backdrop-blur-xl bg-black/70 border-white/20 shadow-2xl' : 'h-[400px] w-[400px]'),
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$app$2f$sphere$2d$visualizer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SphereVisualizer"], {
                                        isActive: agentState === 'speaking' || agentState === 'listening',
                                        audioLevel: 0.8
                                    }, void 0, false, {
                                        fileName: "[project]/Gyanika-UI/components/app/tile-layout.tsx",
                                        lineNumber: 130,
                                        columnNumber: 19
                                    }, this)
                                }, "agent", false, {
                                    fileName: "[project]/Gyanika-UI/components/app/tile-layout.tsx",
                                    lineNumber: 110,
                                    columnNumber: 17
                                }, this),
                                isAvatar && // Avatar Agent
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MotionContainer, {
                                    layoutId: "avatar",
                                    initial: {
                                        scale: 1,
                                        opacity: 1,
                                        maskImage: 'radial-gradient(circle, rgba(0, 0, 0, 1) 0, rgba(0, 0, 0, 1) 20px, transparent 20px)',
                                        filter: 'blur(20px)'
                                    },
                                    animate: {
                                        maskImage: 'radial-gradient(circle, rgba(0, 0, 0, 1) 0, rgba(0, 0, 0, 1) 500px, transparent 500px)',
                                        filter: 'blur(0px)',
                                        borderRadius: chatOpen ? 6 : 12
                                    },
                                    transition: {
                                        ...ANIMATION_TRANSITION,
                                        delay: animationDelay,
                                        maskImage: {
                                            duration: 1
                                        },
                                        filter: {
                                            duration: 1
                                        }
                                    },
                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('overflow-hidden bg-black drop-shadow-xl/80', chatOpen ? 'h-[90px]' : 'h-auto w-full'),
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$components$2d$CwZ8kStA$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__V__as__VideoTrack$3e$__["VideoTrack"], {
                                        width: videoWidth,
                                        height: videoHeight,
                                        trackRef: agentVideoTrack,
                                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(chatOpen && 'size-[90px] object-cover')
                                    }, void 0, false, {
                                        fileName: "[project]/Gyanika-UI/components/app/tile-layout.tsx",
                                        lineNumber: 170,
                                        columnNumber: 19
                                    }, this)
                                }, "avatar", false, {
                                    fileName: "[project]/Gyanika-UI/components/app/tile-layout.tsx",
                                    lineNumber: 139,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Gyanika-UI/components/app/tile-layout.tsx",
                            lineNumber: 107,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Gyanika-UI/components/app/tile-layout.tsx",
                        lineNumber: 99,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])([
                            'grid',
                            chatOpen && classNames.secondTileChatOpen,
                            !chatOpen && classNames.secondTileChatClosed
                        ]),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$motion$40$12$2e$16$2e$0_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$motion$2f$dist$2f$es$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                            children: (cameraTrack && isCameraEnabled || screenShareTrack && isScreenShareEnabled) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MotionContainer, {
                                layout: "position",
                                layoutId: "camera",
                                initial: {
                                    opacity: 0,
                                    scale: 0
                                },
                                animate: {
                                    opacity: 1,
                                    scale: 1
                                },
                                exit: {
                                    opacity: 0,
                                    scale: 0
                                },
                                transition: {
                                    ...ANIMATION_TRANSITION,
                                    delay: animationDelay
                                },
                                className: "drop-shadow-lg/20",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$components$2d$CwZ8kStA$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__V__as__VideoTrack$3e$__["VideoTrack"], {
                                    trackRef: cameraTrack || screenShareTrack,
                                    width: (_publication_dimensions_width = (_this = cameraTrack || screenShareTrack) === null || _this === void 0 ? void 0 : (_publication_dimensions = _this.publication.dimensions) === null || _publication_dimensions === void 0 ? void 0 : _publication_dimensions.width) !== null && _publication_dimensions_width !== void 0 ? _publication_dimensions_width : 0,
                                    height: (_publication_dimensions_height = (_this1 = cameraTrack || screenShareTrack) === null || _this1 === void 0 ? void 0 : (_publication_dimensions1 = _this1.publication.dimensions) === null || _publication_dimensions1 === void 0 ? void 0 : _publication_dimensions1.height) !== null && _publication_dimensions_height !== void 0 ? _publication_dimensions_height : 0,
                                    className: "bg-muted aspect-square w-[90px] rounded-md object-cover"
                                }, void 0, false, {
                                    fileName: "[project]/Gyanika-UI/components/app/tile-layout.tsx",
                                    lineNumber: 213,
                                    columnNumber: 19
                                }, this)
                            }, "camera", false, {
                                fileName: "[project]/Gyanika-UI/components/app/tile-layout.tsx",
                                lineNumber: 191,
                                columnNumber: 17
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/Gyanika-UI/components/app/tile-layout.tsx",
                            lineNumber: 189,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Gyanika-UI/components/app/tile-layout.tsx",
                        lineNumber: 181,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Gyanika-UI/components/app/tile-layout.tsx",
                lineNumber: 97,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/Gyanika-UI/components/app/tile-layout.tsx",
            lineNumber: 96,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Gyanika-UI/components/app/tile-layout.tsx",
        lineNumber: 95,
        columnNumber: 5
    }, this);
}
_s1(TileLayout, "OAyISiYhaAUEXALRjOmkeYC+SyE=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__V__as__useVoiceAssistant$3e$__["useVoiceAssistant"],
        __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__t__as__useTracks$3e$__["useTracks"],
        useLocalTrackRef
    ];
});
_c1 = TileLayout;
var _c, _c1;
__turbopack_context__.k.register(_c, "MotionContainer");
__turbopack_context__.k.register(_c1, "TileLayout");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Gyanika-UI/components/livekit/toggle.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Toggle",
    ()=>Toggle,
    "toggleVariants",
    ()=>toggleVariants
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$class$2d$variance$2d$authority$40$0$2e$7$2e$1$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/class-variance-authority@0.7.1/node_modules/class-variance-authority/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$toggle$40$1$2e$1$2e$10_$40$types$2b$react$2d$dom$40$19$2e$1$2e$9_$40$types$2b$react$40$19$2e$1$2e$12_$5f40$types$2b$react$40$19$2e$1_h4sxtqvq4l6rwfanqiuzgfpm4e$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toggle$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@radix-ui+react-toggle@1.1.10_@types+react-dom@19.1.9_@types+react@19.1.12__@types+react@19.1_h4sxtqvq4l6rwfanqiuzgfpm4e/node_modules/@radix-ui/react-toggle/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/lib/utils.ts [app-client] (ecmascript)");
'use client';
;
;
;
;
const toggleVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$class$2d$variance$2d$authority$40$0$2e$7$2e$1$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cva"])([
    'inline-flex items-center justify-center gap-2 rounded-full',
    'text-sm font-medium whitespace-nowrap',
    'cursor-pointer outline-none transition-[color,box-shadow,background-color]',
    'hover:bg-muted hover:text-muted-foreground',
    'disabled:pointer-events-none disabled:opacity-50',
    'data-[state=on]:bg-accent data-[state=on]:text-accent-foreground',
    'focus-visible:ring-ring/50 focus-visible:ring-[3px] focus-visible:border-ring',
    'aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive ',
    "[&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0"
], {
    variants: {
        variant: {
            default: 'backdrop-blur-md bg-white/5 border border-white/10 text-white',
            primary: 'backdrop-blur-md bg-white/10 border border-white/20 data-[state=on]:bg-red-500/80 hover:text-white text-white hover:bg-white/20 hover:data-[state=on]:bg-red-600/90',
            secondary: 'backdrop-blur-md bg-white/10 border border-white/20 data-[state=on]:bg-white/25 hover:text-white text-white hover:bg-white/20 hover:data-[state=on]:bg-white/30 data-[state=on]:border-white/30',
            outline: 'border border-white/30 backdrop-blur-md bg-white/5 shadow-xs hover:bg-white/10 hover:border-white/40 text-white'
        },
        size: {
            default: 'h-9 px-4 py-2 has-[>svg]:px-3',
            sm: 'h-8 gap-1.5 px-3 has-[>svg]:px-2.5',
            lg: 'h-10 px-6 has-[>svg]:px-4',
            icon: 'size-9'
        }
    },
    defaultVariants: {
        variant: 'default',
        size: 'default'
    }
});
function Toggle(param) {
    let { className, variant, size, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$toggle$40$1$2e$1$2e$10_$40$types$2b$react$2d$dom$40$19$2e$1$2e$9_$40$types$2b$react$40$19$2e$1$2e$12_$5f40$types$2b$react$40$19$2e$1_h4sxtqvq4l6rwfanqiuzgfpm4e$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toggle$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"], {
        "data-slot": "toggle",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(toggleVariants({
            variant,
            size,
            className
        })),
        ...props
    }, void 0, false, {
        fileName: "[project]/Gyanika-UI/components/livekit/toggle.tsx",
        lineNumber: 52,
        columnNumber: 5
    }, this);
}
_c = Toggle;
;
var _c;
__turbopack_context__.k.register(_c, "Toggle");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Gyanika-UI/components/livekit/agent-control-bar/track-toggle.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TrackToggle",
    ()=>TrackToggle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$livekit$2d$client$40$2$2e$15$2e$8_$40$types$2b$dom$2d$mediacapture$2d$record$40$1$2e$0$2e$22$2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/livekit-client@2.15.8_@types+dom-mediacapture-record@1.0.22/node_modules/livekit-client/dist/livekit-client.esm.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$phosphor$2d$icons$2b$react$40$2$2e$1$2e$10_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f40$phosphor$2d$icons$2f$react$2f$dist$2f$ssr$2f$Microphone$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@phosphor-icons+react@2.1.10_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/@phosphor-icons/react/dist/ssr/Microphone.es.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$phosphor$2d$icons$2b$react$40$2$2e$1$2e$10_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f40$phosphor$2d$icons$2f$react$2f$dist$2f$ssr$2f$MicrophoneSlash$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@phosphor-icons+react@2.1.10_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/@phosphor-icons/react/dist/ssr/MicrophoneSlash.es.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$phosphor$2d$icons$2b$react$40$2$2e$1$2e$10_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f40$phosphor$2d$icons$2f$react$2f$dist$2f$ssr$2f$MonitorArrowUp$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@phosphor-icons+react@2.1.10_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/@phosphor-icons/react/dist/ssr/MonitorArrowUp.es.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$phosphor$2d$icons$2b$react$40$2$2e$1$2e$10_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f40$phosphor$2d$icons$2f$react$2f$dist$2f$ssr$2f$Spinner$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@phosphor-icons+react@2.1.10_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/@phosphor-icons/react/dist/ssr/Spinner.es.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$phosphor$2d$icons$2b$react$40$2$2e$1$2e$10_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f40$phosphor$2d$icons$2f$react$2f$dist$2f$ssr$2f$VideoCamera$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@phosphor-icons+react@2.1.10_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/@phosphor-icons/react/dist/ssr/VideoCamera.es.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$phosphor$2d$icons$2b$react$40$2$2e$1$2e$10_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f40$phosphor$2d$icons$2f$react$2f$dist$2f$ssr$2f$VideoCameraSlash$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@phosphor-icons+react@2.1.10_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/@phosphor-icons/react/dist/ssr/VideoCameraSlash.es.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$toggle$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/components/livekit/toggle.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/lib/utils.ts [app-client] (ecmascript)");
'use client';
;
;
;
;
;
;
function getSourceIcon(source, enabled) {
    let pending = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
    if (pending) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$phosphor$2d$icons$2b$react$40$2$2e$1$2e$10_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f40$phosphor$2d$icons$2f$react$2f$dist$2f$ssr$2f$Spinner$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SpinnerIcon"];
    }
    switch(source){
        case __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$livekit$2d$client$40$2$2e$15$2e$8_$40$types$2b$dom$2d$mediacapture$2d$record$40$1$2e$0$2e$22$2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Track"].Source.Microphone:
            return enabled ? __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$phosphor$2d$icons$2b$react$40$2$2e$1$2e$10_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f40$phosphor$2d$icons$2f$react$2f$dist$2f$ssr$2f$Microphone$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MicrophoneIcon"] : __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$phosphor$2d$icons$2b$react$40$2$2e$1$2e$10_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f40$phosphor$2d$icons$2f$react$2f$dist$2f$ssr$2f$MicrophoneSlash$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MicrophoneSlashIcon"];
        case __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$livekit$2d$client$40$2$2e$15$2e$8_$40$types$2b$dom$2d$mediacapture$2d$record$40$1$2e$0$2e$22$2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Track"].Source.Camera:
            return enabled ? __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$phosphor$2d$icons$2b$react$40$2$2e$1$2e$10_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f40$phosphor$2d$icons$2f$react$2f$dist$2f$ssr$2f$VideoCamera$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VideoCameraIcon"] : __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$phosphor$2d$icons$2b$react$40$2$2e$1$2e$10_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f40$phosphor$2d$icons$2f$react$2f$dist$2f$ssr$2f$VideoCameraSlash$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VideoCameraSlashIcon"];
        case __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$livekit$2d$client$40$2$2e$15$2e$8_$40$types$2b$dom$2d$mediacapture$2d$record$40$1$2e$0$2e$22$2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Track"].Source.ScreenShare:
            return __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$phosphor$2d$icons$2b$react$40$2$2e$1$2e$10_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f40$phosphor$2d$icons$2f$react$2f$dist$2f$ssr$2f$MonitorArrowUp$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MonitorArrowUpIcon"];
        default:
            return __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"];
    }
}
function TrackToggle(param) {
    let { source, pressed, pending, className, ...props } = param;
    const IconComponent = getSourceIcon(source, pressed !== null && pressed !== void 0 ? pressed : false, pending);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$toggle$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Toggle"], {
        pressed: pressed,
        "aria-label": "Toggle ".concat(source),
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(className),
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(IconComponent, {
                weight: "bold",
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(pending && 'animate-spin')
            }, void 0, false, {
                fileName: "[project]/Gyanika-UI/components/livekit/agent-control-bar/track-toggle.tsx",
                lineNumber: 44,
                columnNumber: 7
            }, this),
            props.children
        ]
    }, void 0, true, {
        fileName: "[project]/Gyanika-UI/components/livekit/agent-control-bar/track-toggle.tsx",
        lineNumber: 43,
        columnNumber: 5
    }, this);
}
_c = TrackToggle;
var _c;
__turbopack_context__.k.register(_c, "TrackToggle");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Gyanika-UI/components/livekit/button.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Button",
    ()=>Button,
    "buttonVariants",
    ()=>buttonVariants
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$class$2d$variance$2d$authority$40$0$2e$7$2e$1$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/class-variance-authority@0.7.1/node_modules/class-variance-authority/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$slot$40$1$2e$2$2e$3_$40$types$2b$react$40$19$2e$1$2e$12_react$40$19$2e$1$2e$1$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@radix-ui+react-slot@1.2.3_@types+react@19.1.12_react@19.1.1/node_modules/@radix-ui/react-slot/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/lib/utils.ts [app-client] (ecmascript)");
;
;
;
;
const buttonVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$class$2d$variance$2d$authority$40$0$2e$7$2e$1$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cva"])([
    'text-xs font-bold tracking-wider uppercase whitespace-nowrap',
    'inline-flex items-center justify-center gap-2 shrink-0 rounded-full cursor-pointer outline-none transition-colors duration-300',
    'focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]',
    'disabled:pointer-events-none disabled:opacity-50',
    'aria-invalid:ring-destructive/20 aria-invalid:border-destructive dark:aria-invalid:ring-destructive/40 ',
    "[&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0"
], {
    variants: {
        variant: {
            default: 'backdrop-blur-md bg-white/10 text-white border border-white/20 hover:bg-white/20 focus:bg-white/20',
            destructive: [
                'backdrop-blur-md bg-red-500/80 text-white border border-red-400/30',
                'hover:bg-red-600/90 focus:bg-red-600/90 focus-visible:ring-red-500/50'
            ],
            outline: [
                'border border-white/30 backdrop-blur-md bg-white/5',
                'hover:bg-white/10 hover:border-white/40'
            ],
            primary: 'bg-primary text-primary-foreground hover:bg-primary/70 focus:bg-primary/70',
            secondary: 'backdrop-blur-md bg-white/15 text-white border border-white/20 hover:bg-white/25',
            ghost: 'hover:backdrop-blur-md hover:bg-white/10',
            link: 'text-white underline-offset-4 hover:underline'
        },
        size: {
            default: 'h-9 px-4 py-2 has-[>svg]:px-3',
            sm: 'h-8 gap-1.5 px-3 has-[>svg]:px-2.5',
            lg: 'h-10 px-6 has-[>svg]:px-4',
            icon: 'size-9'
        }
    },
    defaultVariants: {
        variant: 'default',
        size: 'default'
    }
});
function Button(param) {
    let { className, variant, size, asChild = false, ...props } = param;
    const Comp = asChild ? __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$slot$40$1$2e$2$2e$3_$40$types$2b$react$40$19$2e$1$2e$12_react$40$19$2e$1$2e$1$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Slot"] : 'button';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Comp, {
        "data-slot": "button",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(buttonVariants({
            variant,
            size,
            className
        })),
        ...props
    }, void 0, false, {
        fileName: "[project]/Gyanika-UI/components/livekit/button.tsx",
        lineNumber: 59,
        columnNumber: 5
    }, this);
}
_c = Button;
;
var _c;
__turbopack_context__.k.register(_c, "Button");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Gyanika-UI/components/livekit/agent-control-bar/chat-input.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ChatInput",
    ()=>ChatInput
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$motion$40$12$2e$16$2e$0_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$motion$2f$dist$2f$es$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/motion@12.16.0_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/motion/dist/es/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$phosphor$2d$icons$2b$react$40$2$2e$1$2e$10_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f40$phosphor$2d$icons$2f$react$2f$dist$2f$ssr$2f$PaperPlaneRight$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@phosphor-icons+react@2.1.10_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/@phosphor-icons/react/dist/ssr/PaperPlaneRight.es.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$phosphor$2d$icons$2b$react$40$2$2e$1$2e$10_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f40$phosphor$2d$icons$2f$react$2f$dist$2f$ssr$2f$Spinner$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@phosphor-icons+react@2.1.10_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/@phosphor-icons/react/dist/ssr/Spinner.es.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/components/livekit/button.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
const MOTION_PROPS = {
    variants: {
        hidden: {
            height: 0,
            opacity: 0,
            marginBottom: 0
        },
        visible: {
            height: 'auto',
            opacity: 1,
            marginBottom: 12
        }
    },
    initial: 'hidden',
    transition: {
        duration: 0.3,
        ease: 'easeOut'
    }
};
function ChatInput(param) {
    let { chatOpen, isAgentAvailable = false, onSend = async ()=>{} } = param;
    _s();
    const inputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [isSending, setIsSending] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [message, setMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const handleSubmit = async (e)=>{
        e.preventDefault();
        try {
            setIsSending(true);
            await onSend(message);
            setMessage('');
        } catch (error) {
            console.error(error);
        } finally{
            setIsSending(false);
        }
    };
    const isDisabled = isSending || !isAgentAvailable || message.trim().length === 0;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ChatInput.useEffect": ()=>{
            var // when not disabled refocus on input
            _inputRef_current;
            if (chatOpen && isAgentAvailable) return;
            (_inputRef_current = inputRef.current) === null || _inputRef_current === void 0 ? void 0 : _inputRef_current.focus();
        }
    }["ChatInput.useEffect"], [
        chatOpen,
        isAgentAvailable
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$motion$40$12$2e$16$2e$0_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$motion$2f$dist$2f$es$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
        inert: !chatOpen,
        ...MOTION_PROPS,
        animate: chatOpen ? 'visible' : 'hidden',
        className: "border-input/50 flex w-full items-start overflow-hidden border-b",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
            onSubmit: handleSubmit,
            className: "mb-3 flex grow items-end gap-2 rounded-md pl-1 text-sm",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    autoFocus: true,
                    ref: inputRef,
                    type: "text",
                    value: message,
                    disabled: !chatOpen,
                    placeholder: "Type something...",
                    onChange: (e)=>setMessage(e.target.value),
                    className: "h-8 flex-1 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                }, void 0, false, {
                    fileName: "[project]/Gyanika-UI/components/livekit/agent-control-bar/chat-input.tsx",
                    lineNumber: 74,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                    size: "icon",
                    type: "submit",
                    disabled: isDisabled,
                    variant: isDisabled ? 'secondary' : 'primary',
                    title: isSending ? 'Sending...' : 'Send',
                    className: "self-start",
                    children: isSending ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$phosphor$2d$icons$2b$react$40$2$2e$1$2e$10_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f40$phosphor$2d$icons$2f$react$2f$dist$2f$ssr$2f$Spinner$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SpinnerIcon"], {
                        className: "animate-spin",
                        weight: "bold"
                    }, void 0, false, {
                        fileName: "[project]/Gyanika-UI/components/livekit/agent-control-bar/chat-input.tsx",
                        lineNumber: 93,
                        columnNumber: 13
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$phosphor$2d$icons$2b$react$40$2$2e$1$2e$10_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f40$phosphor$2d$icons$2f$react$2f$dist$2f$ssr$2f$PaperPlaneRight$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PaperPlaneRightIcon"], {
                        weight: "bold"
                    }, void 0, false, {
                        fileName: "[project]/Gyanika-UI/components/livekit/agent-control-bar/chat-input.tsx",
                        lineNumber: 95,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Gyanika-UI/components/livekit/agent-control-bar/chat-input.tsx",
                    lineNumber: 84,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Gyanika-UI/components/livekit/agent-control-bar/chat-input.tsx",
            lineNumber: 70,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Gyanika-UI/components/livekit/agent-control-bar/chat-input.tsx",
        lineNumber: 64,
        columnNumber: 5
    }, this);
}
_s(ChatInput, "CCoBPS1baX6Ux642PInMHn3Lu4A=");
_c = ChatInput;
var _c;
__turbopack_context__.k.register(_c, "ChatInput");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Gyanika-UI/components/livekit/agent-control-bar/hooks/use-input-controls.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useInputControls",
    ()=>useInputControls
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$livekit$2d$client$40$2$2e$15$2e$8_$40$types$2b$dom$2d$mediacapture$2d$record$40$1$2e$0$2e$22$2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/livekit-client@2.15.8_@types+dom-mediacapture-record@1.0.22/node_modules/livekit-client/dist/livekit-client.esm.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__C__as__useLocalParticipant$3e$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@livekit+components-react@2.9.15_@livekit+krisp-noise-filter@0.2.16_livekit-client@2.15.8_@ty_yekyi6zrdl5hlnuib5mo4n56ga/node_modules/@livekit/components-react/dist/hooks-4Z76Vz30.mjs [app-client] (ecmascript) <export C as useLocalParticipant>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__x__as__usePersistentUserChoices$3e$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@livekit+components-react@2.9.15_@livekit+krisp-noise-filter@0.2.16_livekit-client@2.15.8_@ty_yekyi6zrdl5hlnuib5mo4n56ga/node_modules/@livekit/components-react/dist/hooks-4Z76Vz30.mjs [app-client] (ecmascript) <export x as usePersistentUserChoices>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__h__as__useTrackToggle$3e$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@livekit+components-react@2.9.15_@livekit+krisp-noise-filter@0.2.16_livekit-client@2.15.8_@ty_yekyi6zrdl5hlnuib5mo4n56ga/node_modules/@livekit/components-react/dist/hooks-4Z76Vz30.mjs [app-client] (ecmascript) <export h as useTrackToggle>");
var _s = __turbopack_context__.k.signature();
;
;
;
function useInputControls() {
    let { saveUserChoices = true, onDeviceError } = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    _s();
    const { microphoneTrack, localParticipant } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__C__as__useLocalParticipant$3e$__["useLocalParticipant"])();
    const microphoneToggle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__h__as__useTrackToggle$3e$__["useTrackToggle"])({
        source: __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$livekit$2d$client$40$2$2e$15$2e$8_$40$types$2b$dom$2d$mediacapture$2d$record$40$1$2e$0$2e$22$2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Track"].Source.Microphone,
        onDeviceError: {
            "useInputControls.useTrackToggle[microphoneToggle]": (error)=>onDeviceError === null || onDeviceError === void 0 ? void 0 : onDeviceError({
                    source: __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$livekit$2d$client$40$2$2e$15$2e$8_$40$types$2b$dom$2d$mediacapture$2d$record$40$1$2e$0$2e$22$2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Track"].Source.Microphone,
                    error
                })
        }["useInputControls.useTrackToggle[microphoneToggle]"]
    });
    const cameraToggle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__h__as__useTrackToggle$3e$__["useTrackToggle"])({
        source: __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$livekit$2d$client$40$2$2e$15$2e$8_$40$types$2b$dom$2d$mediacapture$2d$record$40$1$2e$0$2e$22$2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Track"].Source.Camera,
        onDeviceError: {
            "useInputControls.useTrackToggle[cameraToggle]": (error)=>onDeviceError === null || onDeviceError === void 0 ? void 0 : onDeviceError({
                    source: __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$livekit$2d$client$40$2$2e$15$2e$8_$40$types$2b$dom$2d$mediacapture$2d$record$40$1$2e$0$2e$22$2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Track"].Source.Camera,
                    error
                })
        }["useInputControls.useTrackToggle[cameraToggle]"]
    });
    const screenShareToggle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__h__as__useTrackToggle$3e$__["useTrackToggle"])({
        source: __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$livekit$2d$client$40$2$2e$15$2e$8_$40$types$2b$dom$2d$mediacapture$2d$record$40$1$2e$0$2e$22$2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Track"].Source.ScreenShare,
        onDeviceError: {
            "useInputControls.useTrackToggle[screenShareToggle]": (error)=>onDeviceError === null || onDeviceError === void 0 ? void 0 : onDeviceError({
                    source: __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$livekit$2d$client$40$2$2e$15$2e$8_$40$types$2b$dom$2d$mediacapture$2d$record$40$1$2e$0$2e$22$2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Track"].Source.ScreenShare,
                    error
                })
        }["useInputControls.useTrackToggle[screenShareToggle]"]
    });
    const micTrackRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useInputControls.useMemo[micTrackRef]": ()=>{
            return {
                participant: localParticipant,
                source: __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$livekit$2d$client$40$2$2e$15$2e$8_$40$types$2b$dom$2d$mediacapture$2d$record$40$1$2e$0$2e$22$2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Track"].Source.Microphone,
                publication: microphoneTrack
            };
        }
    }["useInputControls.useMemo[micTrackRef]"], [
        localParticipant,
        microphoneTrack
    ]);
    const { saveAudioInputEnabled, saveVideoInputEnabled, saveAudioInputDeviceId, saveVideoInputDeviceId } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__x__as__usePersistentUserChoices$3e$__["usePersistentUserChoices"])({
        preventSave: !saveUserChoices
    });
    const handleAudioDeviceChange = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useInputControls.useCallback[handleAudioDeviceChange]": (deviceId)=>{
            saveAudioInputDeviceId(deviceId !== null && deviceId !== void 0 ? deviceId : 'default');
        }
    }["useInputControls.useCallback[handleAudioDeviceChange]"], [
        saveAudioInputDeviceId
    ]);
    const handleVideoDeviceChange = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useInputControls.useCallback[handleVideoDeviceChange]": (deviceId)=>{
            saveVideoInputDeviceId(deviceId !== null && deviceId !== void 0 ? deviceId : 'default');
        }
    }["useInputControls.useCallback[handleVideoDeviceChange]"], [
        saveVideoInputDeviceId
    ]);
    const handleToggleCamera = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useInputControls.useCallback[handleToggleCamera]": async (enabled)=>{
            if (screenShareToggle.enabled) {
                screenShareToggle.toggle(false);
            }
            await cameraToggle.toggle(enabled);
            // persist video input enabled preference
            saveVideoInputEnabled(!cameraToggle.enabled);
        }
    }["useInputControls.useCallback[handleToggleCamera]"], [
        cameraToggle,
        screenShareToggle,
        saveVideoInputEnabled
    ]);
    const handleToggleMicrophone = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useInputControls.useCallback[handleToggleMicrophone]": async (enabled)=>{
            await microphoneToggle.toggle(enabled);
            // persist audio input enabled preference
            saveAudioInputEnabled(!microphoneToggle.enabled);
        }
    }["useInputControls.useCallback[handleToggleMicrophone]"], [
        microphoneToggle,
        saveAudioInputEnabled
    ]);
    const handleToggleScreenShare = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useInputControls.useCallback[handleToggleScreenShare]": async (enabled)=>{
            if (cameraToggle.enabled) {
                cameraToggle.toggle(false);
            }
            await screenShareToggle.toggle(enabled);
        }
    }["useInputControls.useCallback[handleToggleScreenShare]"], [
        cameraToggle,
        screenShareToggle
    ]);
    const handleMicrophoneDeviceSelectError = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useInputControls.useCallback[handleMicrophoneDeviceSelectError]": (error)=>onDeviceError === null || onDeviceError === void 0 ? void 0 : onDeviceError({
                source: __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$livekit$2d$client$40$2$2e$15$2e$8_$40$types$2b$dom$2d$mediacapture$2d$record$40$1$2e$0$2e$22$2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Track"].Source.Microphone,
                error
            })
    }["useInputControls.useCallback[handleMicrophoneDeviceSelectError]"], [
        onDeviceError
    ]);
    const handleCameraDeviceSelectError = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useInputControls.useCallback[handleCameraDeviceSelectError]": (error)=>onDeviceError === null || onDeviceError === void 0 ? void 0 : onDeviceError({
                source: __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$livekit$2d$client$40$2$2e$15$2e$8_$40$types$2b$dom$2d$mediacapture$2d$record$40$1$2e$0$2e$22$2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Track"].Source.Camera,
                error
            })
    }["useInputControls.useCallback[handleCameraDeviceSelectError]"], [
        onDeviceError
    ]);
    return {
        micTrackRef,
        cameraToggle: {
            ...cameraToggle,
            toggle: handleToggleCamera
        },
        microphoneToggle: {
            ...microphoneToggle,
            toggle: handleToggleMicrophone
        },
        screenShareToggle: {
            ...screenShareToggle,
            toggle: handleToggleScreenShare
        },
        handleAudioDeviceChange,
        handleVideoDeviceChange,
        handleMicrophoneDeviceSelectError,
        handleCameraDeviceSelectError
    };
}
_s(useInputControls, "CTGF/aNuBloyUvWF/9th28kdihg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__C__as__useLocalParticipant$3e$__["useLocalParticipant"],
        __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__h__as__useTrackToggle$3e$__["useTrackToggle"],
        __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__h__as__useTrackToggle$3e$__["useTrackToggle"],
        __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__h__as__useTrackToggle$3e$__["useTrackToggle"],
        __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__x__as__usePersistentUserChoices$3e$__["usePersistentUserChoices"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Gyanika-UI/components/livekit/agent-control-bar/hooks/use-publish-permissions.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "usePublishPermissions",
    ()=>usePublishPermissions
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$livekit$2d$client$40$2$2e$15$2e$8_$40$types$2b$dom$2d$mediacapture$2d$record$40$1$2e$0$2e$22$2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/livekit-client@2.15.8_@types+dom-mediacapture-record@1.0.22/node_modules/livekit-client/dist/livekit-client.esm.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__A__as__useLocalParticipantPermissions$3e$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@livekit+components-react@2.9.15_@livekit+krisp-noise-filter@0.2.16_livekit-client@2.15.8_@ty_yekyi6zrdl5hlnuib5mo4n56ga/node_modules/@livekit/components-react/dist/hooks-4Z76Vz30.mjs [app-client] (ecmascript) <export A as useLocalParticipantPermissions>");
var _s = __turbopack_context__.k.signature();
;
;
const trackSourceToProtocol = (source)=>{
    // NOTE: this mapping avoids importing the protocol package as that leads to a significant bundle size increase
    switch(source){
        case __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$livekit$2d$client$40$2$2e$15$2e$8_$40$types$2b$dom$2d$mediacapture$2d$record$40$1$2e$0$2e$22$2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Track"].Source.Camera:
            return 1;
        case __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$livekit$2d$client$40$2$2e$15$2e$8_$40$types$2b$dom$2d$mediacapture$2d$record$40$1$2e$0$2e$22$2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Track"].Source.Microphone:
            return 2;
        case __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$livekit$2d$client$40$2$2e$15$2e$8_$40$types$2b$dom$2d$mediacapture$2d$record$40$1$2e$0$2e$22$2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Track"].Source.ScreenShare:
            return 3;
        default:
            return 0;
    }
};
function usePublishPermissions() {
    _s();
    const localPermissions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__A__as__useLocalParticipantPermissions$3e$__["useLocalParticipantPermissions"])();
    const canPublishSource = (source)=>{
        return !!(localPermissions === null || localPermissions === void 0 ? void 0 : localPermissions.canPublish) && (localPermissions.canPublishSources.length === 0 || localPermissions.canPublishSources.includes(trackSourceToProtocol(source)));
    };
    var _localPermissions_canPublishData;
    return {
        camera: canPublishSource(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$livekit$2d$client$40$2$2e$15$2e$8_$40$types$2b$dom$2d$mediacapture$2d$record$40$1$2e$0$2e$22$2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Track"].Source.Camera),
        microphone: canPublishSource(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$livekit$2d$client$40$2$2e$15$2e$8_$40$types$2b$dom$2d$mediacapture$2d$record$40$1$2e$0$2e$22$2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Track"].Source.Microphone),
        screenShare: canPublishSource(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$livekit$2d$client$40$2$2e$15$2e$8_$40$types$2b$dom$2d$mediacapture$2d$record$40$1$2e$0$2e$22$2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Track"].Source.ScreenShare),
        data: (_localPermissions_canPublishData = localPermissions === null || localPermissions === void 0 ? void 0 : localPermissions.canPublishData) !== null && _localPermissions_canPublishData !== void 0 ? _localPermissions_canPublishData : false
    };
}
_s(usePublishPermissions, "Odic0X/xsfsczbWjAGq7cvB4uRU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__A__as__useLocalParticipantPermissions$3e$__["useLocalParticipantPermissions"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Gyanika-UI/components/livekit/select.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Select",
    ()=>Select,
    "SelectContent",
    ()=>SelectContent,
    "SelectGroup",
    ()=>SelectGroup,
    "SelectItem",
    ()=>SelectItem,
    "SelectLabel",
    ()=>SelectLabel,
    "SelectScrollDownButton",
    ()=>SelectScrollDownButton,
    "SelectScrollUpButton",
    ()=>SelectScrollUpButton,
    "SelectSeparator",
    ()=>SelectSeparator,
    "SelectTrigger",
    ()=>SelectTrigger,
    "SelectValue",
    ()=>SelectValue
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$phosphor$2d$icons$2b$react$40$2$2e$1$2e$10_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f40$phosphor$2d$icons$2f$react$2f$dist$2f$ssr$2f$CaretDown$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@phosphor-icons+react@2.1.10_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/@phosphor-icons/react/dist/ssr/CaretDown.es.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$phosphor$2d$icons$2b$react$40$2$2e$1$2e$10_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f40$phosphor$2d$icons$2f$react$2f$dist$2f$ssr$2f$CaretUp$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@phosphor-icons+react@2.1.10_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/@phosphor-icons/react/dist/ssr/CaretUp.es.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$phosphor$2d$icons$2b$react$40$2$2e$1$2e$10_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f40$phosphor$2d$icons$2f$react$2f$dist$2f$ssr$2f$Check$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@phosphor-icons+react@2.1.10_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/@phosphor-icons/react/dist/ssr/Check.es.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$select$40$2$2e$2$2e$6_$40$types$2b$react$2d$dom$40$19$2e$1$2e$9_$40$types$2b$react$40$19$2e$1$2e$12_$5f40$types$2b$react$40$19$2e$1$2e$_w5265cnngflinvsnzlwz2dyhyy$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@radix-ui+react-select@2.2.6_@types+react-dom@19.1.9_@types+react@19.1.12__@types+react@19.1._w5265cnngflinvsnzlwz2dyhyy/node_modules/@radix-ui/react-select/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/lib/utils.ts [app-client] (ecmascript)");
'use client';
;
;
;
;
function Select(param) {
    let { ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$select$40$2$2e$2$2e$6_$40$types$2b$react$2d$dom$40$19$2e$1$2e$9_$40$types$2b$react$40$19$2e$1$2e$12_$5f40$types$2b$react$40$19$2e$1$2e$_w5265cnngflinvsnzlwz2dyhyy$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"], {
        "data-slot": "select",
        ...props
    }, void 0, false, {
        fileName: "[project]/Gyanika-UI/components/livekit/select.tsx",
        lineNumber: 9,
        columnNumber: 10
    }, this);
}
_c = Select;
function SelectGroup(param) {
    let { ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$select$40$2$2e$2$2e$6_$40$types$2b$react$2d$dom$40$19$2e$1$2e$9_$40$types$2b$react$40$19$2e$1$2e$12_$5f40$types$2b$react$40$19$2e$1$2e$_w5265cnngflinvsnzlwz2dyhyy$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"], {
        "data-slot": "select-group",
        ...props
    }, void 0, false, {
        fileName: "[project]/Gyanika-UI/components/livekit/select.tsx",
        lineNumber: 13,
        columnNumber: 10
    }, this);
}
_c1 = SelectGroup;
function SelectValue(param) {
    let { ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$select$40$2$2e$2$2e$6_$40$types$2b$react$2d$dom$40$19$2e$1$2e$9_$40$types$2b$react$40$19$2e$1$2e$12_$5f40$types$2b$react$40$19$2e$1$2e$_w5265cnngflinvsnzlwz2dyhyy$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Value"], {
        "data-slot": "select-value",
        ...props
    }, void 0, false, {
        fileName: "[project]/Gyanika-UI/components/livekit/select.tsx",
        lineNumber: 17,
        columnNumber: 10
    }, this);
}
_c2 = SelectValue;
function SelectTrigger(param) {
    let { className, size = 'default', children, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$select$40$2$2e$2$2e$6_$40$types$2b$react$2d$dom$40$19$2e$1$2e$9_$40$types$2b$react$40$19$2e$1$2e$12_$5f40$types$2b$react$40$19$2e$1$2e$_w5265cnngflinvsnzlwz2dyhyy$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Trigger"], {
        "data-slot": "select-trigger",
        "data-size": size,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])([
            'flex w-fit cursor-pointer items-center justify-between gap-2',
            'rounded-full px-3 py-2 text-sm whitespace-nowrap',
            'bg-muted transition-[color,border,background-color]',
            'disabled:cursor-not-allowed disabled:opacity-50',
            'focus-visible:border-ring focus-visible:ring-ring/50 hover:bg-foreground/10 focus:bg-foreground/10 outline-none focus-visible:ring-[3px]',
            'aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive',
            'data-[placeholder]:text-muted-foreground',
            'data-[size=default]:h-9 data-[size=sm]:h-8',
            '*:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2',
            "[&:not([class*='text-'])_svg:not([class*='text-'])]:text-muted-foreground",
            "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
        ], className),
        ...props,
        children: [
            children,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$select$40$2$2e$2$2e$6_$40$types$2b$react$2d$dom$40$19$2e$1$2e$9_$40$types$2b$react$40$19$2e$1$2e$12_$5f40$types$2b$react$40$19$2e$1$2e$_w5265cnngflinvsnzlwz2dyhyy$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Icon"], {
                asChild: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$phosphor$2d$icons$2b$react$40$2$2e$1$2e$10_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f40$phosphor$2d$icons$2f$react$2f$dist$2f$ssr$2f$CaretDown$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CaretDownIcon"], {
                    weight: "bold",
                    className: "size-4 transition-colors"
                }, void 0, false, {
                    fileName: "[project]/Gyanika-UI/components/livekit/select.tsx",
                    lineNumber: 52,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Gyanika-UI/components/livekit/select.tsx",
                lineNumber: 51,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Gyanika-UI/components/livekit/select.tsx",
        lineNumber: 29,
        columnNumber: 5
    }, this);
}
_c3 = SelectTrigger;
function SelectContent(param) {
    let { className, children, position = 'popper', ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$select$40$2$2e$2$2e$6_$40$types$2b$react$2d$dom$40$19$2e$1$2e$9_$40$types$2b$react$40$19$2e$1$2e$12_$5f40$types$2b$react$40$19$2e$1$2e$_w5265cnngflinvsnzlwz2dyhyy$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Portal"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$select$40$2$2e$2$2e$6_$40$types$2b$react$2d$dom$40$19$2e$1$2e$9_$40$types$2b$react$40$19$2e$1$2e$12_$5f40$types$2b$react$40$19$2e$1$2e$_w5265cnngflinvsnzlwz2dyhyy$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Content"], {
            "data-slot": "select-content",
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])([
                'bg-popover text-popover-foreground relative z-50 overflow-x-hidden overflow-y-auto rounded-md border drop-shadow-xl/5',
                'max-h-(--radix-select-content-available-height) min-w-[8rem]',
                'origin-(--radix-select-content-transform-origin)',
                'data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95',
                'data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95',
                'data-[side=top]:slide-in-from-bottom-2',
                'data-[side=right]:slide-in-from-left-2',
                'data-[side=bottom]:slide-in-from-top-2',
                'data-[side=left]:slide-in-from-right-2'
            ], position === 'popper' && 'data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1', className),
            position: position,
            ...props,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SelectScrollUpButton, {}, void 0, false, {
                    fileName: "[project]/Gyanika-UI/components/livekit/select.tsx",
                    lineNumber: 87,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$select$40$2$2e$2$2e$6_$40$types$2b$react$2d$dom$40$19$2e$1$2e$9_$40$types$2b$react$40$19$2e$1$2e$12_$5f40$types$2b$react$40$19$2e$1$2e$_w5265cnngflinvsnzlwz2dyhyy$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Viewport"], {
                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('p-1', position === 'popper' && 'h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)] scroll-my-1'),
                    children: children
                }, void 0, false, {
                    fileName: "[project]/Gyanika-UI/components/livekit/select.tsx",
                    lineNumber: 88,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SelectScrollDownButton, {}, void 0, false, {
                    fileName: "[project]/Gyanika-UI/components/livekit/select.tsx",
                    lineNumber: 97,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Gyanika-UI/components/livekit/select.tsx",
            lineNumber: 66,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Gyanika-UI/components/livekit/select.tsx",
        lineNumber: 65,
        columnNumber: 5
    }, this);
}
_c4 = SelectContent;
function SelectLabel(param) {
    let { className, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$select$40$2$2e$2$2e$6_$40$types$2b$react$2d$dom$40$19$2e$1$2e$9_$40$types$2b$react$40$19$2e$1$2e$12_$5f40$types$2b$react$40$19$2e$1$2e$_w5265cnngflinvsnzlwz2dyhyy$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Label"], {
        "data-slot": "select-label",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('text-muted-foreground px-2 py-1.5 text-xs', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Gyanika-UI/components/livekit/select.tsx",
        lineNumber: 105,
        columnNumber: 5
    }, this);
}
_c5 = SelectLabel;
function SelectItem(param) {
    let { className, children, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$select$40$2$2e$2$2e$6_$40$types$2b$react$2d$dom$40$19$2e$1$2e$9_$40$types$2b$react$40$19$2e$1$2e$12_$5f40$types$2b$react$40$19$2e$1$2e$_w5265cnngflinvsnzlwz2dyhyy$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Item"], {
        "data-slot": "select-item",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])([
            'relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none',
            'cursor-pointer disabled:cursor-not-allowed',
            'focus:bg-accent focus:text-accent-foreground',
            'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
            '*:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2',
            "[&_svg:not([class*='text-'])]:text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
        ], className),
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "absolute right-2 flex size-3.5 items-center justify-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$select$40$2$2e$2$2e$6_$40$types$2b$react$2d$dom$40$19$2e$1$2e$9_$40$types$2b$react$40$19$2e$1$2e$12_$5f40$types$2b$react$40$19$2e$1$2e$_w5265cnngflinvsnzlwz2dyhyy$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ItemIndicator"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$phosphor$2d$icons$2b$react$40$2$2e$1$2e$10_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f40$phosphor$2d$icons$2f$react$2f$dist$2f$ssr$2f$Check$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CheckIcon"], {
                        className: "size-4",
                        weight: "bold"
                    }, void 0, false, {
                        fileName: "[project]/Gyanika-UI/components/livekit/select.tsx",
                        lineNumber: 136,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Gyanika-UI/components/livekit/select.tsx",
                    lineNumber: 135,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Gyanika-UI/components/livekit/select.tsx",
                lineNumber: 134,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$select$40$2$2e$2$2e$6_$40$types$2b$react$2d$dom$40$19$2e$1$2e$9_$40$types$2b$react$40$19$2e$1$2e$12_$5f40$types$2b$react$40$19$2e$1$2e$_w5265cnngflinvsnzlwz2dyhyy$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ItemText"], {
                children: children
            }, void 0, false, {
                fileName: "[project]/Gyanika-UI/components/livekit/select.tsx",
                lineNumber: 139,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Gyanika-UI/components/livekit/select.tsx",
        lineNumber: 119,
        columnNumber: 5
    }, this);
}
_c6 = SelectItem;
function SelectSeparator(param) {
    let { className, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$select$40$2$2e$2$2e$6_$40$types$2b$react$2d$dom$40$19$2e$1$2e$9_$40$types$2b$react$40$19$2e$1$2e$12_$5f40$types$2b$react$40$19$2e$1$2e$_w5265cnngflinvsnzlwz2dyhyy$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Separator"], {
        "data-slot": "select-separator",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('bg-border pointer-events-none -mx-1 my-1 h-px', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Gyanika-UI/components/livekit/select.tsx",
        lineNumber: 149,
        columnNumber: 5
    }, this);
}
_c7 = SelectSeparator;
function SelectScrollUpButton(param) {
    let { className, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$select$40$2$2e$2$2e$6_$40$types$2b$react$2d$dom$40$19$2e$1$2e$9_$40$types$2b$react$40$19$2e$1$2e$12_$5f40$types$2b$react$40$19$2e$1$2e$_w5265cnngflinvsnzlwz2dyhyy$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollUpButton"], {
        "data-slot": "select-scroll-up-button",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('flex cursor-default items-center justify-center py-1', className),
        ...props,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$phosphor$2d$icons$2b$react$40$2$2e$1$2e$10_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f40$phosphor$2d$icons$2f$react$2f$dist$2f$ssr$2f$CaretUp$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CaretUpIcon"], {
            className: "size-4",
            weight: "bold"
        }, void 0, false, {
            fileName: "[project]/Gyanika-UI/components/livekit/select.tsx",
            lineNumber: 167,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Gyanika-UI/components/livekit/select.tsx",
        lineNumber: 162,
        columnNumber: 5
    }, this);
}
_c8 = SelectScrollUpButton;
function SelectScrollDownButton(param) {
    let { className, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$select$40$2$2e$2$2e$6_$40$types$2b$react$2d$dom$40$19$2e$1$2e$9_$40$types$2b$react$40$19$2e$1$2e$12_$5f40$types$2b$react$40$19$2e$1$2e$_w5265cnngflinvsnzlwz2dyhyy$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$select$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollDownButton"], {
        "data-slot": "select-scroll-down-button",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('flex cursor-default items-center justify-center py-1', className),
        ...props,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$phosphor$2d$icons$2b$react$40$2$2e$1$2e$10_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f40$phosphor$2d$icons$2f$react$2f$dist$2f$ssr$2f$CaretDown$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CaretDownIcon"], {
            className: "size-4",
            weight: "bold"
        }, void 0, false, {
            fileName: "[project]/Gyanika-UI/components/livekit/select.tsx",
            lineNumber: 182,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Gyanika-UI/components/livekit/select.tsx",
        lineNumber: 177,
        columnNumber: 5
    }, this);
}
_c9 = SelectScrollDownButton;
;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9;
__turbopack_context__.k.register(_c, "Select");
__turbopack_context__.k.register(_c1, "SelectGroup");
__turbopack_context__.k.register(_c2, "SelectValue");
__turbopack_context__.k.register(_c3, "SelectTrigger");
__turbopack_context__.k.register(_c4, "SelectContent");
__turbopack_context__.k.register(_c5, "SelectLabel");
__turbopack_context__.k.register(_c6, "SelectItem");
__turbopack_context__.k.register(_c7, "SelectSeparator");
__turbopack_context__.k.register(_c8, "SelectScrollUpButton");
__turbopack_context__.k.register(_c9, "SelectScrollDownButton");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Gyanika-UI/components/livekit/agent-control-bar/track-device-select.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TrackDeviceSelect",
    ()=>TrackDeviceSelect
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$class$2d$variance$2d$authority$40$0$2e$7$2e$1$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/class-variance-authority@0.7.1/node_modules/class-variance-authority/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$contexts$2d$BGRNBsB8$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__w__as__useMaybeRoomContext$3e$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@livekit+components-react@2.9.15_@livekit+krisp-noise-filter@0.2.16_livekit-client@2.15.8_@ty_yekyi6zrdl5hlnuib5mo4n56ga/node_modules/@livekit/components-react/dist/contexts-BGRNBsB8.mjs [app-client] (ecmascript) <export w as useMaybeRoomContext>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__e__as__useMediaDeviceSelect$3e$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@livekit+components-react@2.9.15_@livekit+krisp-noise-filter@0.2.16_livekit-client@2.15.8_@ty_yekyi6zrdl5hlnuib5mo4n56ga/node_modules/@livekit/components-react/dist/hooks-4Z76Vz30.mjs [app-client] (ecmascript) <export e as useMediaDeviceSelect>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/components/livekit/select.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/lib/utils.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
const selectVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$class$2d$variance$2d$authority$40$0$2e$7$2e$1$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cva"])('w-full rounded-full px-3 py-2 text-sm cursor-pointer disabled:not-allowed', {
    variants: {
        size: {
            default: 'w-[180px]',
            sm: 'w-auto'
        }
    },
    defaultVariants: {
        size: 'default'
    }
});
function TrackDeviceSelect(param) {
    let { kind, track, size = 'default', requestPermissions = false, onMediaDeviceError, onDeviceListChange, onActiveDeviceChange, ...props } = param;
    _s();
    const room = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$contexts$2d$BGRNBsB8$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__w__as__useMaybeRoomContext$3e$__["useMaybeRoomContext"])();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [requestPermissionsState, setRequestPermissionsState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(requestPermissions);
    const { devices, activeDeviceId, setActiveMediaDevice } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__e__as__useMediaDeviceSelect$3e$__["useMediaDeviceSelect"])({
        room,
        kind,
        track,
        requestPermissions: requestPermissionsState,
        onError: onMediaDeviceError
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TrackDeviceSelect.useEffect": ()=>{
            onDeviceListChange === null || onDeviceListChange === void 0 ? void 0 : onDeviceListChange(devices);
        }
    }["TrackDeviceSelect.useEffect"], [
        devices,
        onDeviceListChange
    ]);
    // When the select opens, ensure that media devices are re-requested in case when they were last
    // requested, permissions were not granted
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "TrackDeviceSelect.useLayoutEffect": ()=>{
            if (open) {
                setRequestPermissionsState(true);
            }
        }
    }["TrackDeviceSelect.useLayoutEffect"], [
        open
    ]);
    const handleActiveDeviceChange = (deviceId)=>{
        setActiveMediaDevice(deviceId);
        onActiveDeviceChange === null || onActiveDeviceChange === void 0 ? void 0 : onActiveDeviceChange(deviceId);
    };
    const filteredDevices = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "TrackDeviceSelect.useMemo[filteredDevices]": ()=>devices.filter({
                "TrackDeviceSelect.useMemo[filteredDevices]": (d)=>d.deviceId !== ''
            }["TrackDeviceSelect.useMemo[filteredDevices]"])
    }["TrackDeviceSelect.useMemo[filteredDevices]"], [
        devices
    ]);
    if (filteredDevices.length < 2) {
        return null;
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Select"], {
        open: open,
        value: activeDeviceId,
        onOpenChange: setOpen,
        onValueChange: handleActiveDeviceChange,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SelectTrigger"], {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(selectVariants({
                    size
                }), props.className),
                children: size !== 'sm' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SelectValue"], {
                    className: "font-mono text-sm",
                    placeholder: "Select a ".concat(kind)
                }, void 0, false, {
                    fileName: "[project]/Gyanika-UI/components/livekit/agent-control-bar/track-device-select.tsx",
                    lineNumber: 94,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/Gyanika-UI/components/livekit/agent-control-bar/track-device-select.tsx",
                lineNumber: 92,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SelectContent"], {
                children: filteredDevices.map((device)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SelectItem"], {
                        value: device.deviceId,
                        className: "font-mono text-xs",
                        children: device.label
                    }, device.deviceId, false, {
                        fileName: "[project]/Gyanika-UI/components/livekit/agent-control-bar/track-device-select.tsx",
                        lineNumber: 99,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/Gyanika-UI/components/livekit/agent-control-bar/track-device-select.tsx",
                lineNumber: 97,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Gyanika-UI/components/livekit/agent-control-bar/track-device-select.tsx",
        lineNumber: 86,
        columnNumber: 5
    }, this);
}
_s(TrackDeviceSelect, "E+buNOuz+Ui5zQlfRq7iZZV1LRc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$contexts$2d$BGRNBsB8$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__w__as__useMaybeRoomContext$3e$__["useMaybeRoomContext"],
        __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__e__as__useMediaDeviceSelect$3e$__["useMediaDeviceSelect"]
    ];
});
_c = TrackDeviceSelect;
var _c;
__turbopack_context__.k.register(_c, "TrackDeviceSelect");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Gyanika-UI/components/livekit/agent-control-bar/track-selector.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TrackSelector",
    ()=>TrackSelector
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$components$2d$CwZ8kStA$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__B__as__BarVisualizer$3e$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@livekit+components-react@2.9.15_@livekit+krisp-noise-filter@0.2.16_livekit-client@2.15.8_@ty_yekyi6zrdl5hlnuib5mo4n56ga/node_modules/@livekit/components-react/dist/components-CwZ8kStA.mjs [app-client] (ecmascript) <export B as BarVisualizer>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$agent$2d$control$2d$bar$2f$track$2d$device$2d$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/components/livekit/agent-control-bar/track-device-select.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$agent$2d$control$2d$bar$2f$track$2d$toggle$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/components/livekit/agent-control-bar/track-toggle.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/lib/utils.ts [app-client] (ecmascript)");
'use client';
;
;
;
;
;
function TrackSelector(param) {
    let { kind, source, pressed, pending, disabled, className, audioTrackRef, onPressedChange, onMediaDeviceError, onActiveDeviceChange } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('flex items-center gap-0', className),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$agent$2d$control$2d$bar$2f$track$2d$toggle$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TrackToggle"], {
                size: "icon",
                variant: "primary",
                source: source,
                pressed: pressed,
                pending: pending,
                disabled: disabled,
                onPressedChange: onPressedChange,
                className: "peer/track group/track has-[.audiovisualizer]:w-auto has-[~_button]:rounded-r-none has-[~_button]:pr-2 has-[~_button]:pl-3",
                children: audioTrackRef && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$components$2d$CwZ8kStA$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__B__as__BarVisualizer$3e$__["BarVisualizer"], {
                    barCount: 3,
                    options: {
                        minHeight: 5
                    },
                    trackRef: audioTrackRef,
                    className: "audiovisualizer flex h-6 w-auto items-center justify-center gap-0.5",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])([
                            'h-full w-0.5 origin-center rounded-2xl',
                            'group-data-[state=on]/track:bg-foreground group-data-[state=off]/track:bg-destructive',
                            'data-lk-muted:bg-muted'
                        ])
                    }, void 0, false, {
                        fileName: "[project]/Gyanika-UI/components/livekit/agent-control-bar/track-selector.tsx",
                        lineNumber: 56,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Gyanika-UI/components/livekit/agent-control-bar/track-selector.tsx",
                    lineNumber: 50,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/Gyanika-UI/components/livekit/agent-control-bar/track-selector.tsx",
                lineNumber: 39,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("hr", {
                className: "bg-border peer-data-[state=off]/track:bg-destructive/20 relative z-10 -mr-px hidden h-4 w-px border-none has-[~_button]:block"
            }, void 0, false, {
                fileName: "[project]/Gyanika-UI/components/livekit/agent-control-bar/track-selector.tsx",
                lineNumber: 66,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$agent$2d$control$2d$bar$2f$track$2d$device$2d$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TrackDeviceSelect"], {
                size: "sm",
                kind: kind,
                requestPermissions: false,
                onMediaDeviceError: onMediaDeviceError,
                onActiveDeviceChange: onActiveDeviceChange,
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])([
                    'rounded-l-none pl-2',
                    'peer-data-[state=off]/track:text-destructive',
                    'hover:text-foreground focus:text-foreground',
                    'hover:peer-data-[state=off]/track:text-foreground',
                    'focus:peer-data-[state=off]/track:text-destructive'
                ])
            }, void 0, false, {
                fileName: "[project]/Gyanika-UI/components/livekit/agent-control-bar/track-selector.tsx",
                lineNumber: 67,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Gyanika-UI/components/livekit/agent-control-bar/track-selector.tsx",
        lineNumber: 38,
        columnNumber: 5
    }, this);
}
_c = TrackSelector;
var _c;
__turbopack_context__.k.register(_c, "TrackSelector");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Gyanika-UI/components/livekit/agent-control-bar/agent-control-bar.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AgentControlBar",
    ()=>AgentControlBar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$livekit$2d$client$40$2$2e$15$2e$8_$40$types$2b$dom$2d$mediacapture$2d$record$40$1$2e$0$2e$22$2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/livekit-client@2.15.8_@types+dom-mediacapture-record@1.0.22/node_modules/livekit-client/dist/livekit-client.esm.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__w__as__useChat$3e$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@livekit+components-react@2.9.15_@livekit+krisp-noise-filter@0.2.16_livekit-client@2.15.8_@ty_yekyi6zrdl5hlnuib5mo4n56ga/node_modules/@livekit/components-react/dist/hooks-4Z76Vz30.mjs [app-client] (ecmascript) <export w as useChat>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__M__as__useRemoteParticipants$3e$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@livekit+components-react@2.9.15_@livekit+krisp-noise-filter@0.2.16_livekit-client@2.15.8_@ty_yekyi6zrdl5hlnuib5mo4n56ga/node_modules/@livekit/components-react/dist/hooks-4Z76Vz30.mjs [app-client] (ecmascript) <export M as useRemoteParticipants>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$phosphor$2d$icons$2b$react$40$2$2e$1$2e$10_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f40$phosphor$2d$icons$2f$react$2f$dist$2f$ssr$2f$ChatText$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@phosphor-icons+react@2.1.10_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/@phosphor-icons/react/dist/ssr/ChatText.es.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$phosphor$2d$icons$2b$react$40$2$2e$1$2e$10_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f40$phosphor$2d$icons$2f$react$2f$dist$2f$ssr$2f$PhoneDisconnect$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@phosphor-icons+react@2.1.10_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/@phosphor-icons/react/dist/ssr/PhoneDisconnect.es.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$app$2f$session$2d$provider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/components/app/session-provider.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$agent$2d$control$2d$bar$2f$track$2d$toggle$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/components/livekit/agent-control-bar/track-toggle.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/components/livekit/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$toggle$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/components/livekit/toggle.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/lib/utils.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$agent$2d$control$2d$bar$2f$chat$2d$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/components/livekit/agent-control-bar/chat-input.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$agent$2d$control$2d$bar$2f$hooks$2f$use$2d$input$2d$controls$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/components/livekit/agent-control-bar/hooks/use-input-controls.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$agent$2d$control$2d$bar$2f$hooks$2f$use$2d$publish$2d$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/components/livekit/agent-control-bar/hooks/use-publish-permissions.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$agent$2d$control$2d$bar$2f$track$2d$selector$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/components/livekit/agent-control-bar/track-selector.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
;
;
;
;
;
function AgentControlBar(param) {
    let { controls, saveUserChoices = true, className, onDisconnect, onDeviceError, onChatOpenChange, ...props } = param;
    _s();
    const { send } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__w__as__useChat$3e$__["useChat"])();
    const participants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__M__as__useRemoteParticipants$3e$__["useRemoteParticipants"])();
    const [chatOpen, setChatOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const publishPermissions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$agent$2d$control$2d$bar$2f$hooks$2f$use$2d$publish$2d$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePublishPermissions"])();
    const { isSessionActive, endSession } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$app$2f$session$2d$provider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSession"])();
    const { micTrackRef, cameraToggle, microphoneToggle, screenShareToggle, handleAudioDeviceChange, handleVideoDeviceChange, handleMicrophoneDeviceSelectError, handleCameraDeviceSelectError } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$agent$2d$control$2d$bar$2f$hooks$2f$use$2d$input$2d$controls$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useInputControls"])({
        onDeviceError,
        saveUserChoices
    });
    const handleSendMessage = async (message)=>{
        await send(message);
    };
    const handleToggleTranscript = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AgentControlBar.useCallback[handleToggleTranscript]": (open)=>{
            setChatOpen(open);
            onChatOpenChange === null || onChatOpenChange === void 0 ? void 0 : onChatOpenChange(open);
        }
    }["AgentControlBar.useCallback[handleToggleTranscript]"], [
        onChatOpenChange,
        setChatOpen
    ]);
    const handleDisconnect = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AgentControlBar.useCallback[handleDisconnect]": async ()=>{
            endSession();
            onDisconnect === null || onDisconnect === void 0 ? void 0 : onDisconnect();
        }
    }["AgentControlBar.useCallback[handleDisconnect]"], [
        endSession,
        onDisconnect
    ]);
    var _controls_leave, _controls_microphone, _controls_screenShare, _controls_camera, _controls_chat;
    const visibleControls = {
        leave: (_controls_leave = controls === null || controls === void 0 ? void 0 : controls.leave) !== null && _controls_leave !== void 0 ? _controls_leave : true,
        microphone: (_controls_microphone = controls === null || controls === void 0 ? void 0 : controls.microphone) !== null && _controls_microphone !== void 0 ? _controls_microphone : publishPermissions.microphone,
        screenShare: (_controls_screenShare = controls === null || controls === void 0 ? void 0 : controls.screenShare) !== null && _controls_screenShare !== void 0 ? _controls_screenShare : publishPermissions.screenShare,
        camera: (_controls_camera = controls === null || controls === void 0 ? void 0 : controls.camera) !== null && _controls_camera !== void 0 ? _controls_camera : publishPermissions.camera,
        chat: (_controls_chat = controls === null || controls === void 0 ? void 0 : controls.chat) !== null && _controls_chat !== void 0 ? _controls_chat : publishPermissions.data
    };
    const isAgentAvailable = participants.some((p)=>p.isAgent);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "aria-label": "Voice assistant controls",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('flex flex-col rounded-[28px] p-4 backdrop-blur-xl bg-black/60 border border-white/10 shadow-2xl', className),
        ...props,
        children: [
            visibleControls.chat && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$agent$2d$control$2d$bar$2f$chat$2d$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ChatInput"], {
                chatOpen: chatOpen,
                isAgentAvailable: isAgentAvailable,
                onSend: handleSendMessage
            }, void 0, false, {
                fileName: "[project]/Gyanika-UI/components/livekit/agent-control-bar/agent-control-bar.tsx",
                lineNumber: 99,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex gap-1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex grow gap-1",
                        children: [
                            visibleControls.microphone && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$agent$2d$control$2d$bar$2f$track$2d$selector$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TrackSelector"], {
                                kind: "audioinput",
                                "aria-label": "Toggle microphone",
                                source: __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$livekit$2d$client$40$2$2e$15$2e$8_$40$types$2b$dom$2d$mediacapture$2d$record$40$1$2e$0$2e$22$2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Track"].Source.Microphone,
                                pressed: microphoneToggle.enabled,
                                disabled: microphoneToggle.pending,
                                audioTrackRef: micTrackRef,
                                onPressedChange: microphoneToggle.toggle,
                                onMediaDeviceError: handleMicrophoneDeviceSelectError,
                                onActiveDeviceChange: handleAudioDeviceChange
                            }, void 0, false, {
                                fileName: "[project]/Gyanika-UI/components/livekit/agent-control-bar/agent-control-bar.tsx",
                                lineNumber: 110,
                                columnNumber: 13
                            }, this),
                            visibleControls.camera && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$agent$2d$control$2d$bar$2f$track$2d$selector$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TrackSelector"], {
                                kind: "videoinput",
                                "aria-label": "Toggle camera",
                                source: __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$livekit$2d$client$40$2$2e$15$2e$8_$40$types$2b$dom$2d$mediacapture$2d$record$40$1$2e$0$2e$22$2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Track"].Source.Camera,
                                pressed: cameraToggle.enabled,
                                pending: cameraToggle.pending,
                                disabled: cameraToggle.pending,
                                onPressedChange: cameraToggle.toggle,
                                onMediaDeviceError: handleCameraDeviceSelectError,
                                onActiveDeviceChange: handleVideoDeviceChange
                            }, void 0, false, {
                                fileName: "[project]/Gyanika-UI/components/livekit/agent-control-bar/agent-control-bar.tsx",
                                lineNumber: 125,
                                columnNumber: 13
                            }, this),
                            visibleControls.screenShare && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$agent$2d$control$2d$bar$2f$track$2d$toggle$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TrackToggle"], {
                                size: "icon",
                                variant: "secondary",
                                "aria-label": "Toggle screen share",
                                source: __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$livekit$2d$client$40$2$2e$15$2e$8_$40$types$2b$dom$2d$mediacapture$2d$record$40$1$2e$0$2e$22$2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Track"].Source.ScreenShare,
                                pressed: screenShareToggle.enabled,
                                disabled: screenShareToggle.pending,
                                onPressedChange: screenShareToggle.toggle
                            }, void 0, false, {
                                fileName: "[project]/Gyanika-UI/components/livekit/agent-control-bar/agent-control-bar.tsx",
                                lineNumber: 140,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$toggle$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Toggle"], {
                                size: "icon",
                                variant: "secondary",
                                "aria-label": "Toggle transcript",
                                pressed: chatOpen,
                                onPressedChange: handleToggleTranscript,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$phosphor$2d$icons$2b$react$40$2$2e$1$2e$10_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f40$phosphor$2d$icons$2f$react$2f$dist$2f$ssr$2f$ChatText$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ChatTextIcon"], {
                                    weight: "bold"
                                }, void 0, false, {
                                    fileName: "[project]/Gyanika-UI/components/livekit/agent-control-bar/agent-control-bar.tsx",
                                    lineNumber: 159,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/Gyanika-UI/components/livekit/agent-control-bar/agent-control-bar.tsx",
                                lineNumber: 152,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Gyanika-UI/components/livekit/agent-control-bar/agent-control-bar.tsx",
                        lineNumber: 107,
                        columnNumber: 9
                    }, this),
                    visibleControls.leave && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                        variant: "destructive",
                        onClick: handleDisconnect,
                        disabled: !isSessionActive,
                        className: "font-mono",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$phosphor$2d$icons$2b$react$40$2$2e$1$2e$10_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f40$phosphor$2d$icons$2f$react$2f$dist$2f$ssr$2f$PhoneDisconnect$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PhoneDisconnectIcon"], {
                                weight: "bold"
                            }, void 0, false, {
                                fileName: "[project]/Gyanika-UI/components/livekit/agent-control-bar/agent-control-bar.tsx",
                                lineNumber: 171,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "hidden md:inline",
                                children: "END CALL"
                            }, void 0, false, {
                                fileName: "[project]/Gyanika-UI/components/livekit/agent-control-bar/agent-control-bar.tsx",
                                lineNumber: 172,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "inline md:hidden",
                                children: "END"
                            }, void 0, false, {
                                fileName: "[project]/Gyanika-UI/components/livekit/agent-control-bar/agent-control-bar.tsx",
                                lineNumber: 173,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Gyanika-UI/components/livekit/agent-control-bar/agent-control-bar.tsx",
                        lineNumber: 165,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Gyanika-UI/components/livekit/agent-control-bar/agent-control-bar.tsx",
                lineNumber: 106,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Gyanika-UI/components/livekit/agent-control-bar/agent-control-bar.tsx",
        lineNumber: 89,
        columnNumber: 5
    }, this);
}
_s(AgentControlBar, "tecgMW4mHCYEvEdDK+nms8gJHfA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__w__as__useChat$3e$__["useChat"],
        __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__M__as__useRemoteParticipants$3e$__["useRemoteParticipants"],
        __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$agent$2d$control$2d$bar$2f$hooks$2f$use$2d$publish$2d$permissions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePublishPermissions"],
        __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$app$2f$session$2d$provider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSession"],
        __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$agent$2d$control$2d$bar$2f$hooks$2f$use$2d$input$2d$controls$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useInputControls"]
    ];
});
_c = AgentControlBar;
var _c;
__turbopack_context__.k.register(_c, "AgentControlBar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Gyanika-UI/hooks/useChatMessages.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useChatMessages",
    ()=>useChatMessages
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__w__as__useChat$3e$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@livekit+components-react@2.9.15_@livekit+krisp-noise-filter@0.2.16_livekit-client@2.15.8_@ty_yekyi6zrdl5hlnuib5mo4n56ga/node_modules/@livekit/components-react/dist/hooks-4Z76Vz30.mjs [app-client] (ecmascript) <export w as useChat>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$contexts$2d$BGRNBsB8$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__f__as__useRoomContext$3e$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@livekit+components-react@2.9.15_@livekit+krisp-noise-filter@0.2.16_livekit-client@2.15.8_@ty_yekyi6zrdl5hlnuib5mo4n56ga/node_modules/@livekit/components-react/dist/contexts-BGRNBsB8.mjs [app-client] (ecmascript) <export f as useRoomContext>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$5f$__as__useTranscriptions$3e$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@livekit+components-react@2.9.15_@livekit+krisp-noise-filter@0.2.16_livekit-client@2.15.8_@ty_yekyi6zrdl5hlnuib5mo4n56ga/node_modules/@livekit/components-react/dist/hooks-4Z76Vz30.mjs [app-client] (ecmascript) <export _ as useTranscriptions>");
var _s = __turbopack_context__.k.signature();
;
;
function transcriptionToChatMessage(textStream, room) {
    return {
        id: textStream.streamInfo.id,
        timestamp: textStream.streamInfo.timestamp,
        message: textStream.text,
        from: textStream.participantInfo.identity === room.localParticipant.identity ? room.localParticipant : Array.from(room.remoteParticipants.values()).find((p)=>p.identity === textStream.participantInfo.identity)
    };
}
function useChatMessages() {
    _s();
    const chat = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__w__as__useChat$3e$__["useChat"])();
    const room = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$contexts$2d$BGRNBsB8$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__f__as__useRoomContext$3e$__["useRoomContext"])();
    const transcriptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$5f$__as__useTranscriptions$3e$__["useTranscriptions"])();
    const mergedTranscriptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useChatMessages.useMemo[mergedTranscriptions]": ()=>{
            const merged = [
                ...transcriptions.map({
                    "useChatMessages.useMemo[mergedTranscriptions]": (transcription)=>transcriptionToChatMessage(transcription, room)
                }["useChatMessages.useMemo[mergedTranscriptions]"]),
                ...chat.chatMessages
            ];
            return merged.sort({
                "useChatMessages.useMemo[mergedTranscriptions]": (a, b)=>a.timestamp - b.timestamp
            }["useChatMessages.useMemo[mergedTranscriptions]"]);
        }
    }["useChatMessages.useMemo[mergedTranscriptions]"], [
        transcriptions,
        chat.chatMessages,
        room
    ]);
    return mergedTranscriptions;
}
_s(useChatMessages, "XXAE18e3IYxe2Tj2UwcHlBjIFcU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__w__as__useChat$3e$__["useChat"],
        __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$contexts$2d$BGRNBsB8$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__f__as__useRoomContext$3e$__["useRoomContext"],
        __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$5f$__as__useTranscriptions$3e$__["useTranscriptions"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Gyanika-UI/hooks/useConnectionTimout.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useConnectionTimeout",
    ()=>useConnectionTimeout
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$contexts$2d$BGRNBsB8$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__f__as__useRoomContext$3e$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@livekit+components-react@2.9.15_@livekit+krisp-noise-filter@0.2.16_livekit-client@2.15.8_@ty_yekyi6zrdl5hlnuib5mo4n56ga/node_modules/@livekit/components-react/dist/contexts-BGRNBsB8.mjs [app-client] (ecmascript) <export f as useRoomContext>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__V__as__useVoiceAssistant$3e$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@livekit+components-react@2.9.15_@livekit+krisp-noise-filter@0.2.16_livekit-client@2.15.8_@ty_yekyi6zrdl5hlnuib5mo4n56ga/node_modules/@livekit/components-react/dist/hooks-4Z76Vz30.mjs [app-client] (ecmascript) <export V as useVoiceAssistant>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$alert$2d$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/components/livekit/alert-toast.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
function isAgentAvailable(agentState) {
    return agentState == 'listening' || agentState == 'thinking' || agentState == 'speaking';
}
function useConnectionTimeout() {
    let timout = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 20_000;
    _s();
    const room = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$contexts$2d$BGRNBsB8$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__f__as__useRoomContext$3e$__["useRoomContext"])();
    const { state: agentState } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__V__as__useVoiceAssistant$3e$__["useVoiceAssistant"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useConnectionTimeout.useEffect": ()=>{
            const timeout = setTimeout({
                "useConnectionTimeout.useEffect.timeout": ()=>{
                    if (!isAgentAvailable(agentState)) {
                        const reason = agentState === 'connecting' ? 'Agent did not join the room. ' : 'Agent connected but did not complete initializing. ';
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$alert$2d$toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toastAlert"])({
                            title: 'Session ended',
                            description: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "w-full",
                                children: [
                                    reason,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        href: "https://docs.livekit.io/agents/start/voice-ai/",
                                        className: "whitespace-nowrap underline",
                                        children: "See quickstart guide"
                                    }, void 0, false, {
                                        fileName: "[project]/Gyanika-UI/hooks/useConnectionTimout.tsx",
                                        lineNumber: 26,
                                        columnNumber: 15
                                    }, this),
                                    "."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Gyanika-UI/hooks/useConnectionTimout.tsx",
                                lineNumber: 24,
                                columnNumber: 13
                            }, this)
                        });
                        room.disconnect();
                    }
                }
            }["useConnectionTimeout.useEffect.timeout"], timout);
            return ({
                "useConnectionTimeout.useEffect": ()=>clearTimeout(timeout)
            })["useConnectionTimeout.useEffect"];
        }
    }["useConnectionTimeout.useEffect"], [
        agentState,
        room,
        timout
    ]);
}
_s(useConnectionTimeout, "eJmT38z75fHyHX+lh5QZJ24F/uE=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$contexts$2d$BGRNBsB8$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__f__as__useRoomContext$3e$__["useRoomContext"],
        __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$hooks$2d$4Z76Vz30$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__V__as__useVoiceAssistant$3e$__["useVoiceAssistant"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Gyanika-UI/hooks/useDebug.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useDebugMode",
    ()=>useDebugMode
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$livekit$2d$client$40$2$2e$15$2e$8_$40$types$2b$dom$2d$mediacapture$2d$record$40$1$2e$0$2e$22$2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/livekit-client@2.15.8_@types+dom-mediacapture-record@1.0.22/node_modules/livekit-client/dist/livekit-client.esm.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$contexts$2d$BGRNBsB8$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__f__as__useRoomContext$3e$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@livekit+components-react@2.9.15_@livekit+krisp-noise-filter@0.2.16_livekit-client@2.15.8_@ty_yekyi6zrdl5hlnuib5mo4n56ga/node_modules/@livekit/components-react/dist/contexts-BGRNBsB8.mjs [app-client] (ecmascript) <export f as useRoomContext>");
var _s = __turbopack_context__.k.signature();
;
;
;
const useDebugMode = function() {
    let options = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    _s();
    const room = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$contexts$2d$BGRNBsB8$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__f__as__useRoomContext$3e$__["useRoomContext"])();
    var _options_logLevel;
    const logLevel = (_options_logLevel = options.logLevel) !== null && _options_logLevel !== void 0 ? _options_logLevel : 'debug';
    var _options_enabled;
    const enabled = (_options_enabled = options.enabled) !== null && _options_enabled !== void 0 ? _options_enabled : true;
    __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"]({
        "useDebugMode.useEffect": ()=>{
            if (!enabled) {
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$livekit$2d$client$40$2$2e$15$2e$8_$40$types$2b$dom$2d$mediacapture$2d$record$40$1$2e$0$2e$22$2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setLogLevel"])('silent');
                return;
            }
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$livekit$2d$client$40$2$2e$15$2e$8_$40$types$2b$dom$2d$mediacapture$2d$record$40$1$2e$0$2e$22$2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setLogLevel"])(logLevel !== null && logLevel !== void 0 ? logLevel : 'debug');
            // @ts-expect-error this is a global variable
            window.__lk_room = room;
            return ({
                "useDebugMode.useEffect": ()=>{
                    // @ts-expect-error this is a global variable
                    window.__lk_room = undefined;
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$livekit$2d$client$40$2$2e$15$2e$8_$40$types$2b$dom$2d$mediacapture$2d$record$40$1$2e$0$2e$22$2f$node_modules$2f$livekit$2d$client$2f$dist$2f$livekit$2d$client$2e$esm$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setLogLevel"])('silent');
                }
            })["useDebugMode.useEffect"];
        }
    }["useDebugMode.useEffect"], [
        room,
        enabled,
        logLevel
    ]);
};
_s(useDebugMode, "2NV+dXnyamrPK9LXoGRflc+bZfU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$contexts$2d$BGRNBsB8$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__f__as__useRoomContext$3e$__["useRoomContext"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Gyanika-UI/components/livekit/scroll-area/hooks/useAutoScroll.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useAutoScroll",
    ()=>useAutoScroll
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
const AUTO_SCROLL_THRESHOLD_PX = 100;
function useAutoScroll(scrollContentContainer) {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useAutoScroll.useEffect": ()=>{
            function scrollToBottom() {
                if (!scrollContentContainer) return;
                const distanceFromBottom = scrollContentContainer.scrollHeight - scrollContentContainer.clientHeight - scrollContentContainer.scrollTop;
                if (distanceFromBottom < AUTO_SCROLL_THRESHOLD_PX) {
                    scrollContentContainer.scrollTop = scrollContentContainer.scrollHeight;
                }
            }
            if (scrollContentContainer && scrollContentContainer.firstElementChild) {
                const resizeObserver = new ResizeObserver(scrollToBottom);
                resizeObserver.observe(scrollContentContainer.firstElementChild);
                scrollToBottom();
                return ({
                    "useAutoScroll.useEffect": ()=>resizeObserver.disconnect()
                })["useAutoScroll.useEffect"];
            }
        }
    }["useAutoScroll.useEffect"], [
        scrollContentContainer
    ]);
}
_s(useAutoScroll, "OD7bBpZva5O2jO+Puf00hKivP7c=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Gyanika-UI/components/livekit/scroll-area/scroll-area.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ScrollArea",
    ()=>ScrollArea
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$scroll$2d$area$2f$hooks$2f$useAutoScroll$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/components/livekit/scroll-area/hooks/useAutoScroll.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/lib/utils.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
const ScrollArea = /*#__PURE__*/ _s((0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c = _s(function ScrollArea(param, ref) {
    let { className, children } = param;
    _s();
    const scrollContentRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$scroll$2d$area$2f$hooks$2f$useAutoScroll$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAutoScroll"])(scrollContentRef.current);
    const mergedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ScrollArea.ScrollArea.useCallback[mergedRef]": (node)=>{
            scrollContentRef.current = node;
            if (typeof ref === 'function') {
                ref(node);
            } else if (ref) {
                ref.current = node;
            }
        }
    }["ScrollArea.ScrollArea.useCallback[mergedRef]"], [
        ref
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: mergedRef,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('overflow-y-scroll scroll-smooth', className),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: children
        }, void 0, false, {
            fileName: "[project]/Gyanika-UI/components/livekit/scroll-area/scroll-area.tsx",
            lineNumber: 35,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Gyanika-UI/components/livekit/scroll-area/scroll-area.tsx",
        lineNumber: 34,
        columnNumber: 5
    }, this);
}, "j9OR0l/hsrpX0tNHnqgzojtdvz8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$scroll$2d$area$2f$hooks$2f$useAutoScroll$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAutoScroll"]
    ];
})), "j9OR0l/hsrpX0tNHnqgzojtdvz8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$scroll$2d$area$2f$hooks$2f$useAutoScroll$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAutoScroll"]
    ];
});
_c1 = ScrollArea;
var _c, _c1;
__turbopack_context__.k.register(_c, "ScrollArea$forwardRef");
__turbopack_context__.k.register(_c1, "ScrollArea");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Gyanika-UI/components/app/session-view.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Fade",
    ()=>Fade,
    "SessionView",
    ()=>SessionView
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$motion$40$12$2e$16$2e$0_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$motion$2f$dist$2f$es$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/motion@12.16.0_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/motion/dist/es/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$app$2f$chat$2d$transcript$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/components/app/chat-transcript.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$app$2f$preconnect$2d$message$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/components/app/preconnect-message.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$app$2f$tile$2d$layout$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/components/app/tile-layout.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$agent$2d$control$2d$bar$2f$agent$2d$control$2d$bar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/components/livekit/agent-control-bar/agent-control-bar.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$hooks$2f$useChatMessages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/hooks/useChatMessages.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$hooks$2f$useConnectionTimout$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/hooks/useConnectionTimout.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$hooks$2f$useDebug$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/hooks/useDebug.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/lib/utils.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$scroll$2d$area$2f$scroll$2d$area$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/components/livekit/scroll-area/scroll-area.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
;
;
;
const MotionBottom = __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$motion$40$12$2e$16$2e$0_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$motion$2f$dist$2f$es$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].create('div');
_c = MotionBottom;
const IN_DEVELOPMENT = ("TURBOPACK compile-time value", "development") !== 'production';
const BOTTOM_VIEW_MOTION_PROPS = {
    variants: {
        visible: {
            opacity: 1,
            translateY: '0%'
        },
        hidden: {
            opacity: 0,
            translateY: '100%'
        }
    },
    initial: 'hidden',
    animate: 'visible',
    exit: 'hidden',
    transition: {
        duration: 0.3,
        delay: 0.5,
        ease: 'easeOut'
    }
};
function Fade(param) {
    let { top = false, bottom = false, className } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('from-background pointer-events-none h-4 bg-linear-to-b to-transparent', top && 'bg-linear-to-b', bottom && 'bg-linear-to-t', className)
    }, void 0, false, {
        fileName: "[project]/Gyanika-UI/components/app/session-view.tsx",
        lineNumber: 51,
        columnNumber: 5
    }, this);
}
_c1 = Fade;
const SessionView = (param)=>{
    let { appConfig, ...props } = param;
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$hooks$2f$useConnectionTimout$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useConnectionTimeout"])(200_000);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$hooks$2f$useDebug$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDebugMode"])({
        enabled: IN_DEVELOPMENT
    });
    const messages = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$hooks$2f$useChatMessages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useChatMessages"])();
    const [chatOpen, setChatOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const scrollAreaRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const controls = {
        leave: true,
        microphone: true,
        chat: appConfig.supportsChatInput,
        camera: appConfig.supportsVideoInput,
        screenShare: appConfig.supportsVideoInput
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SessionView.useEffect": ()=>{
            var _lastMessage_from;
            const lastMessage = messages.at(-1);
            const lastMessageIsLocal = (lastMessage === null || lastMessage === void 0 ? void 0 : (_lastMessage_from = lastMessage.from) === null || _lastMessage_from === void 0 ? void 0 : _lastMessage_from.isLocal) === true;
            if (scrollAreaRef.current && lastMessageIsLocal) {
                scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
            }
        }
    }["SessionView.useEffect"], [
        messages
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "relative z-10 h-full w-full overflow-hidden",
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])('fixed inset-0 grid grid-cols-1 grid-rows-1', !chatOpen && 'pointer-events-none'),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-x-4 top-0 h-40 bg-gradient-to-b from-black/20 via-transparent to-transparent pointer-events-none"
                    }, void 0, false, {
                        fileName: "[project]/Gyanika-UI/components/app/session-view.tsx",
                        lineNumber: 102,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$scroll$2d$area$2f$scroll$2d$area$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollArea"], {
                        ref: scrollAreaRef,
                        className: "px-4 pt-40 pb-[150px] md:px-6 md:pb-[180px]",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$app$2f$chat$2d$transcript$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ChatTranscript"], {
                            hidden: !chatOpen,
                            messages: messages,
                            className: "mx-auto max-w-2xl space-y-3 transition-opacity duration-300 ease-out"
                        }, void 0, false, {
                            fileName: "[project]/Gyanika-UI/components/app/session-view.tsx",
                            lineNumber: 104,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/Gyanika-UI/components/app/session-view.tsx",
                        lineNumber: 103,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/Gyanika-UI/components/app/session-view.tsx",
                lineNumber: 96,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$app$2f$tile$2d$layout$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TileLayout"], {
                chatOpen: chatOpen
            }, void 0, false, {
                fileName: "[project]/Gyanika-UI/components/app/session-view.tsx",
                lineNumber: 113,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MotionBottom, {
                ...BOTTOM_VIEW_MOTION_PROPS,
                className: "fixed inset-x-3 bottom-0 z-50 md:inset-x-12",
                children: [
                    appConfig.isPreConnectBufferEnabled && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$app$2f$preconnect$2d$message$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PreConnectMessage"], {
                        messages: messages,
                        className: "pb-4"
                    }, void 0, false, {
                        fileName: "[project]/Gyanika-UI/components/app/session-view.tsx",
                        lineNumber: 121,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative mx-auto max-w-2xl pb-3 md:pb-12",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute inset-x-0 top-0 h-4 -translate-y-full bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none"
                            }, void 0, false, {
                                fileName: "[project]/Gyanika-UI/components/app/session-view.tsx",
                                lineNumber: 124,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$agent$2d$control$2d$bar$2f$agent$2d$control$2d$bar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AgentControlBar"], {
                                controls: controls,
                                onChatOpenChange: setChatOpen
                            }, void 0, false, {
                                fileName: "[project]/Gyanika-UI/components/app/session-view.tsx",
                                lineNumber: 125,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Gyanika-UI/components/app/session-view.tsx",
                        lineNumber: 123,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/Gyanika-UI/components/app/session-view.tsx",
                lineNumber: 116,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/Gyanika-UI/components/app/session-view.tsx",
        lineNumber: 94,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(SessionView, "jKvwGE5/RzaS5MJNtDJlfhYbt0s=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$hooks$2f$useConnectionTimout$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useConnectionTimeout"],
        __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$hooks$2f$useDebug$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDebugMode"],
        __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$hooks$2f$useChatMessages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useChatMessages"]
    ];
});
_c2 = SessionView;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "MotionBottom");
__turbopack_context__.k.register(_c1, "Fade");
__turbopack_context__.k.register(_c2, "SessionView");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Gyanika-UI/components/app/welcome-view.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "WelcomeView",
    ()=>WelcomeView
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/components/livekit/button.tsx [app-client] (ecmascript)");
;
;
function WelcomeImage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "mb-6 p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            width: "80",
            height: "80",
            viewBox: "0 0 64 64",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            className: "text-orange-600",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M15 24V40C15 40.7957 14.6839 41.5587 14.1213 42.1213C13.5587 42.6839 12.7956 43 12 43C11.2044 43 10.4413 42.6839 9.87868 42.1213C9.31607 41.5587 9 40.7957 9 40V24C9 23.2044 9.31607 22.4413 9.87868 21.8787C10.4413 21.3161 11.2044 21 12 21C12.7956 21 13.5587 21.3161 14.1213 21.8787C14.6839 22.4413 15 23.2044 15 24ZM22 5C21.2044 5 20.4413 5.31607 19.8787 5.87868C19.3161 6.44129 19 7.20435 19 8V56C19 56.7957 19.3161 57.5587 19.8787 58.1213C20.4413 58.6839 21.2044 59 22 59C22.7956 59 23.5587 58.6839 24.1213 58.1213C24.6839 57.5587 25 56.7957 25 56V8C25 7.20435 24.6839 6.44129 24.1213 5.87868C23.5587 5.31607 22.7956 5 22 5ZM32 13C31.2044 13 30.4413 13.3161 29.8787 13.8787C29.3161 14.4413 29 15.2044 29 16V48C29 48.7957 29.3161 49.5587 29.8787 50.1213C30.4413 50.6839 31.2044 51 32 51C32.7956 51 33.5587 50.6839 34.1213 50.1213C34.6839 49.5587 35 48.7957 35 48V16C35 15.2044 34.6839 14.4413 34.1213 13.8787C33.5587 13.3161 32.7956 13 32 13ZM42 21C41.2043 21 40.4413 21.3161 39.8787 21.8787C39.3161 22.4413 39 23.2044 39 24V40C39 40.7957 39.3161 41.5587 39.8787 42.1213C40.4413 42.6839 41.2043 43 42 43C42.7957 43 43.5587 42.6839 44.1213 42.1213C44.6839 41.5587 45 40.7957 45 40V24C45 23.2044 44.6839 22.4413 44.1213 21.8787C43.5587 21.3161 42.7957 21 42 21ZM52 17C51.2043 17 50.4413 17.3161 49.8787 17.8787C49.3161 18.4413 49 19.2044 49 20V44C49 44.7957 49.3161 45.5587 49.8787 46.1213C50.4413 46.6839 51.2043 47 52 47C52.7957 47 53.5587 46.6839 54.1213 46.1213C54.6839 45.5587 55 44.7957 55 44V20C55 19.2044 54.6839 18.4413 54.1213 17.8787C53.5587 17.3161 52.7957 17 52 17Z",
                fill: "currentColor"
            }, void 0, false, {
                fileName: "[project]/Gyanika-UI/components/app/welcome-view.tsx",
                lineNumber: 14,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/Gyanika-UI/components/app/welcome-view.tsx",
            lineNumber: 6,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Gyanika-UI/components/app/welcome-view.tsx",
        lineNumber: 5,
        columnNumber: 5
    }, this);
}
_c = WelcomeImage;
const WelcomeView = (param)=>{
    let { startButtonText, onStartCall, ref } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: "relative z-10",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "flex flex-col items-center justify-center text-center px-4",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(WelcomeImage, {}, void 0, false, {
                    fileName: "[project]/Gyanika-UI/components/app/welcome-view.tsx",
                    lineNumber: 36,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    className: "max-w-2xl mb-8 text-3xl md:text-4xl lg:text-5xl font-bold text-white drop-shadow-[0_4px_8px_rgba(0,0,0,0.3)] leading-tight",
                    children: "Talk To Your Study Helper Gyanika"
                }, void 0, false, {
                    fileName: "[project]/Gyanika-UI/components/app/welcome-view.tsx",
                    lineNumber: 38,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                    variant: "primary",
                    size: "lg",
                    onClick: onStartCall,
                    className: "mt-2 px-12 py-6 text-base font-semibold tracking-wide bg-white/90 hover:bg-white text-gray-800 shadow-2xl hover:shadow-3xl transition-all duration-300 border-0 relative z-20 cursor-pointer backdrop-blur-sm",
                    children: startButtonText
                }, void 0, false, {
                    fileName: "[project]/Gyanika-UI/components/app/welcome-view.tsx",
                    lineNumber: 42,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/Gyanika-UI/components/app/welcome-view.tsx",
            lineNumber: 35,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/Gyanika-UI/components/app/welcome-view.tsx",
        lineNumber: 34,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_c1 = WelcomeView;
var _c, _c1;
__turbopack_context__.k.register(_c, "WelcomeImage");
__turbopack_context__.k.register(_c1, "WelcomeView");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Gyanika-UI/components/app/view-controller.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ViewController",
    ()=>ViewController
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$motion$40$12$2e$16$2e$0_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$motion$2f$dist$2f$es$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/motion@12.16.0_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/motion/dist/es/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$motion$40$12$2e$16$2e$0_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$motion$2f$dist$2f$es$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/motion@12.16.0_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/motion/dist/es/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$contexts$2d$BGRNBsB8$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__f__as__useRoomContext$3e$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@livekit+components-react@2.9.15_@livekit+krisp-noise-filter@0.2.16_livekit-client@2.15.8_@ty_yekyi6zrdl5hlnuib5mo4n56ga/node_modules/@livekit/components-react/dist/contexts-BGRNBsB8.mjs [app-client] (ecmascript) <export f as useRoomContext>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$app$2f$session$2d$provider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/components/app/session-provider.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$app$2f$session$2d$view$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/components/app/session-view.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$app$2f$welcome$2d$view$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/components/app/welcome-view.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
const MotionWelcomeView = __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$motion$40$12$2e$16$2e$0_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$motion$2f$dist$2f$es$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].create(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$app$2f$welcome$2d$view$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WelcomeView"]);
_c = MotionWelcomeView;
const MotionSessionView = __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$motion$40$12$2e$16$2e$0_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$motion$2f$dist$2f$es$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].create(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$app$2f$session$2d$view$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SessionView"]);
_c1 = MotionSessionView;
const VIEW_MOTION_PROPS = {
    variants: {
        visible: {
            opacity: 1
        },
        hidden: {
            opacity: 0
        }
    },
    initial: 'hidden',
    animate: 'visible',
    exit: 'hidden',
    transition: {
        duration: 0.5,
        ease: 'linear'
    }
};
function ViewController() {
    _s();
    const room = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$contexts$2d$BGRNBsB8$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__f__as__useRoomContext$3e$__["useRoomContext"])();
    const isSessionActiveRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const { appConfig, isSessionActive, startSession } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$app$2f$session$2d$provider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSession"])();
    // animation handler holds a reference to stale isSessionActive value
    isSessionActiveRef.current = isSessionActive;
    // disconnect room after animation completes
    const handleAnimationComplete = ()=>{
        if (!isSessionActiveRef.current && room.state !== 'disconnected') {
            room.disconnect();
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$motion$40$12$2e$16$2e$0_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$motion$2f$dist$2f$es$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
        mode: "wait",
        children: [
            !isSessionActive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MotionWelcomeView, {
                ...VIEW_MOTION_PROPS,
                startButtonText: appConfig.startButtonText,
                onStartCall: startSession
            }, "welcome", false, {
                fileName: "[project]/Gyanika-UI/components/app/view-controller.tsx",
                lineNumber: 50,
                columnNumber: 9
            }, this),
            isSessionActive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MotionSessionView, {
                ...VIEW_MOTION_PROPS,
                appConfig: appConfig,
                onAnimationComplete: handleAnimationComplete
            }, "session-view", false, {
                fileName: "[project]/Gyanika-UI/components/app/view-controller.tsx",
                lineNumber: 59,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Gyanika-UI/components/app/view-controller.tsx",
        lineNumber: 47,
        columnNumber: 5
    }, this);
}
_s(ViewController, "fxoGwiQnf8logrLSrpgy6SM5VD8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$contexts$2d$BGRNBsB8$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__f__as__useRoomContext$3e$__["useRoomContext"],
        __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$app$2f$session$2d$provider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSession"]
    ];
});
_c2 = ViewController;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "MotionWelcomeView");
__turbopack_context__.k.register(_c1, "MotionSessionView");
__turbopack_context__.k.register(_c2, "ViewController");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Gyanika-UI/components/livekit/toaster.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Toaster",
    ()=>Toaster
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$2d$themes$40$0$2e$4$2e$6_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next-themes@0.4.6_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next-themes/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$sonner$40$2$2e$0$2e$7_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/sonner@2.0.7_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/sonner/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$phosphor$2d$icons$2b$react$40$2$2e$1$2e$10_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f40$phosphor$2d$icons$2f$react$2f$dist$2f$ssr$2f$Warning$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@phosphor-icons+react@2.1.10_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/@phosphor-icons/react/dist/ssr/Warning.es.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
function Toaster(param) {
    let { ...props } = param;
    _s();
    const { theme = 'system' } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$2d$themes$40$0$2e$4$2e$6_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTheme"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$sonner$40$2$2e$0$2e$7_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Toaster"], {
        theme: theme,
        className: "toaster group",
        position: "top-center",
        icons: {
            warning: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$phosphor$2d$icons$2b$react$40$2$2e$1$2e$10_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f40$phosphor$2d$icons$2f$react$2f$dist$2f$ssr$2f$Warning$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WarningIcon"], {
                weight: "bold"
            }, void 0, false, {
                fileName: "[project]/Gyanika-UI/components/livekit/toaster.tsx",
                lineNumber: 16,
                columnNumber: 18
            }, void 0)
        },
        style: {
            '--normal-bg': 'var(--popover)',
            '--normal-text': 'var(--popover-foreground)',
            '--normal-border': 'var(--border)'
        },
        ...props
    }, void 0, false, {
        fileName: "[project]/Gyanika-UI/components/livekit/toaster.tsx",
        lineNumber: 11,
        columnNumber: 5
    }, this);
}
_s(Toaster, "bbCbBsvL7+LiaR8ofHlkcwveh/Y=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$2d$themes$40$0$2e$4$2e$6_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTheme"]
    ];
});
_c = Toaster;
var _c;
__turbopack_context__.k.register(_c, "Toaster");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Gyanika-UI/components/app/animated-background.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AnimatedBackground",
    ()=>AnimatedBackground
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
const COLORS = [
    'rgba(255, 160, 100, 0.8)',
    'rgba(255, 140, 80, 0.7)',
    'rgba(200, 120, 70, 0.6)',
    'rgba(255, 180, 120, 0.9)',
    'rgba(180, 100, 60, 0.7)',
    'rgba(50, 50, 50, 0.8)'
];
const AnimatedBackground = ()=>{
    _s();
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const particlesRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const animationFrameRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AnimatedBackground.useEffect": ()=>{
            const canvas = canvasRef.current;
            if (!canvas) return;
            const ctx = canvas.getContext('2d');
            if (!ctx) return;
            // Set canvas size
            const resizeCanvas = {
                "AnimatedBackground.useEffect.resizeCanvas": ()=>{
                    canvas.width = window.innerWidth;
                    canvas.height = window.innerHeight;
                }
            }["AnimatedBackground.useEffect.resizeCanvas"];
            resizeCanvas();
            window.addEventListener('resize', resizeCanvas);
            // Initialize particles
            const initParticles = {
                "AnimatedBackground.useEffect.initParticles": ()=>{
                    const particles = [];
                    const numParticles = 150;
                    for(let i = 0; i < numParticles; i++){
                        particles.push({
                            x: Math.random() * 400 - 200,
                            y: Math.random() * 400 - 200,
                            z: Math.random() * 400 - 200,
                            vx: (Math.random() - 0.5) * 0.5,
                            vy: (Math.random() - 0.5) * 0.5,
                            vz: (Math.random() - 0.5) * 0.5,
                            size: Math.random() * 3 + 1,
                            opacity: Math.random() * 0.5 + 0.3,
                            color: COLORS[Math.floor(Math.random() * COLORS.length)]
                        });
                    }
                    particlesRef.current = particles;
                }
            }["AnimatedBackground.useEffect.initParticles"];
            initParticles();
            // Animation loop
            const animate = {
                "AnimatedBackground.useEffect.animate": ()=>{
                    ctx.fillStyle = 'rgba(220, 210, 200, 0.1)';
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                    const centerX = canvas.width / 2;
                    const centerY = canvas.height / 2;
                    // Draw 3D cube wireframe
                    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
                    ctx.lineWidth = 1;
                    const cubeSize = 300;
                    const rotationSpeed = Date.now() * 0.0001;
                    const drawCube = {
                        "AnimatedBackground.useEffect.animate.drawCube": (size, rotation)=>{
                            const cos = Math.cos(rotation);
                            const sin = Math.sin(rotation);
                            // Define cube vertices
                            const vertices = [
                                [
                                    -size,
                                    -size,
                                    -size
                                ],
                                [
                                    size,
                                    -size,
                                    -size
                                ],
                                [
                                    size,
                                    size,
                                    -size
                                ],
                                [
                                    -size,
                                    size,
                                    -size
                                ],
                                [
                                    -size,
                                    -size,
                                    size
                                ],
                                [
                                    size,
                                    -size,
                                    size
                                ],
                                [
                                    size,
                                    size,
                                    size
                                ],
                                [
                                    -size,
                                    size,
                                    size
                                ]
                            ];
                            // Project 3D to 2D with rotation
                            const projected = vertices.map({
                                "AnimatedBackground.useEffect.animate.drawCube.projected": (param)=>{
                                    let [x, y, z] = param;
                                    // Rotate around Y axis
                                    const rotX = x * cos - z * sin;
                                    const rotZ = x * sin + z * cos;
                                    // Rotate around X axis
                                    const rotY = y * Math.cos(rotation * 0.7) - rotZ * Math.sin(rotation * 0.7);
                                    const finalZ = y * Math.sin(rotation * 0.7) + rotZ * Math.cos(rotation * 0.7);
                                    const scale = 200 / (200 + finalZ);
                                    return {
                                        x: centerX + rotX * scale,
                                        y: centerY + rotY * scale
                                    };
                                }
                            }["AnimatedBackground.useEffect.animate.drawCube.projected"]);
                            // Draw cube edges
                            const edges = [
                                [
                                    0,
                                    1
                                ],
                                [
                                    1,
                                    2
                                ],
                                [
                                    2,
                                    3
                                ],
                                [
                                    3,
                                    0
                                ],
                                [
                                    4,
                                    5
                                ],
                                [
                                    5,
                                    6
                                ],
                                [
                                    6,
                                    7
                                ],
                                [
                                    7,
                                    4
                                ],
                                [
                                    0,
                                    4
                                ],
                                [
                                    1,
                                    5
                                ],
                                [
                                    2,
                                    6
                                ],
                                [
                                    3,
                                    7
                                ]
                            ];
                            ctx.beginPath();
                            edges.forEach({
                                "AnimatedBackground.useEffect.animate.drawCube": (param)=>{
                                    let [start, end] = param;
                                    ctx.moveTo(projected[start].x, projected[start].y);
                                    ctx.lineTo(projected[end].x, projected[end].y);
                                }
                            }["AnimatedBackground.useEffect.animate.drawCube"]);
                            ctx.stroke();
                        }
                    }["AnimatedBackground.useEffect.animate.drawCube"];
                    drawCube(cubeSize, rotationSpeed);
                    // Update and draw particles
                    particlesRef.current.forEach({
                        "AnimatedBackground.useEffect.animate": (particle)=>{
                            // Update position
                            particle.x += particle.vx;
                            particle.y += particle.vy;
                            particle.z += particle.vz;
                            // Bounce off boundaries
                            if (Math.abs(particle.x) > 200) particle.vx *= -1;
                            if (Math.abs(particle.y) > 200) particle.vy *= -1;
                            if (Math.abs(particle.z) > 200) particle.vz *= -1;
                            // Project 3D to 2D
                            const scale = 200 / (200 + particle.z);
                            const x2d = centerX + particle.x * scale;
                            const y2d = centerY + particle.y * scale;
                            const size2d = Math.max(0.1, particle.size * scale);
                            // Draw particle only if valid
                            if (size2d > 0 && isFinite(x2d) && isFinite(y2d)) {
                                ctx.fillStyle = particle.color;
                                ctx.globalAlpha = particle.opacity * scale;
                                ctx.beginPath();
                                ctx.arc(x2d, y2d, size2d, 0, Math.PI * 2);
                                ctx.fill();
                            }
                        }
                    }["AnimatedBackground.useEffect.animate"]);
                    ctx.globalAlpha = 1;
                    animationFrameRef.current = requestAnimationFrame(animate);
                }
            }["AnimatedBackground.useEffect.animate"];
            animate();
            return ({
                "AnimatedBackground.useEffect": ()=>{
                    window.removeEventListener('resize', resizeCanvas);
                    if (animationFrameRef.current) {
                        cancelAnimationFrame(animationFrameRef.current);
                    }
                }
            })["AnimatedBackground.useEffect"];
        }
    }["AnimatedBackground.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 -z-10 overflow-hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 bg-[#dcd2c8]"
            }, void 0, false, {
                fileName: "[project]/Gyanika-UI/components/app/animated-background.tsx",
                lineNumber: 188,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                ref: canvasRef,
                className: "absolute inset-0 blur-[20px]",
                style: {
                    mixBlendMode: 'normal'
                }
            }, void 0, false, {
                fileName: "[project]/Gyanika-UI/components/app/animated-background.tsx",
                lineNumber: 189,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#dcd2c8]/30 backdrop-blur-md"
            }, void 0, false, {
                fileName: "[project]/Gyanika-UI/components/app/animated-background.tsx",
                lineNumber: 194,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/Gyanika-UI/components/app/animated-background.tsx",
        lineNumber: 187,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(AnimatedBackground, "6PpvaNwmUxZoGab6d6qCazrjpts=");
_c = AnimatedBackground;
var _c;
__turbopack_context__.k.register(_c, "AnimatedBackground");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Gyanika-UI/components/app/app.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "App",
    ()=>App
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/next@15.5.2_react-dom@19.1.1_react@19.1.1__react@19.1.1/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$components$2d$CwZ8kStA$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__R__as__RoomAudioRenderer$3e$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@livekit+components-react@2.9.15_@livekit+krisp-noise-filter@0.2.16_livekit-client@2.15.8_@ty_yekyi6zrdl5hlnuib5mo4n56ga/node_modules/@livekit/components-react/dist/components-CwZ8kStA.mjs [app-client] (ecmascript) <export R as RoomAudioRenderer>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$components$2d$CwZ8kStA$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__q__as__StartAudio$3e$__ = __turbopack_context__.i("[project]/Gyanika-UI/node_modules/.pnpm/@livekit+components-react@2.9.15_@livekit+krisp-noise-filter@0.2.16_livekit-client@2.15.8_@ty_yekyi6zrdl5hlnuib5mo4n56ga/node_modules/@livekit/components-react/dist/components-CwZ8kStA.mjs [app-client] (ecmascript) <export q as StartAudio>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$app$2f$session$2d$provider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/components/app/session-provider.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$app$2f$view$2d$controller$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/components/app/view-controller.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$toaster$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/components/livekit/toaster.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$app$2f$animated$2d$background$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Gyanika-UI/components/app/animated-background.tsx [app-client] (ecmascript)");
'use client';
;
;
;
;
;
;
function App(param) {
    let { appConfig } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$app$2f$session$2d$provider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SessionProvider"], {
        appConfig: appConfig,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$app$2f$animated$2d$background$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatedBackground"], {}, void 0, false, {
                fileName: "[project]/Gyanika-UI/components/app/app.tsx",
                lineNumber: 17,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "relative z-0 grid h-svh grid-cols-1 place-content-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$app$2f$view$2d$controller$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ViewController"], {}, void 0, false, {
                    fileName: "[project]/Gyanika-UI/components/app/app.tsx",
                    lineNumber: 19,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Gyanika-UI/components/app/app.tsx",
                lineNumber: 18,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$components$2d$CwZ8kStA$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__q__as__StartAudio$3e$__["StartAudio"], {
                label: "Start Audio"
            }, void 0, false, {
                fileName: "[project]/Gyanika-UI/components/app/app.tsx",
                lineNumber: 21,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f40$livekit$2b$components$2d$react$40$2$2e$9$2e$15_$40$livekit$2b$krisp$2d$noise$2d$filter$40$0$2e$2$2e$16_livekit$2d$client$40$2$2e$15$2e$8_$40$ty_yekyi6zrdl5hlnuib5mo4n56ga$2f$node_modules$2f40$livekit$2f$components$2d$react$2f$dist$2f$components$2d$CwZ8kStA$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__R__as__RoomAudioRenderer$3e$__["RoomAudioRenderer"], {}, void 0, false, {
                fileName: "[project]/Gyanika-UI/components/app/app.tsx",
                lineNumber: 22,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$2_react$2d$dom$40$19$2e$1$2e$1_react$40$19$2e$1$2e$1_$5f$react$40$19$2e$1$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Gyanika$2d$UI$2f$components$2f$livekit$2f$toaster$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Toaster"], {}, void 0, false, {
                fileName: "[project]/Gyanika-UI/components/app/app.tsx",
                lineNumber: 23,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Gyanika-UI/components/app/app.tsx",
        lineNumber: 16,
        columnNumber: 5
    }, this);
}
_c = App;
var _c;
__turbopack_context__.k.register(_c, "App");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=Gyanika-UI_f9665e2e._.js.map