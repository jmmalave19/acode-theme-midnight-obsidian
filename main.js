(function () {
  var PLUGIN_ID = "acode.theme.midnight_obsidian";
  var STYLE_ID = "acode-theme-style-midnight-obsidian";
  var EDITOR_THEME_ID = "acode_theme_midnight_obsidian";
  var TERMINAL_THEME_ID = "acode_term_midnight_obsidian";
  var THEME_NAME = "Midnight Obsidian";
  var THEME_TYPE = "dark";
  var THEME_VERSION = "free";
  var THEME_CSS = ":root{--primary-color: #0d1322;--darkened-primary-color: #0d1322;--secondary-color: #0b101d;--primary-text-color: #f8fafc;--secondary-text-color: #94a3b8;--active-color: #38bdf8;--active-icon-color: #38bdf8;--link-text-color: #38bdf8;--error-text-color: #f87171;--popup-background-color: #0f1626;--popup-text-color: #e2e8f0;--popup-active-color: #1e293b;--popup-border-color: #1e293b;--button-background-color: #38bdf8;--button-text-color: #090d16;--button-active-color: #0ea5e9;--scrollbar-color: #334155;--border-color: #1e293b;--box-shadow-color: rgba(0, 0, 0, 0.65);}#root > header, #root > .header, .app-header{background: #0d1322 !important;color: #f8fafc !important;min-height: 48px !important;border-bottom: 1px solid #1e293b !important;box-shadow: none !important;}#root > header .title, #root > .header .title{color: #f8fafc !important;}#root > header .sub-title, #root > .header .sub-title{color: #94a3b8 !important;}#root > header .icon, #root > .header .icon{color: #cbd5e1 !important;}#root > header .icon[attr-action=\"toggle-sidebar\"], :is(#root > header,#root > .header) :is([action=\"toggle-sidebar\"],[data-action=\"toggle-sidebar\"],.icon[attr-action=\"toggle-sidebar\"],.icon.menu,.icon.acode-menu), #sidebar-toggler{background-color: transparent !important;color: #cbd5e1 !important;box-sizing: border-box !important;width: 34px !important;height: 34px !important;min-width: 34px !important;min-height: 34px !important;padding: 6px !important;border-radius: 8px !important;border: none !important;opacity: 1 !important;box-shadow: none !important;display: inline-flex !important;align-items: center !important;justify-content: center !important;transition: background-color 180ms ease, color 180ms ease, border-color 180ms ease, transform 180ms ease, opacity 180ms ease !important;}#root > header .icon[attr-action=\"toggle-sidebar\"]::before, :is(#root > header,#root > .header) :is([action=\"toggle-sidebar\"],[data-action=\"toggle-sidebar\"],.icon[attr-action=\"toggle-sidebar\"],.icon.menu,.icon.acode-menu)::before, #sidebar-toggler::before{color: #cbd5e1 !important;font-size: 18px !important;transition: transform 180ms ease, color 180ms ease, background-color 180ms ease !important;}#root > header .icon[attr-action=\"toggle-sidebar\"]:is(:active,.active,[aria-expanded=\"true\"]), :is(#root > header,#root > .header) :is([action=\"toggle-sidebar\"],[data-action=\"toggle-sidebar\"],.icon[attr-action=\"toggle-sidebar\"],.icon.menu,.icon.acode-menu):is(:active,.active,[aria-expanded=\"true\"]), #sidebar-toggler:is(:active,.active,[aria-expanded=\"true\"]), body:has(#sidebar.show) #root > header .icon[attr-action=\"toggle-sidebar\"], body:has(#sidebar.show) :is(:is(#root > header,#root > .header) :is([action=\"toggle-sidebar\"],[data-action=\"toggle-sidebar\"],.icon[attr-action=\"toggle-sidebar\"],.icon.menu,.icon.acode-menu),#sidebar-toggler){background-color: #1e293b !important;color: #38bdf8 !important;opacity: 1 !important;transform: none !important;}#root > header .icon[attr-action=\"toggle-sidebar\"]:is(:active,.active,[aria-expanded=\"true\"])::before, :is(#root > header,#root > .header) :is([action=\"toggle-sidebar\"],[data-action=\"toggle-sidebar\"],.icon[attr-action=\"toggle-sidebar\"],.icon.menu,.icon.acode-menu):is(:active,.active,[aria-expanded=\"true\"])::before, #sidebar-toggler:is(:active,.active,[aria-expanded=\"true\"])::before, body:has(#sidebar.show) #root > header .icon[attr-action=\"toggle-sidebar\"]::before, body:has(#sidebar.show) :is(:is(#root > header,#root > .header) :is([action=\"toggle-sidebar\"],[data-action=\"toggle-sidebar\"],.icon[attr-action=\"toggle-sidebar\"],.icon.menu,.icon.acode-menu),#sidebar-toggler)::before{color: #38bdf8 !important;}#root > header .icon[attr-action=\"toggle-sidebar\"] > svg, :is(#root > header,#root > .header) :is([action=\"toggle-sidebar\"],[data-action=\"toggle-sidebar\"],.icon[attr-action=\"toggle-sidebar\"],.icon.menu,.icon.acode-menu) > svg, #sidebar-toggler > svg{width: 18px !important;height: 18px !important;color: #cbd5e1 !important;stroke: currentColor !important;}#root > header .icon[attr-action=\"toggle-sidebar\"]:is(:active,.active,[aria-expanded=\"true\"]) > svg, :is(#root > header,#root > .header) :is([action=\"toggle-sidebar\"],[data-action=\"toggle-sidebar\"],.icon[attr-action=\"toggle-sidebar\"],.icon.menu,.icon.acode-menu):is(:active,.active,[aria-expanded=\"true\"]) > svg, #sidebar-toggler:is(:active,.active,[aria-expanded=\"true\"]) > svg, body:has(#sidebar.show) #root > header .icon[attr-action=\"toggle-sidebar\"] > svg, body:has(#sidebar.show) :is(:is(#root > header,#root > .header) :is([action=\"toggle-sidebar\"],[data-action=\"toggle-sidebar\"],.icon[attr-action=\"toggle-sidebar\"],.icon.menu,.icon.acode-menu),#sidebar-toggler) > svg{color: #38bdf8 !important;}.open-file-list, #open-file-list{background: #0d1322 !important;border-bottom: 1px solid #1e293b !important;min-height: 48px !important;box-shadow: none !important;}.open-file-list .tile, #open-file-list .tile{height: 40px !important;min-height: 40px !important;font-size: 12px !important;padding-left: 12px !important;padding-right: 12px !important;margin-top: 4px !important;margin-bottom: 4px !important;border-radius: 9999px !important;background: #090d16 !important;color: #94a3b8 !important;}.open-file-list .tile.active, #open-file-list .tile.active{background: #131c31 !important;color: #38bdf8 !important;border: 1px solid #38bdf8 !important;}@keyframes acode-sidebar-enter-midnight-obsidian{0%{transform: translate3d(-298px, 0, 0) scale(0.9);opacity: 0;filter: none;}100%{transform: translate3d(0, 0, 0) scale(1);opacity: 1;filter: none;}}@keyframes acode-mask-enter-midnight-obsidian{0%{opacity: 0;}100%{opacity: 1;}}div#sidebar, div.sidebar{background: rgba(11, 16, 29, 0.92) !important;color: #cbd5e1 !important;width: 270px !important;max-width: calc(100vw - 24px) !important;left: 10px !important;right: auto !important;top: 10px !important;bottom: 10px !important;height: calc(100% - 20px) !important;max-height: none !important;margin: 0 !important;border-radius: 14px !important;border: 1px solid #1e293b !important;backdrop-filter: blur(12px) !important;-webkit-backdrop-filter: blur(12px) !important;box-shadow: 0px 22px 46px -10px rgba(0, 0, 0, 0.65) !important;overflow: hidden !important;transform-origin: left center !important;will-change: transform, opacity, filter;}div#sidebar.phone.show, div.sidebar.phone.show, div#sidebar.show, div.sidebar.show{transform: translate3d(0, 0, 0) scale(1);opacity: 1;filter: none;pointer-events: auto;transition: transform 280ms cubic-bezier(0.4, 0, 0.2, 1), opacity 238ms ease, filter 280ms ease, box-shadow 280ms ease;animation: acode-sidebar-enter-midnight-obsidian 280ms cubic-bezier(0.34, 1.38, 0.64, 1) 1;}div#sidebar.tab:not(.hide):not([aria-hidden=\"true\"]), div.sidebar.tab:not(.hide):not([aria-hidden=\"true\"]){transform: translate3d(0, 0, 0) scale(1);opacity: 1;filter: none;pointer-events: auto;transition: transform 280ms cubic-bezier(0.34, 1.38, 0.64, 1), opacity 238ms ease, filter 280ms ease, box-shadow 280ms ease;animation: none;}div#sidebar.phone:not(.show), div.sidebar.phone:not(.show), div#sidebar.hide, div.sidebar.hide, div#sidebar[aria-hidden=\"true\"], div.sidebar[aria-hidden=\"true\"]{left: 10px !important;right: auto !important;transform: translate3d(-298px, 0, 0) scale(0.9);opacity: 0;filter: none;box-shadow: none !important;pointer-events: none;transition: transform 280ms cubic-bezier(0.4, 0, 0.2, 1), opacity 238ms ease, filter 280ms ease, box-shadow 280ms ease;animation: none;}div#sidebar .container, div#sidebar .container > .list > ul, div#sidebar .apps .app-icons-container{scroll-behavior: smooth;overscroll-behavior: contain;}div#sidebar + .mask, div.sidebar + .mask, #acode-sidebar-mask{background: rgba(0, 0, 0, 0.45) !important;backdrop-filter: blur(4px) !important;-webkit-backdrop-filter: blur(4px) !important;transition: opacity 280ms ease, backdrop-filter 280ms ease;}div#sidebar.show + .mask, div.sidebar.show + .mask{opacity: 1;pointer-events: auto;animation: acode-mask-enter-midnight-obsidian 280ms ease 1;}div#sidebar.phone:not(.show) + .mask, div.sidebar.phone:not(.show) + .mask, div#sidebar.hide + .mask, div.sidebar.hide + .mask, div#sidebar[aria-hidden=\"true\"] + .mask, div.sidebar[aria-hidden=\"true\"] + .mask{opacity: 0;pointer-events: none;}#plugin h1#sidebar, #plugin h2#sidebar, #plugin h3#sidebar, #plugin h4#sidebar, #plugin h5#sidebar, #plugin h6#sidebar, .md h1#sidebar, .md h2#sidebar, .md h3#sidebar, .md h4#sidebar, .md h5#sidebar, .md h6#sidebar{position: static !important;display: block !important;width: auto !important;max-width: none !important;height: auto !important;max-height: none !important;left: auto !important;right: auto !important;top: auto !important;bottom: auto !important;z-index: auto !important;transform: none !important;opacity: 1 !important;filter: none !important;background: transparent !important;color: inherit !important;border: none !important;border-radius: 0 !important;box-shadow: none !important;backdrop-filter: none !important;-webkit-backdrop-filter: none !important;pointer-events: auto !important;animation: none !important;transition: none !important;}body.no-animation div#sidebar, body.no-animation div.sidebar, body.no-animation div#sidebar + .mask, body.no-animation div.sidebar + .mask{animation: none !important;transition: none !important;}@media (prefers-reduced-motion: reduce){div#sidebar, div.sidebar, div#sidebar + .mask, div.sidebar + .mask{animation: none !important;transition: none !important;}}div#sidebar .header, div.sidebar .header{background: rgba(13, 19, 34, 0.41) !important;color: #cbd5e1 !important;border-bottom: 1px solid #1e293b !important;}div#sidebar .tile:hover, div.sidebar .tile:hover{background: #131c31 !important;}div#sidebar .tile.active, div.sidebar .tile.active{background: #1e293b !important;color: #38bdf8 !important;}div#sidebar .icon, div.sidebar .icon{color: #38bdf8 !important;}div#sidebar .folder .icon, div.sidebar .folder .icon{color: #fbbf24 !important;}:is(div#sidebar,div.sidebar) :is(.apps,.navigation,.nav),div#sidebar > nav{background: rgba(8, 12, 22, 0.41) !important;border-right: 1px solid #1e293b !important;}:is(:is(div#sidebar,div.sidebar) :is(.apps,.navigation,.nav),div#sidebar > nav) :is(button,a,.app,.icon,.icon::before,i,i::before,svg){color: #64748b !important;}:is(:is(div#sidebar,div.sidebar) :is(.apps,.navigation,.nav),div#sidebar > nav) :is(svg:not([fill=\"none\"]),svg:not([fill=\"none\"]) [fill]:not([fill=\"none\"])){fill: currentColor !important;}:is(:is(div#sidebar,div.sidebar) :is(.apps,.navigation,.nav),div#sidebar > nav) :is(svg[stroke]:not([stroke=\"none\"]),svg [stroke]:not([stroke=\"none\"])){stroke: currentColor !important;}:is(:is(div#sidebar,div.sidebar) :is(.apps,.navigation,.nav),div#sidebar > nav) :is(button:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]),a:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]),.app:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]),.icon:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]),:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"])){background: #0284c7 !important;color: #ffffff !important;border-radius: 8px !important;}:is(:is(div#sidebar,div.sidebar) :is(.apps,.navigation,.nav),div#sidebar > nav) :is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]) :is(.icon,i,span,svg){background: transparent !important;}:is(:is(div#sidebar,div.sidebar) :is(.apps,.navigation,.nav),div#sidebar > nav) :is(.icon:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]),.icon:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"])::before,:is(button:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]),:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"])) :is(.icon,.icon::before,i,i::before,span,svg)){color: #ffffff !important;}:is(:is(div#sidebar,div.sidebar) :is(.apps,.navigation,.nav),div#sidebar > nav) :is(:is(button:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]),:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"])) svg:not([fill=\"none\"]),:is(button:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]),:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"])) svg:not([fill=\"none\"]) [fill]:not([fill=\"none\"]),.icon:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]) svg:not([fill=\"none\"]),.icon:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"])[fill]:not([fill=\"none\"]),.icon:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]) [fill]:not([fill=\"none\"])){fill: currentColor !important;}:is(:is(div#sidebar,div.sidebar) :is(.apps,.navigation,.nav),div#sidebar > nav) :is(:is(button:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]),:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"])) svg[stroke]:not([stroke=\"none\"]),:is(button:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]),:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"])) svg [stroke]:not([stroke=\"none\"]),.icon:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"])[stroke]:not([stroke=\"none\"]),.icon:is(.active,[aria-selected=\"true\"],[data-active=\"true\"],[aria-current=\"page\"]) [stroke]:not([stroke=\"none\"])){stroke: currentColor !important;}.prompt, .context-menu, .palette, .box, dialog, #context-menu, .menu{background: rgba(15, 22, 38, 0.9) !important;color: #e2e8f0 !important;border: 1px solid #1e293b !important;border-radius: 14px !important;box-shadow: 0px 22px 46px -10px rgba(0, 0, 0, 0.65) !important;backdrop-filter: blur(10px) !important;-webkit-backdrop-filter: blur(10px) !important;}.prompt + .mask, .prompt-overlay, dialog::backdrop{background: rgba(0, 0, 0, 0.55) !important;backdrop-filter: blur(6px) !important;-webkit-backdrop-filter: blur(6px) !important;}.prompt button.ok, button.primary, .btn-primary{background: #38bdf8 !important;color: #090d16 !important;}div#editor, div#editor .cm-editor, .cm-editor{background-color: #090d16 !important;color: #f8fafc !important;}.cm-editor .cm-scroller{background-color: #090d16 !important;}.cm-editor .cm-content{caret-color: #38bdf8 !important;color: #f8fafc !important;}.cm-editor .cm-line{text-shadow: none !important;}.cm-editor .cm-gutters{background: #090d16 !important;color: #475569 !important;border-right: none !important;text-shadow: none !important;}.cm-editor .cm-activeLine, .cm-editor .cm-activeLineGutter{background: #0f172a !important;}.cm-editor .cm-selectionBackground, .cm-editor .cm-content ::selection{background: #1d365d !important;}.cm-editor .cm-cursor, .cm-editor .cm-dropCursor{border-left-color: #38bdf8 !important;}#quick-tools, .quick-tools{background: #0d1322 !important;border-top: 1px solid #1e293b !important;min-height: 36px !important;color: #94a3b8 !important;}#quick-tools button, .quick-tools button{background: #131c31 !important;color: #94a3b8 !important;border-radius: 6px !important;}#quick-tools button[data-action=\"key\"][data-value=\"9\"], .quick-tools .tab-key{color: #38bdf8 !important;}.terminal-container, .xterm, .xterm .xterm-viewport, .xterm .xterm-screen{background-color: #090d16 !important;color: #f8fafc !important;}.terminal-container .terminal-header, .terminal-container .terminal-tabs{background-color: #0d1322 !important;color: #f8fafc !important;border-color: #1e293b !important;}.terminal-container .terminal-tab.active{background-color: #090d16 !important;color: #38bdf8 !important;border-bottom-color: #38bdf8 !important;}.xterm .xterm-selection div{background-color: #1d365d !important;}.xterm .xterm-viewport::-webkit-scrollbar-thumb{background-color: #334155 !important;}::-webkit-scrollbar-thumb{background: #334155 !important;}";
  var THEME_TERMINAL = {"background":"#090d16","foreground":"#f8fafc","cursor":"#38bdf8","cursorAccent":"#090d16","selectionBackground":"#1d365d","black":"#2a2e36","red":"#f87171","green":"#34d399","yellow":"#fbbf24","blue":"#38bdf8","magenta":"#c084fc","cyan":"#38bdf8","white":"#d2d4d7","brightBlack":"#64748b","brightRed":"#fa9090","brightGreen":"#61ddaf","brightYellow":"#fccd54","brightBlue":"#64ccfa","brightMagenta":"#ce9ffd","brightCyan":"#64ccfa","brightWhite":"#fafbfd"};
  var ICON_PACK = {"f":[["acode-bootstrap-icons","assets/fonts/bootstrap-icons.woff2","woff2"]],"b":"div#sidebar .folder .icon, div.sidebar .folder .icon, div#sidebar .tile > .icon.folder, div#sidebar .tile[data-type=\"dir\"] > .icon, div#sidebar .file .icon, div.sidebar .file .icon, div#sidebar .tile > .file, div#sidebar .tile > [class*=\"file_type_\"], div#sidebar [class*=\"file_type_\"], .open-file-list .tile .file, #open-file-list .tile .file, .open-file-list .tile [class*=\"file_type_\"], #open-file-list .tile [class*=\"file_type_\"], .open-file-list .tile .file-type, #open-file-list .tile .file-type{background-image: none !important;background-color: transparent !important;font-size: 0 !important;line-height: 0 !important;min-width: 18px !important;min-height: 18px !important;display: inline-flex !important;align-items: center !important;justify-content: center !important;}div#sidebar .folder .icon::after, div.sidebar .folder .icon::after, div#sidebar .tile > .icon.folder::after, div#sidebar .tile[data-type=\"dir\"] > .icon::after, div#sidebar .file .icon::after, div.sidebar .file .icon::after, div#sidebar .tile > .file::after, div#sidebar .tile > [class*=\"file_type_\"]::after, div#sidebar [class*=\"file_type_\"]::after, .open-file-list .tile .file::after, #open-file-list .tile .file::after, .open-file-list .tile [class*=\"file_type_\"]::after, #open-file-list .tile [class*=\"file_type_\"]::after, .open-file-list .tile .file-type::after, #open-file-list .tile .file-type::after{content: none !important;display: none !important;opacity: 0 !important;}div#sidebar .folder .icon::before, div.sidebar .folder .icon::before, div#sidebar .tile > .icon.folder::before, div#sidebar .tile[data-type=\"dir\"] > .icon::before, div#sidebar .file .icon::before, div.sidebar .file .icon::before, div#sidebar .tile > .file::before, div#sidebar .tile > [class*=\"file_type_\"]::before, div#sidebar [class*=\"file_type_\"]::before, .open-file-list .tile .file::before, #open-file-list .tile .file::before, .open-file-list .tile [class*=\"file_type_\"]::before, #open-file-list .tile [class*=\"file_type_\"]::before, .open-file-list .tile .file-type::before, #open-file-list .tile .file-type::before{display: inline-flex !important;align-items: center !important;justify-content: center !important;font-style: normal !important;font-weight: 400 !important;font-variant: normal !important;text-transform: none !important;font-size: 16px !important;line-height: 1 !important;opacity: 1 !important;visibility: visible !important;background-image: none !important;-webkit-font-smoothing: antialiased !important;-moz-osx-font-smoothing: grayscale !important;}div#sidebar .folder .icon::before, div.sidebar .folder .icon::before, div#sidebar .tile > .icon.folder::before, div#sidebar .tile[data-type=\"dir\"] > .icon::before, div#sidebar .list.collapsible.hidden > .tile > .icon.folder::before{content: \"\\f3d1\" !important;font-family: \"acode-bootstrap-icons\" !important;color: #fbbf24 !important;}div#sidebar .folder.open .icon::before, div.sidebar .folder.open .icon::before, div#sidebar .list.collapsible:not(.hidden) > .tile > .icon.folder::before, div#sidebar .tile[data-type=\"dir\"].open > .icon::before, div#sidebar .tile[aria-expanded=\"true\"] > .icon.folder::before{content: \"\\f3d8\" !important;font-family: \"acode-bootstrap-icons\" !important;color: #fbbf24 !important;}div#sidebar .file .icon::before, div.sidebar .file .icon::before, div#sidebar .file::before, div#sidebar [class*=\"file_type_\"]::before, .open-file-list .tile .file::before, #open-file-list .tile .file::before, .open-file-list .tile [class*=\"file_type_\"]::before, #open-file-list .tile [class*=\"file_type_\"]::before, .open-file-list .tile .file-type::before, #open-file-list .tile .file-type::before{content: \"\\f392\" !important;font-family: \"acode-bootstrap-icons\" !important;color: #38bdf8 !important;}","r":[["\\f749","#f97316",["html","htm","xhtml"],["html","htm","xhtml","xht"],[],[]],["\\f742","#a855f7",["css"],["css"],[],[]],["\\f760","#e879f9",["scss","sass"],["scss","sass"],[],[]],["\\f75f","#818cf8",["less"],["less"],[],[]],["\\f74c","#facc15",["js","javascript","cjs","mjs"],["js","mjs","cjs"],[],[]],["\\f74d","#38bdf8",["jsx","reactjs"],["jsx"],[],[]],["\\f362","#3b82f6",["ts","typescript","tsconfig"],["ts","mts","cts"],[],[]],["\\f764","#22d3ee",["tsx","reactts"],["tsx"],[],[]],["\\f362","#60a5fa",["typescriptdef"],[],[],[]],["\\f362","#34d399",["vue","vuejs"],["vue"],[],[]],["\\f362","#fb7185",["svelte"],["svelte"],[],[]],["\\f362","#fb923c",["astro"],["astro"],[],[]],["\\f362","#f43f5e",["angular"],[],[],[]],["\\f742","#22d3ee",["tailwind"],[],[],[]],["\\f742","#fb7185",["postcssconfig","postcss"],[],[],[]],["\\f1c7","#38bdf8",["webpack"],[],[],[]],["\\f1c7","#f87171",["rollup"],[],[],[]],["\\f74c","#facc15",["babel"],[],[],[]],["\\f3e5","#818cf8",["eslint"],[],[],[]],["\\f3e5","#f472b6",["prettier"],[],[],[]],["\\f1c7","#c084fc",["vite"],[],[],[]],["\\f74c","#e2e8f0",["nextjs"],[],[],[]],["\\f362","#4ade80",["nuxtjs"],[],[],[]],["\\f74c","#fbbf24",["testjs"],[],[],[]],["\\f362","#38bdf8",["testts"],[],[],[]],["\\f1c9","#eab308",["jsmap"],[],[],[]],["\\f1c9","#c084fc",["cssmap"],[],[],[]],["\\f2c6","#fb923c",["handlebars","hbs"],["hbs","handlebars"],[],[]],["\\f757","#818cf8",["php"],["php","phtml"],[],[]],["\\f75c","#34d399",["py","python"],["py","pyw","pyi"],[],[]],["\\f74a","#fb7185",["java"],["java"],[],[]],["\\f362","#c084fc",["kotlin","kt"],["kt","kts"],[],[]],["\\f3e5","#2dd4bf",["gradle"],["gradle"],[],[]],["\\f7d1","#4ade80",["android"],["apk","aab","slim"],[],[]],["\\f362","#fb923c",["swift"],["swift"],[],[]],["\\f362","#38bdf8",["dart","dartlang"],["dart"],[],[]],["\\f2c6","#60a5fa",["c"],["c","h"],[],[]],["\\f2c6","#38bdf8",["cpp","cppheader","c++"],["cpp","cc","cxx","hh","hpp","hxx"],[],[]],["\\f741","#a855f7",["csharp","cs"],["cs","csx"],[],[]],["\\f362","#22d3ee",["go","golang"],["go"],[],[]],["\\f362","#f87171",["rs","rust"],["rs"],[],[]],["\\f75e","#f43f5e",["rb","ruby"],["rb","rake","gemspec"],[],[]],["\\f362","#60a5fa",["lua","luau"],["lua","luau"],[],[]],["\\f362","#818cf8",["perl","pl"],["pl","pm"],[],[]],["\\f389","#38bdf8",["r"],["r","rmd"],[],[]],["\\f362","#c084fc",["elixir"],["ex","exs"],[],[]],["\\f1c9","#4ade80",["clojure","clojurescript","edn"],["clj","cljs","cljc","edn"],[],[]],["\\f362","#2dd4bf",["groovy"],["groovy","gvy"],[],[]],["\\f35c","#818cf8",["wasm","wat"],["wasm","wat"],[],[]],["\\f35c","#94a3b8",["asm","gas"],["asm","s","gas"],[],[]],["\\f791","#fbbf24",["json","jsonc","jsconfig","jsbeautify"],["json","jsonc","hintrc"],[],[]],["\\f1c7","#f87171",["npm"],[],[],[]],["\\f1c7","#38bdf8",["yarn"],[],[],[]],["\\f76b","#fb923c",["xml"],["xml","xsl","plist"],[],[]],["\\f76c","#f472b6",["yml","yaml"],["yml","yaml"],[],[]],["\\f56b","#cbd5e1",["toml"],["toml"],[],[]],["\\f56b","#facc15",["ini","properties","env"],["ini","cfg","conf","properties","env","editorconfig"],[],[]],["\\f7f5","#2dd4bf",["sql","mysql","postgresql","sqlite"],["sql","sqlite","db"],[],[]],["\\f8c4","#f472b6",["graphql","gql"],["graphql","gql"],[],[]],["\\f8c4","#60a5fa",["protobuf","proto"],["proto","pb"],[],[]],["\\f743","#4ade80",["csv","tsv"],["csv","tsv"],[],[]],["\\f750","#94a3b8",["md","markdown","mdx"],["md","mdx","markdown"],[],[]],["\\f38b","#2dd4bf",["latex","stex","tex"],["tex","sty","bib","stex"],[],[]],["\\f766","#94a3b8",["txt","text","plaintext","log"],["txt","text","log","plain"],[],[]],["\\f52f","#fbbf24",["license"],[],[],[]],["\\f756","#f87171",["pdf"],["pdf"],[],[]],["\\f761","#4ade80",["sh","bash","shell","zsh"],["sh","bash","zsh","fish","bashrc","zshrc","bash_profile","zprofile","profile"],[],[]],["\\f5c3","#38bdf8",["powershell","ps1","bat"],["ps1","psm1","bat","cmd"],[],[]],["\\f69d","#f97316",["git"],[],[],[]],["\\f1c7","#38bdf8",["docker","dockerfile"],[],[],[]],["\\f621","#cbd5e1",["makefile"],["mk"],[],[]],["\\f621","#38bdf8",["cmake"],["cmake"],[],[]],["\\f3e5","#fb7185",["apache","htpasswd"],[],[],[]],["\\f3e5","#34d399",["nginx"],[],[],[]],["\\f36f","#fbbf24",["lock"],["lock"],[],[]],["\\f364","#fb923c",["diff","patch"],["diff","patch"],[],[]],["\\f758","#2dd4bf",["image"],["png","jpg","jpeg","gif","bmp","ico","webp","avif"],[],[]],["\\f762","#fbbf24",["svg"],["svg"],[],[]],["\\f753","#f472b6",["audio"],["mp3","wav","ogg","flac","aac"],[],[]],["\\f754","#c084fc",["video"],["mp4","m4a","mov","3gp","wmv","flv","avi","webm","mkv"],[],[]],["\\f768","#e2e8f0",["font"],["ttf","otf","woff","woff2","eot"],[],[]],["\\f391","#fbbf24",["compressed","archive","zip"],["zip","rar","7z","tar","gz","gzip","tgz","dmg","iso","bz2","xz"],[],[]],["\\f746","#94a3b8",["binary"],["bin","exe","dll","so","o","class"],[],[]],["\\f362","#60a5fa",[],["d.ts"],[],[]],["\\f74c","#fbbf24",[],["test.js","spec.js","test.jsx","spec.jsx"],[],[]],["\\f362","#38bdf8",[],["test.ts","spec.ts","test.tsx","spec.tsx"],[],[]],["\\f1c9","#eab308",[],["js.map"],[],[]],["\\f1c9","#c084fc",[],["css.map"],[],[]],["\\f391","#fbbf24",[],["tar.gz"],[],[]],["\\f74c","#facc15",[],[],["gulpfile.js","gruntfile.js"],[]],["\\f362","#3b82f6",[],[],["tsconfig.json","tsconfig.build.json","tsconfig.app.json","tsconfig.node.json"],[]],["\\f362","#fb7185",[],[],["svelte.config.js","svelte.config.ts"],[]],["\\f362","#fb923c",[],[],["astro.config.mjs","astro.config.js","astro.config.ts"],[]],["\\f362","#f43f5e",[],[],["angular.json"],[]],["\\f742","#22d3ee",[],[],["tailwind.config.js","tailwind.config.cjs","tailwind.config.mjs","tailwind.config.ts"],[]],["\\f742","#fb7185",[],[],[".postcssrc",".postcssrc.json",".postcssrc.js","postcss.config.js","postcss.config.cjs","postcss.config.mjs","postcss.config.json"],[]],["\\f1c7","#38bdf8",[],[],["webpack.config.js","webpack.config.cjs","webpack.config.mjs","webpack.config.ts","webpack.config.babel.js"],[]],["\\f1c7","#f87171",[],[],["rollup.config.js","rollup.config.mjs","rollup.config.ts"],[]],["\\f74c","#facc15",[],[],[".babelrc",".babelrc.json",".babelrc.js",".babelrc.cjs",".babelrc.mjs","babel.config.js","babel.config.cjs","babel.config.json"],[]],["\\f3e5","#818cf8",[],[],[".eslintrc",".eslintrc.js",".eslintrc.cjs",".eslintrc.json","eslint.config.js","eslint.config.cjs","eslint.config.mjs","eslint.config.ts","eslint.config.json"],[]],["\\f3e5","#f472b6",[],[],[".prettierrc",".prettierrc.json",".prettierrc.js","prettier.config.js","prettier.config.cjs","prettier.config.mjs"],[]],["\\f1c7","#c084fc",[],[],["vite.config.js","vite.config.ts","vite.config.mjs"],[]],["\\f74c","#e2e8f0",[],[],["next.config.js","next.config.mjs","next.config.ts"],[]],["\\f362","#4ade80",[],[],["nuxt.config.js","nuxt.config.ts"],[]],["\\f757","#818cf8",[],[],["composer.json","composer.lock"],[]],["\\f75c","#34d399",[],[],["pyproject.toml","requirements.txt","pipfile","pipfile.lock","poetry.lock"],[]],["\\f74a","#fb7185",[],[],["pom.xml"],[]],["\\f3e5","#2dd4bf",[],[],["build.gradle","build.gradle.kts","settings.gradle","settings.gradle.kts","gradle.properties"],[]],["\\f7d1","#4ade80",[],[],["androidmanifest.xml"],[]],["\\f362","#38bdf8",[],[],["pubspec.yaml","pubspec.yml"],[]],["\\f362","#22d3ee",[],[],["go.mod","go.sum"],[]],["\\f362","#f87171",[],[],["cargo.toml","cargo.lock"],[]],["\\f75e","#f43f5e",[],[],["gemfile","rakefile","guardfile","vagrantfile"],[]],["\\f362","#c084fc",[],[],["mix.exs"],[]],["\\f362","#2dd4bf",[],[],["jenkinsfile"],[]],["\\f791","#fbbf24",[],[],["jsconfig.json","jsconfig.build.json",".jsbeautifyrc",".hintrc","vercel.json","firebase.json",".firebaserc"],[]],["\\f1c7","#f87171",[],[],["package.json","package-lock.json","npm-shrinkwrap.json",".npmrc",".nvmrc"],[]],["\\f1c7","#38bdf8",[],[],["yarn.lock",".yarnrc",".yarnrc.yml","bun.lock"],[]],["\\f76b","#fb923c",[],[],["sitemap.xml"],[]],["\\f56b","#cbd5e1",[],[],["netlify.toml","wrangler.toml"],[]],["\\f56b","#facc15",[],[],[".env",".env.local",".env.development",".env.production",".env.test",".editorconfig"],[".env."]],["\\f766","#94a3b8",[],[],["procfile","robots.txt"],[]],["\\f52f","#fbbf24",[],[],["license","licence","copying","license.md","license.txt"],[]],["\\f761","#4ade80",[],[],[".bashrc",".zshrc",".bash_profile",".zprofile",".zlogin",".zlogout",".zshenv",".profile",".bash_login",".bash_logout"],[]],["\\f69d","#f97316",[],[],[".gitignore",".gitattributes",".gitmodules",".gitkeep",".gitconfig",".mailmap"],[]],["\\f1c7","#38bdf8",[],[],["dockerfile","dockerfile.dev","dockerfile.prod",".dockerignore","docker-compose.yml","docker-compose.yaml","compose.yml","compose.yaml"],["dockerfile."]],["\\f621","#cbd5e1",[],[],["makefile","gnumakefile"],[]],["\\f621","#38bdf8",[],[],["cmakelists.txt"],[]],["\\f3e5","#fb7185",[],[],[".htaccess",".htpasswd"],[]],["\\f3e5","#34d399",[],[],["nginx.conf"],[]]]};
  var activeBaseUrl = '';
  var registeredThemeId = THEME_NAME.toLowerCase();
  var appThemeListener = null;
  var THEME_COLORS = {"primaryColor":"#0d1322","darkenedPrimaryColor":"#0d1322","secondaryColor":"#0b101d","primaryTextColor":"#f8fafc","secondaryTextColor":"#94a3b8","activeColor":"#38bdf8","activeIconColor":"#38bdf8","linkTextColor":"#38bdf8","errorTextColor":"#f87171","borderColor":"#1e293b","popupBackgroundColor":"#0f1626","popupTextColor":"#e2e8f0","popupActiveColor":"#1e293b","popupIconColor":"#38bdf8","buttonBackgroundColor":"#38bdf8","buttonTextColor":"#090d16","buttonActiveColor":"#0ea5e9","scrollbarColor":"#334155","boxShadowColor":"rgba(0, 0, 0, 0.65)"};
  var THEME_EDITOR = {"id":"acode_theme_midnight_obsidian","caption":"Midnight Obsidian","dark":true,"background":"#090d16","foreground":"#f8fafc","selection":"#1d365d","lineNumbers":"#475569","activeLine":"#0f172a","cursor":"#38bdf8","keyword":"#38bdf8","string":"#34d399","comment":"#64748b","function":"#c084fc","number":"#fbbf24","variable":"#f472b6","operator":"#e2e8f0","type":"#38bdf8","syntaxFilters":{"keyword":"none","string":"none","comment":"none","function":"none","number":"none","variable":"none","operator":"none","type":"none"}};

  function buildFontFacesCss(pack, baseUrl) {
    if (!pack || !pack.f || !pack.f.length) return '';
    var prefix =
      typeof baseUrl === 'string' && baseUrl
        ? baseUrl.charAt(baseUrl.length - 1) === '/'
          ? baseUrl
          : baseUrl + '/'
        : '';
    var css = '';
    for (var i = 0; i < pack.f.length; i++) {
      var f = pack.f[i];
      css +=
        '@font-face{font-family:"' +
        f[0] +
        '";src:url("' +
        prefix +
        f[1] +
        '") format("' +
        f[2] +
        '");font-weight:400;font-style:normal;font-display:swap;}';
    }
    return css;
  }

  function buildIconCss(pack, baseUrl) {
    if (!pack) return '';
    var css = buildFontFacesCss(pack, baseUrl) + pack.b;
    var sel = function (a) {
      return ':is(div#sidebar .tile[' + a + ']>.icon,:is(.open-file-list,#open-file-list) .tile[' + a + '] :is(.file,.file-type))::before';
    };
    for (var i = 0; i < pack.r.length; i++) {
      var e = pack.r[i], s = [];
      for (var j = 0; j < e[2].length; j++) s.push(':is(div#sidebar,.open-file-list,#open-file-list) .file_type_' + e[2][j] + '::before');
      for (var j = 0; j < e[3].length; j++) s.push(sel('data-name$=".' + e[3][j] + '" i'));
      for (var j = 0; j < e[4].length; j++) s.push(sel('data-name="' + e[4][j] + '" i'));
      for (var j = 0; j < e[5].length; j++) s.push(sel('data-name^="' + e[5][j] + '" i'));
      if (s.length) css += s.join(',') + '{content:"' + e[0] + '" !important;' + (e[1] ? 'color:' + e[1] + ' !important;' : '') + '}';
    }
    return css;
  }

  function injectStyles() {
    var fullCss = THEME_CSS + buildIconCss(ICON_PACK, activeBaseUrl);
    var existing = document.getElementById(STYLE_ID);
    if (existing) {
      existing.textContent = fullCss;
      return;
    }
    var styleEl = document.createElement('style');
    styleEl.id = STYLE_ID;
    styleEl.textContent = fullCss;
    document.head.appendChild(styleEl);
  }

  function removeStyles() {
    var existing = document.getElementById(STYLE_ID);
    if (existing && existing.parentNode) {
      existing.parentNode.removeChild(existing);
    }
  }

  function getCurrentAppTheme(settings) {
    if (!settings) return '';
    if (typeof settings.get === 'function') {
      return settings.get('appTheme') || '';
    }
    if (settings.value && settings.value.appTheme) {
      return settings.value.appTheme;
    }
    return '';
  }

  function isThemeSelected(appThemeValue) {
    var current = appThemeValue;
    if (current === undefined || current === null || current === '') {
      if (typeof acode !== 'undefined' && acode.require) {
        try {
          current = getCurrentAppTheme(acode.require('settings'));
        } catch (_e) {
          current = '';
        }
      }
    }
    if (typeof current !== 'string') return false;
    var normalized = current.trim().toLowerCase();
    return normalized === registeredThemeId || normalized === THEME_NAME.toLowerCase();
  }

  function syncThemeStyles(appThemeValue) {
    if (isThemeSelected(appThemeValue)) {
      injectStyles();
    } else {
      removeStyles();
    }
  }

  function detachThemeListener() {
    if (!appThemeListener || typeof acode === 'undefined' || !acode.require) {
      appThemeListener = null;
      return;
    }
    try {
      var settings = acode.require('settings');
      if (settings && typeof settings.off === 'function') {
        settings.off('update:appTheme', appThemeListener);
      }
    } catch (err) {
      console.warn('[' + THEME_NAME + '] settings unmount:', err);
    }
    appThemeListener = null;
  }

  function attachThemeListener() {
    if (typeof acode === 'undefined' || !acode.require) return;
    try {
      var settings = acode.require('settings');
      if (!settings || typeof settings.on !== 'function') return;
      detachThemeListener();
      appThemeListener = function (nextAppTheme) {
        syncThemeStyles(nextAppTheme);
      };
      settings.on('update:appTheme', appThemeListener);
    } catch (err) {
      console.warn('[' + THEME_NAME + '] settings listener fallback:', err);
    }
  }

  function compactTags(list) {
    var result = [];
    for (var i = 0; i < list.length; i++) {
      if (list[i]) result.push(list[i]);
    }
    return result;
  }

  function makeTagRule(tags, color, filterCss, extra) {
    var rule = { tag: tags.length === 1 ? tags[0] : tags, color: color };
    if (filterCss && filterCss !== 'none') {
      rule.filter = filterCss;
    }
    if (extra) {
      Object.keys(extra).forEach(function (k) {
        rule[k] = extra[k];
      });
    }
    return rule;
  }

  function buildCodeMirrorExtension(editorThemes) {
    var cm = editorThemes.cm;
    var createTheme = editorThemes.createTheme;
    var createHighlightStyle = editorThemes.createHighlightStyle;
    var t = cm && cm.tags ? cm.tags : null;
    var highlightStyle;

    if (t && typeof createHighlightStyle === 'function') {
      var filters = THEME_EDITOR.syntaxFilters || {};
      var rules = [];
      var keywordTags = compactTags([
        t.keyword,
        t.controlKeyword,
        t.operatorKeyword,
        t.definitionKeyword,
        t.moduleKeyword,
        t.modifier,
      ]);
      var stringTags = compactTags([
        t.string,
        typeof t.special === 'function' && t.string ? t.special(t.string) : null,
        t.regexp,
      ]);
      var commentTags = compactTags([t.comment, t.lineComment, t.blockComment, t.docComment]);
      var fnTags = compactTags([
        typeof t.function === 'function' && t.variableName ? t.function(t.variableName) : null,
        typeof t.function === 'function' && t.propertyName ? t.function(t.propertyName) : null,
        typeof t.definition === 'function' && typeof t.function === 'function' && t.variableName
          ? t.definition(t.function(t.variableName))
          : null,
      ]);
      var numberTags = compactTags([t.number, t.integer, t.float, t.bool, t.atom]);
      var variableTags = compactTags([t.variableName, t.propertyName, t.attributeName]);
      var operatorTags = compactTags([
        t.operator,
        t.punctuation,
        t.compareOperator,
        t.arithmeticOperator,
        t.logicOperator,
      ]);
      var typeTags = compactTags([
        t.typeName,
        t.className,
        t.namespace,
        t.tagName,
        typeof t.standard === 'function' && t.typeName ? t.standard(t.typeName) : null,
      ]);

      if (keywordTags.length) rules.push(makeTagRule(keywordTags, THEME_EDITOR.keyword, filters.keyword));
      if (stringTags.length) rules.push(makeTagRule(stringTags, THEME_EDITOR.string, filters.string));
      if (commentTags.length) {
        rules.push(makeTagRule(commentTags, THEME_EDITOR.comment, filters.comment, { fontStyle: 'italic' }));
      }
      if (fnTags.length) rules.push(makeTagRule(fnTags, THEME_EDITOR.function, filters.function));
      if (numberTags.length) rules.push(makeTagRule(numberTags, THEME_EDITOR.number, filters.number));
      if (variableTags.length) rules.push(makeTagRule(variableTags, THEME_EDITOR.variable, filters.variable));
      if (operatorTags.length) rules.push(makeTagRule(operatorTags, THEME_EDITOR.operator, filters.operator));
      if (typeTags.length) rules.push(makeTagRule(typeTags, THEME_EDITOR.type, filters.type));
      if (t.invalid) rules.push(makeTagRule([t.invalid], THEME_COLORS.errorTextColor || '#ff6b6b'));

      highlightStyle = createHighlightStyle(rules);
    }

    return createTheme({
      dark: THEME_EDITOR.dark,
      styles: {
        '&': {
          color: THEME_EDITOR.foreground,
          backgroundColor: THEME_EDITOR.background,
        },
        '.cm-scroller': {
          backgroundColor: THEME_EDITOR.background,
        },
        '.cm-content': {
          caretColor: THEME_EDITOR.cursor,
          color: THEME_EDITOR.foreground,
        },
        '.cm-cursor, .cm-dropCursor': {
          borderLeftColor: THEME_EDITOR.cursor,
        },
        '.cm-selectionBackground, .cm-content ::selection': {
          backgroundColor: THEME_EDITOR.selection,
        },
        '&.cm-focused .cm-selectionBackground': {
          backgroundColor: THEME_EDITOR.selection,
        },
        '.cm-gutters': {
          backgroundColor: THEME_EDITOR.background,
          color: THEME_EDITOR.lineNumbers,
          border: 'none',
        },
        '.cm-activeLine': {
          backgroundColor: THEME_EDITOR.activeLine,
        },
        '.cm-activeLineGutter': {
          backgroundColor: THEME_EDITOR.activeLine,
          color: THEME_EDITOR.foreground,
        },
      },
      highlightStyle: highlightStyle,
    });
  }

  function registerCodeMirrorTheme() {
    if (typeof acode === 'undefined' || !acode.require) return false;
    try {
      var editorThemes = acode.require('editorThemes');
      if (
        !editorThemes ||
        typeof editorThemes.register !== 'function' ||
        typeof editorThemes.createTheme !== 'function'
      ) {
        return false;
      }

      editorThemes.register({
        id: EDITOR_THEME_ID,
        caption: THEME_EDITOR.caption,
        dark: THEME_EDITOR.dark,
        getExtension: function () {
          return buildCodeMirrorExtension(editorThemes);
        },
        config: {
          name: EDITOR_THEME_ID,
          dark: THEME_EDITOR.dark,
          background: THEME_EDITOR.background,
          foreground: THEME_EDITOR.foreground,
          keyword: THEME_EDITOR.keyword,
          string: THEME_EDITOR.string,
          number: THEME_EDITOR.number,
          comment: THEME_EDITOR.comment,
          function: THEME_EDITOR.function,
          variable: THEME_EDITOR.variable,
          operator: THEME_EDITOR.operator,
          type: THEME_EDITOR.type,
        },
      });

      return true;
    } catch (err) {
      console.warn('[' + THEME_NAME + '] editorThemes fallback:', err);
      return false;
    }
  }

  function unregisterCodeMirrorTheme() {
    if (typeof acode === 'undefined' || !acode.require) return;
    try {
      var editorThemes = acode.require('editorThemes');
      if (editorThemes && typeof editorThemes.unregister === 'function') {
        editorThemes.unregister(EDITOR_THEME_ID);
      }
    } catch (err) {
      console.warn('[' + THEME_NAME + '] editorThemes unmount:', err);
    }
  }

  function registerTerminalTheme() {
    if (typeof acode === 'undefined' || !acode.require) return false;
    try {
      var terminal = acode.require('terminal');
      if (
        !terminal ||
        !terminal.themes ||
        typeof terminal.themes.register !== 'function'
      ) {
        return false;
      }
      if (typeof terminal.themes.unregister === 'function') {
        try {
          terminal.themes.unregister(TERMINAL_THEME_ID, PLUGIN_ID);
        } catch (_e) {}
      }
      terminal.themes.register(TERMINAL_THEME_ID, THEME_TERMINAL, PLUGIN_ID);
      return true;
    } catch (err) {
      console.warn('[' + THEME_NAME + '] terminal.themes fallback:', err);
      return false;
    }
  }

  function unregisterTerminalTheme() {
    if (typeof acode === 'undefined' || !acode.require) return;
    try {
      var terminal = acode.require('terminal');
      if (
        terminal &&
        terminal.themes &&
        typeof terminal.themes.unregister === 'function'
      ) {
        terminal.themes.unregister(TERMINAL_THEME_ID, PLUGIN_ID);
      }
    } catch (err) {
      console.warn('[' + THEME_NAME + '] terminal.themes unmount:', err);
    }
  }

  function registerAcodeTheme() {
    if (typeof acode === 'undefined' || !acode.require) return;
    try {
      var themes = acode.require('themes');
      var ThemeBuilder = acode.require('themeBuilder');
      if (themes && ThemeBuilder) {
        var customTheme = new ThemeBuilder(THEME_NAME, THEME_TYPE, THEME_VERSION);
        registeredThemeId = String(customTheme.id || THEME_NAME).toLowerCase();

        customTheme.autoDarkened = false;
        Object.keys(THEME_COLORS).forEach(function (key) {
          customTheme[key] = THEME_COLORS[key];
        });
        customTheme.preferredEditorTheme = EDITOR_THEME_ID;
        customTheme.preferredTerminalTheme = TERMINAL_THEME_ID;

        if (typeof themes.get === 'function' && themes.get(THEME_NAME)) {
          if (typeof themes.update === 'function') {
            themes.update(customTheme);
          }
        } else if (typeof themes.add === 'function') {
          themes.add(customTheme);
          if (typeof themes.update === 'function') {
            themes.update(customTheme);
          }
        }

        if (typeof themes.get === 'function') {
          var registered = themes.get(THEME_NAME);
          if (registered) {
            registered.autoDarkened = false;
            registered.darkenedPrimaryColor = THEME_COLORS.darkenedPrimaryColor;
            registered.preferredEditorTheme = EDITOR_THEME_ID;
            registered.preferredTerminalTheme = TERMINAL_THEME_ID;
          }
        }
      }
    } catch (err) {
      console.warn('[' + THEME_NAME + '] ThemeBuilder fallback:', err);
    }
  }

  if (typeof acode !== 'undefined' && typeof acode.setPluginInit === 'function') {
    acode.setPluginInit(PLUGIN_ID, function (baseUrl) {
      activeBaseUrl = typeof baseUrl === 'string' ? baseUrl : '';
      registerCodeMirrorTheme();
      registerTerminalTheme();
      registerAcodeTheme();
      syncThemeStyles();
      attachThemeListener();
    });

    if (typeof acode.setPluginUnmount === 'function') {
      acode.setPluginUnmount(PLUGIN_ID, function () {
        detachThemeListener();
        unregisterTerminalTheme();
        unregisterCodeMirrorTheme();
        removeStyles();
      });
    }
  }
})();
