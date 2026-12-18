self.__SERVER_FILES_MANIFEST={
  "version": 1,
  "config": {
    "env": {},
    "webpack": null,
    "typescript": {
      "ignoreBuildErrors": false
    },
    "typedRoutes": false,
    "distDir": ".next",
    "cleanDistDir": true,
    "assetPrefix": "",
    "cacheMaxMemorySize": 52428800,
    "configOrigin": "next.config.ts",
    "useFileSystemPublicRoutes": true,
    "generateEtags": true,
    "pageExtensions": [
      "tsx",
      "ts",
      "jsx",
      "js"
    ],
    "poweredByHeader": true,
    "compress": true,
    "images": {
      "deviceSizes": [
        640,
        750,
        828,
        1080,
        1200,
        1920,
        2048,
        3840
      ],
      "imageSizes": [
        32,
        48,
        64,
        96,
        128,
        256,
        384
      ],
      "path": "/_next/image",
      "loader": "default",
      "loaderFile": "",
      "domains": [],
      "disableStaticImages": false,
      "minimumCacheTTL": 14400,
      "formats": [
        "image/webp"
      ],
      "maximumRedirects": 3,
      "maximumResponseBody": 50000000,
      "dangerouslyAllowLocalIP": false,
      "dangerouslyAllowSVG": false,
      "contentSecurityPolicy": "script-src 'none'; frame-src 'none'; sandbox;",
      "contentDispositionType": "attachment",
      "localPatterns": [
        {
          "pathname": "**",
          "search": ""
        }
      ],
      "remotePatterns": [],
      "qualities": [
        75
      ],
      "unoptimized": false,
      "customCacheHandler": false
    },
    "devIndicators": {
      "position": "bottom-left"
    },
    "onDemandEntries": {
      "maxInactiveAge": 60000,
      "pagesBufferLength": 5
    },
    "basePath": "",
    "sassOptions": {},
    "trailingSlash": false,
    "i18n": null,
    "productionBrowserSourceMaps": false,
    "excludeDefaultMomentLocales": true,
    "reactProductionProfiling": false,
    "reactStrictMode": null,
    "reactMaxHeadersLength": 6000,
    "httpAgentOptions": {
      "keepAlive": true
    },
    "logging": {
      "serverFunctions": true,
      "browserToTerminal": "warn"
    },
    "compiler": {},
    "expireTime": 31536000,
    "staticPageGenerationTimeout": 60,
    "output": "standalone",
    "modularizeImports": {
      "@mui/icons-material": {
        "transform": "@mui/icons-material/{{member}}"
      },
      "lodash": {
        "transform": "lodash/{{member}}"
      }
    },
    "outputFileTracingRoot": "/home/runner/work/calk-uz/calk-uz",
    "cacheComponents": false,
    "cacheLife": {
      "default": {
        "stale": 300,
        "revalidate": 900,
        "expire": 4294967294
      },
      "seconds": {
        "stale": 30,
        "revalidate": 1,
        "expire": 60
      },
      "minutes": {
        "stale": 300,
        "revalidate": 60,
        "expire": 3600
      },
      "hours": {
        "stale": 300,
        "revalidate": 3600,
        "expire": 86400
      },
      "days": {
        "stale": 300,
        "revalidate": 86400,
        "expire": 604800
      },
      "weeks": {
        "stale": 300,
        "revalidate": 604800,
        "expire": 2592000
      },
      "max": {
        "stale": 300,
        "revalidate": 2592000,
        "expire": 31536000
      }
    },
    "cacheHandlers": {},
    "experimental": {
      "appNewScrollHandler": false,
      "useSkewCookie": false,
      "cssChunking": true,
      "multiZoneDraftMode": false,
      "appNavFailHandling": false,
      "prerenderEarlyExit": true,
      "serverMinification": true,
      "linkNoTouchStart": false,
      "caseSensitiveRoutes": false,
      "cachedNavigations": false,
      "partialFallbacks": false,
      "dynamicOnHover": false,
      "varyParams": false,
      "prefetchInlining": false,
      "preloadEntriesOnStart": true,
      "clientRouterFilter": true,
      "clientRouterFilterRedirects": false,
      "fetchCacheKeyPrefix": "",
      "proxyPrefetch": "flexible",
      "optimisticClientCache": true,
      "manualClientBasePath": false,
      "cpus": 3,
      "memoryBasedWorkersCount": false,
      "imgOptConcurrency": null,
      "imgOptTimeoutInSeconds": 7,
      "imgOptMaxInputPixels": 268402689,
      "imgOptSequentialRead": null,
      "imgOptSkipMetadata": null,
      "isrFlushToDisk": true,
      "workerThreads": false,
      "optimizeCss": false,
      "nextScriptWorkers": false,
      "scrollRestoration": false,
      "externalDir": false,
      "disableOptimizedLoading": false,
      "gzipSize": true,
      "craCompat": false,
      "esmExternals": true,
      "fullySpecified": false,
      "swcTraceProfiling": false,
      "forceSwcTransforms": false,
      "largePageDataBytes": 128000,
      "typedEnv": false,
      "parallelServerCompiles": false,
      "parallelServerBuildTraces": false,
      "ppr": false,
      "authInterrupts": false,
      "webpackMemoryOptimizations": false,
      "optimizeServerReact": true,
      "strictRouteTypes": false,
      "viewTransition": false,
      "removeUncaughtErrorAndRejectionListeners": false,
      "validateRSCRequestHeaders": false,
      "staleTimes": {
        "dynamic": 0,
        "static": 300
      },
      "reactDebugChannel": true,
      "serverComponentsHmrCache": true,
      "staticGenerationMaxConcurrency": 8,
      "staticGenerationMinPagesPerWorker": 25,
      "transitionIndicator": false,
      "gestureTransition": false,
      "inlineCss": false,
      "useCache": false,
      "globalNotFound": false,
      "browserDebugInfoInTerminal": "warn",
      "lockDistDir": true,
      "proxyClientMaxBodySize": 10485760,
      "hideLogsAfterAbort": false,
      "mcpServer": true,
      "turbopackFileSystemCacheForDev": true,
      "turbopackFileSystemCacheForBuild": false,
      "turbopackInferModuleSideEffects": true,
      "turbopackPluginRuntimeStrategy": "childProcesses",
      "optimizePackageImports": [
        "lucide-react",
        "date-fns",
        "lodash-es",
        "ramda",
        "antd",
        "react-bootstrap",
        "ahooks",
        "@ant-design/icons",
        "@headlessui/react",
        "@headlessui-float/react",
        "@heroicons/react/20/solid",
        "@heroicons/react/24/solid",
        "@heroicons/react/24/outline",
        "@visx/visx",
        "@tremor/react",
        "rxjs",
        "@mui/material",
        "@mui/icons-material",
        "recharts",
        "react-use",
        "effect",
        "@effect/schema",
        "@effect/platform",
        "@effect/platform-node",
        "@effect/platform-browser",
        "@effect/platform-bun",
        "@effect/sql",
        "@effect/sql-mssql",
        "@effect/sql-mysql2",
        "@effect/sql-pg",
        "@effect/sql-sqlite-node",
        "@effect/sql-sqlite-bun",
        "@effect/sql-sqlite-wasm",
        "@effect/sql-sqlite-react-native",
        "@effect/rpc",
        "@effect/rpc-http",
        "@effect/typeclass",
        "@effect/experimental",
        "@effect/opentelemetry",
        "@material-ui/core",
        "@material-ui/icons",
        "@tabler/icons-react",
        "mui-core",
        "react-icons/ai",
        "react-icons/bi",
        "react-icons/bs",
        "react-icons/cg",
        "react-icons/ci",
        "react-icons/di",
        "react-icons/fa",
        "react-icons/fa6",
        "react-icons/fc",
        "react-icons/fi",
        "react-icons/gi",
        "react-icons/go",
        "react-icons/gr",
        "react-icons/hi",
        "react-icons/hi2",
        "react-icons/im",
        "react-icons/io",
        "react-icons/io5",
        "react-icons/lia",
        "react-icons/lib",
        "react-icons/lu",
        "react-icons/md",
        "react-icons/pi",
        "react-icons/ri",
        "react-icons/rx",
        "react-icons/si",
        "react-icons/sl",
        "react-icons/tb",
        "react-icons/tfi",
        "react-icons/ti",
        "react-icons/vsc",
        "react-icons/wi"
      ],
      "trustHostHeader": false,
      "isExperimentalCompile": false
    },
    "htmlLimitedBots": "[\\w-]+-Google|Google-[\\w-]+|Chrome-Lighthouse|Slurp|DuckDuckBot|baiduspider|yandex|sogou|bitlybot|tumblr|vkShare|quora link preview|redditbot|ia_archiver|Bingbot|BingPreview|applebot|facebookexternalhit|facebookcatalog|Twitterbot|LinkedInBot|Slackbot|Discordbot|WhatsApp|SkypeUriPreview|Yeti|googleweblight",
    "bundlePagesRouterDependencies": false,
    "configFileName": "next.config.ts",
    "turbopack": {
      "resolveAlias": {
        "next-intl/config": "./i18n/request.ts"
      },
      "root": "/home/runner/work/calk-uz/calk-uz"
    },
    "distDirRoot": ".next",
    "_originalRedirects": [
      {
        "source": "/ru/calculator/perevody-iz-za-rubezha",
        "destination": "/ru/calculator/denezhnye-perevody",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/xorijdan-pul-otkazmalari",
        "destination": "/uz/calculator/pul-otkazmalari",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/perevody-iz-za-rubezha",
        "destination": "/uz/calculator/pul-otkazmalari",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/xorijdan-pul-otkazmalari",
        "destination": "/ru/calculator/denezhnye-perevody",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/remittances",
        "destination": "/ru/calculator/denezhnye-perevody",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/remittances",
        "destination": "/uz/calculator/pul-otkazmalari",
        "statusCode": 301
      },
      {
        "source": "/calculator/perevody-iz-za-rubezha",
        "destination": "/ru/calculator/denezhnye-perevody",
        "statusCode": 301
      },
      {
        "source": "/calculator/xorijdan-pul-otkazmalari",
        "destination": "/uz/calculator/pul-otkazmalari",
        "statusCode": 301
      },
      {
        "source": "/calculator/remittances",
        "destination": "/ru/calculator/denezhnye-perevody",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/sravnenie-depozitov",
        "destination": "/ru/calculator/depozit",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/depozitlarni-solishtirish",
        "destination": "/uz/calculator/depozit",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/sravnenie-depozitov",
        "destination": "/uz/calculator/depozit",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/depozitlarni-solishtirish",
        "destination": "/ru/calculator/depozit",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/deposit-comparison",
        "destination": "/ru/calculator/depozit",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/deposit-comparison",
        "destination": "/uz/calculator/depozit",
        "statusCode": 301
      },
      {
        "source": "/calculator/sravnenie-depozitov",
        "destination": "/ru/calculator/depozit",
        "statusCode": 301
      },
      {
        "source": "/calculator/depozitlarni-solishtirish",
        "destination": "/uz/calculator/depozit",
        "statusCode": 301
      },
      {
        "source": "/calculator/deposit-comparison",
        "destination": "/ru/calculator/depozit",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/kursy-bankov",
        "destination": "/ru/calculator/valyuta",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/bank-kurslari",
        "destination": "/uz/calculator/valyuta-konvertori",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/kursy-bankov",
        "destination": "/uz/calculator/valyuta-konvertori",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/bank-kurslari",
        "destination": "/ru/calculator/valyuta",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/bank-rates",
        "destination": "/ru/calculator/valyuta",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/bank-rates",
        "destination": "/uz/calculator/valyuta-konvertori",
        "statusCode": 301
      },
      {
        "source": "/calculator/kursy-bankov",
        "destination": "/ru/calculator/valyuta",
        "statusCode": 301
      },
      {
        "source": "/calculator/bank-kurslari",
        "destination": "/uz/calculator/valyuta-konvertori",
        "statusCode": 301
      },
      {
        "source": "/calculator/bank-rates",
        "destination": "/ru/calculator/valyuta",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/stoimost-poezdki",
        "destination": "/ru/calculator/rashod-topliva",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/sayohat-narxi",
        "destination": "/uz/calculator/yoqilgi-sarfi",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/stoimost-poezdki",
        "destination": "/uz/calculator/yoqilgi-sarfi",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/sayohat-narxi",
        "destination": "/ru/calculator/rashod-topliva",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/trip-cost",
        "destination": "/ru/calculator/rashod-topliva",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/trip-cost",
        "destination": "/uz/calculator/yoqilgi-sarfi",
        "statusCode": 301
      },
      {
        "source": "/calculator/stoimost-poezdki",
        "destination": "/ru/calculator/rashod-topliva",
        "statusCode": 301
      },
      {
        "source": "/calculator/sayohat-narxi",
        "destination": "/uz/calculator/yoqilgi-sarfi",
        "statusCode": 301
      },
      {
        "source": "/calculator/trip-cost",
        "destination": "/ru/calculator/rashod-topliva",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/internet",
        "destination": "/ru/calculator/tarify-zhkh",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/internet",
        "destination": "/uz/calculator/kommunal-tariflar",
        "statusCode": 301
      },
      {
        "source": "/calculator/internet",
        "destination": "/ru/calculator/tarify-zhkh",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/stoimost-pereezda",
        "destination": "/ru/calculator/stoimost-kvartiry",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/kochish-narxi",
        "destination": "/uz/calculator/kvartira-narxi",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/stoimost-pereezda",
        "destination": "/uz/calculator/kvartira-narxi",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/kochish-narxi",
        "destination": "/ru/calculator/stoimost-kvartiry",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/moving",
        "destination": "/ru/calculator/stoimost-kvartiry",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/moving",
        "destination": "/uz/calculator/kvartira-narxi",
        "statusCode": 301
      },
      {
        "source": "/calculator/stoimost-pereezda",
        "destination": "/ru/calculator/stoimost-kvartiry",
        "statusCode": 301
      },
      {
        "source": "/calculator/kochish-narxi",
        "destination": "/uz/calculator/kvartira-narxi",
        "statusCode": 301
      },
      {
        "source": "/calculator/moving",
        "destination": "/ru/calculator/stoimost-kvartiry",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/urozhaynost-khlopka",
        "destination": "/ru/category/unique",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/paxta-hosildorligi",
        "destination": "/uz/category/unique",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/urozhaynost-khlopka",
        "destination": "/uz/category/unique",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/paxta-hosildorligi",
        "destination": "/ru/category/unique",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/cotton-yield",
        "destination": "/ru/category/unique",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/cotton-yield",
        "destination": "/uz/category/unique",
        "statusCode": 301
      },
      {
        "source": "/calculator/urozhaynost-khlopka",
        "destination": "/ru/category/unique",
        "statusCode": 301
      },
      {
        "source": "/calculator/paxta-hosildorligi",
        "destination": "/uz/category/unique",
        "statusCode": 301
      },
      {
        "source": "/calculator/cotton-yield",
        "destination": "/ru/category/unique",
        "statusCode": 301
      },
      {
        "source": "/calculator/ndfl",
        "destination": "/ru/calculator/ndfl",
        "statusCode": 301
      },
      {
        "source": "/calculator/jshshs",
        "destination": "/uz/calculator/jshshs",
        "statusCode": 301
      },
      {
        "source": "/calculator/income-tax",
        "destination": "/ru/calculator/ndfl",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/ndfl",
        "destination": "/uz/calculator/jshshs",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/jshshs",
        "destination": "/ru/calculator/ndfl",
        "statusCode": 301
      },
      {
        "source": "/calculator/nds",
        "destination": "/ru/calculator/nds",
        "statusCode": 301
      },
      {
        "source": "/calculator/qqs",
        "destination": "/uz/calculator/qqs",
        "statusCode": 301
      },
      {
        "source": "/calculator/vat",
        "destination": "/ru/calculator/nds",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/nds",
        "destination": "/uz/calculator/qqs",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/qqs",
        "destination": "/ru/calculator/nds",
        "statusCode": 301
      },
      {
        "source": "/calculator/porog-nds",
        "destination": "/ru/calculator/porog-nds",
        "statusCode": 301
      },
      {
        "source": "/calculator/qqs-chegarasi",
        "destination": "/uz/calculator/qqs-chegarasi",
        "statusCode": 301
      },
      {
        "source": "/calculator/vat-threshold",
        "destination": "/ru/calculator/porog-nds",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/porog-nds",
        "destination": "/uz/calculator/qqs-chegarasi",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/qqs-chegarasi",
        "destination": "/ru/calculator/porog-nds",
        "statusCode": 301
      },
      {
        "source": "/calculator/nalog-na-imushchestvo",
        "destination": "/ru/calculator/nalog-na-imushchestvo",
        "statusCode": 301
      },
      {
        "source": "/calculator/mol-mulk-soligi",
        "destination": "/uz/calculator/mol-mulk-soligi",
        "statusCode": 301
      },
      {
        "source": "/calculator/property-tax",
        "destination": "/ru/calculator/nalog-na-imushchestvo",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/nalog-na-imushchestvo",
        "destination": "/uz/calculator/mol-mulk-soligi",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/mol-mulk-soligi",
        "destination": "/ru/calculator/nalog-na-imushchestvo",
        "statusCode": 301
      },
      {
        "source": "/calculator/zemelnyy-nalog",
        "destination": "/ru/calculator/zemelnyy-nalog",
        "statusCode": 301
      },
      {
        "source": "/calculator/yer-soligi",
        "destination": "/uz/calculator/yer-soligi",
        "statusCode": 301
      },
      {
        "source": "/calculator/land-tax",
        "destination": "/ru/calculator/zemelnyy-nalog",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/zemelnyy-nalog",
        "destination": "/uz/calculator/yer-soligi",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/yer-soligi",
        "destination": "/ru/calculator/zemelnyy-nalog",
        "statusCode": 301
      },
      {
        "source": "/calculator/transportnyy-nalog",
        "destination": "/ru/calculator/transportnyy-nalog",
        "statusCode": 301
      },
      {
        "source": "/calculator/transport-soligi",
        "destination": "/uz/calculator/transport-soligi",
        "statusCode": 301
      },
      {
        "source": "/calculator/vehicle-tax",
        "destination": "/ru/calculator/transportnyy-nalog",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/transportnyy-nalog",
        "destination": "/uz/calculator/transport-soligi",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/transport-soligi",
        "destination": "/ru/calculator/transportnyy-nalog",
        "statusCode": 301
      },
      {
        "source": "/calculator/nalog-na-pribyl",
        "destination": "/ru/calculator/nalog-na-pribyl",
        "statusCode": 301
      },
      {
        "source": "/calculator/foyda-soligi",
        "destination": "/uz/calculator/foyda-soligi",
        "statusCode": 301
      },
      {
        "source": "/calculator/corporate-tax",
        "destination": "/ru/calculator/nalog-na-pribyl",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/nalog-na-pribyl",
        "destination": "/uz/calculator/foyda-soligi",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/foyda-soligi",
        "destination": "/ru/calculator/nalog-na-pribyl",
        "statusCode": 301
      },
      {
        "source": "/calculator/peni-po-nalogam",
        "destination": "/ru/calculator/peni-po-nalogam",
        "statusCode": 301
      },
      {
        "source": "/calculator/soliq-peniyasi",
        "destination": "/uz/calculator/soliq-peniyasi",
        "statusCode": 301
      },
      {
        "source": "/calculator/tax-penalty",
        "destination": "/ru/calculator/peni-po-nalogam",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/peni-po-nalogam",
        "destination": "/uz/calculator/soliq-peniyasi",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/soliq-peniyasi",
        "destination": "/ru/calculator/peni-po-nalogam",
        "statusCode": 301
      },
      {
        "source": "/calculator/nalog-samozanyatyh",
        "destination": "/ru/calculator/nalog-samozanyatyh",
        "statusCode": 301
      },
      {
        "source": "/calculator/oz-ozini-band-qilganlar-soligi",
        "destination": "/uz/calculator/oz-ozini-band-qilganlar-soligi",
        "statusCode": 301
      },
      {
        "source": "/calculator/self-employed",
        "destination": "/ru/calculator/nalog-samozanyatyh",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/nalog-samozanyatyh",
        "destination": "/uz/calculator/oz-ozini-band-qilganlar-soligi",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/oz-ozini-band-qilganlar-soligi",
        "destination": "/ru/calculator/nalog-samozanyatyh",
        "statusCode": 301
      },
      {
        "source": "/calculator/nalog-s-oborota",
        "destination": "/ru/calculator/nalog-s-oborota",
        "statusCode": 301
      },
      {
        "source": "/calculator/aylanma-soligi",
        "destination": "/uz/calculator/aylanma-soligi",
        "statusCode": 301
      },
      {
        "source": "/calculator/turnover-tax",
        "destination": "/ru/calculator/nalog-s-oborota",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/nalog-s-oborota",
        "destination": "/uz/calculator/aylanma-soligi",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/aylanma-soligi",
        "destination": "/ru/calculator/nalog-s-oborota",
        "statusCode": 301
      },
      {
        "source": "/calculator/zarplata",
        "destination": "/ru/calculator/zarplata",
        "statusCode": 301
      },
      {
        "source": "/calculator/ish-haqi",
        "destination": "/uz/calculator/ish-haqi",
        "statusCode": 301
      },
      {
        "source": "/calculator/salary",
        "destination": "/ru/calculator/zarplata",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/zarplata",
        "destination": "/uz/calculator/ish-haqi",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/ish-haqi",
        "destination": "/ru/calculator/zarplata",
        "statusCode": 301
      },
      {
        "source": "/calculator/otpusknye",
        "destination": "/ru/calculator/otpusknye",
        "statusCode": 301
      },
      {
        "source": "/calculator/tatil-puli",
        "destination": "/uz/calculator/tatil-puli",
        "statusCode": 301
      },
      {
        "source": "/calculator/vacation-pay",
        "destination": "/ru/calculator/otpusknye",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/otpusknye",
        "destination": "/uz/calculator/tatil-puli",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/tatil-puli",
        "destination": "/ru/calculator/otpusknye",
        "statusCode": 301
      },
      {
        "source": "/calculator/bolnichnyy",
        "destination": "/ru/calculator/bolnichnyy",
        "statusCode": 301
      },
      {
        "source": "/calculator/kasallik-varaqasi",
        "destination": "/uz/calculator/kasallik-varaqasi",
        "statusCode": 301
      },
      {
        "source": "/calculator/sick-leave",
        "destination": "/ru/calculator/bolnichnyy",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/bolnichnyy",
        "destination": "/uz/calculator/kasallik-varaqasi",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/kasallik-varaqasi",
        "destination": "/ru/calculator/bolnichnyy",
        "statusCode": 301
      },
      {
        "source": "/calculator/dekretnye",
        "destination": "/ru/calculator/dekretnye",
        "statusCode": 301
      },
      {
        "source": "/calculator/tugruq-tatili",
        "destination": "/uz/calculator/tugruq-tatili",
        "statusCode": 301
      },
      {
        "source": "/calculator/maternity",
        "destination": "/ru/calculator/dekretnye",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/dekretnye",
        "destination": "/uz/calculator/tugruq-tatili",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/tugruq-tatili",
        "destination": "/ru/calculator/dekretnye",
        "statusCode": 301
      },
      {
        "source": "/calculator/kompensatsiya-pri-uvolnenii",
        "destination": "/ru/calculator/kompensatsiya-pri-uvolnenii",
        "statusCode": 301
      },
      {
        "source": "/calculator/ishdan-boshatish-kompensatsiyasi",
        "destination": "/uz/calculator/ishdan-boshatish-kompensatsiyasi",
        "statusCode": 301
      },
      {
        "source": "/calculator/severance",
        "destination": "/ru/calculator/kompensatsiya-pri-uvolnenii",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/kompensatsiya-pri-uvolnenii",
        "destination": "/uz/calculator/ishdan-boshatish-kompensatsiyasi",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/ishdan-boshatish-kompensatsiyasi",
        "destination": "/ru/calculator/kompensatsiya-pri-uvolnenii",
        "statusCode": 301
      },
      {
        "source": "/calculator/alimenty",
        "destination": "/ru/calculator/alimenty",
        "statusCode": 301
      },
      {
        "source": "/calculator/nafaqa",
        "destination": "/uz/calculator/nafaqa",
        "statusCode": 301
      },
      {
        "source": "/calculator/alimony",
        "destination": "/ru/calculator/alimenty",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/alimenty",
        "destination": "/uz/calculator/nafaqa",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/nafaqa",
        "destination": "/ru/calculator/alimenty",
        "statusCode": 301
      },
      {
        "source": "/calculator/sverhuroochnye",
        "destination": "/ru/calculator/sverhuroochnye",
        "statusCode": 301
      },
      {
        "source": "/calculator/ortiqcha-ish-vaqti",
        "destination": "/uz/calculator/ortiqcha-ish-vaqti",
        "statusCode": 301
      },
      {
        "source": "/calculator/overtime",
        "destination": "/ru/calculator/sverhuroochnye",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/sverhuroochnye",
        "destination": "/uz/calculator/ortiqcha-ish-vaqti",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/ortiqcha-ish-vaqti",
        "destination": "/ru/calculator/sverhuroochnye",
        "statusCode": 301
      },
      {
        "source": "/calculator/pensiya",
        "destination": "/ru/calculator/pensiya",
        "statusCode": 301
      },
      {
        "source": "/calculator/pension",
        "destination": "/ru/calculator/pensiya",
        "statusCode": 301
      },
      {
        "source": "/calculator/kredit",
        "destination": "/ru/calculator/kredit",
        "statusCode": 301
      },
      {
        "source": "/calculator/credit",
        "destination": "/ru/calculator/kredit",
        "statusCode": 301
      },
      {
        "source": "/calculator/ipoteka",
        "destination": "/ru/calculator/ipoteka",
        "statusCode": 301
      },
      {
        "source": "/calculator/mortgage",
        "destination": "/ru/calculator/ipoteka",
        "statusCode": 301
      },
      {
        "source": "/calculator/avtokredit",
        "destination": "/ru/calculator/avtokredit",
        "statusCode": 301
      },
      {
        "source": "/calculator/auto-credit",
        "destination": "/ru/calculator/avtokredit",
        "statusCode": 301
      },
      {
        "source": "/calculator/rassrochka",
        "destination": "/ru/calculator/rassrochka",
        "statusCode": 301
      },
      {
        "source": "/calculator/bolib-tolash",
        "destination": "/uz/calculator/bolib-tolash",
        "statusCode": 301
      },
      {
        "source": "/calculator/installment",
        "destination": "/ru/calculator/rassrochka",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/rassrochka",
        "destination": "/uz/calculator/bolib-tolash",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/bolib-tolash",
        "destination": "/ru/calculator/rassrochka",
        "statusCode": 301
      },
      {
        "source": "/calculator/dosrochnoe-pogashenie",
        "destination": "/ru/calculator/dosrochnoe-pogashenie",
        "statusCode": 301
      },
      {
        "source": "/calculator/muddatidan-oldin-tolash",
        "destination": "/uz/calculator/muddatidan-oldin-tolash",
        "statusCode": 301
      },
      {
        "source": "/calculator/early-repayment",
        "destination": "/ru/calculator/dosrochnoe-pogashenie",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/dosrochnoe-pogashenie",
        "destination": "/uz/calculator/muddatidan-oldin-tolash",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/muddatidan-oldin-tolash",
        "destination": "/ru/calculator/dosrochnoe-pogashenie",
        "statusCode": 301
      },
      {
        "source": "/calculator/refinansirovanie",
        "destination": "/ru/calculator/refinansirovanie",
        "statusCode": 301
      },
      {
        "source": "/calculator/qayta-moliyalashtirish",
        "destination": "/uz/calculator/qayta-moliyalashtirish",
        "statusCode": 301
      },
      {
        "source": "/calculator/refinancing",
        "destination": "/ru/calculator/refinansirovanie",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/refinansirovanie",
        "destination": "/uz/calculator/qayta-moliyalashtirish",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/qayta-moliyalashtirish",
        "destination": "/ru/calculator/refinansirovanie",
        "statusCode": 301
      },
      {
        "source": "/calculator/depozit",
        "destination": "/ru/calculator/depozit",
        "statusCode": 301
      },
      {
        "source": "/calculator/deposit",
        "destination": "/ru/calculator/depozit",
        "statusCode": 301
      },
      {
        "source": "/calculator/slozhnyy-protsent",
        "destination": "/ru/calculator/slozhnyy-protsent",
        "statusCode": 301
      },
      {
        "source": "/calculator/murakkab-foiz",
        "destination": "/uz/calculator/murakkab-foiz",
        "statusCode": 301
      },
      {
        "source": "/calculator/compound-interest",
        "destination": "/ru/calculator/slozhnyy-protsent",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/slozhnyy-protsent",
        "destination": "/uz/calculator/murakkab-foiz",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/murakkab-foiz",
        "destination": "/ru/calculator/slozhnyy-protsent",
        "statusCode": 301
      },
      {
        "source": "/calculator/valyuta",
        "destination": "/ru/calculator/valyuta",
        "statusCode": 301
      },
      {
        "source": "/calculator/valyuta-konvertori",
        "destination": "/uz/calculator/valyuta-konvertori",
        "statusCode": 301
      },
      {
        "source": "/calculator/currency-converter",
        "destination": "/ru/calculator/valyuta",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/valyuta",
        "destination": "/uz/calculator/valyuta-konvertori",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/valyuta-konvertori",
        "destination": "/ru/calculator/valyuta",
        "statusCode": 301
      },
      {
        "source": "/calculator/denezhnye-perevody",
        "destination": "/ru/calculator/denezhnye-perevody",
        "statusCode": 301
      },
      {
        "source": "/calculator/pul-otkazmalari",
        "destination": "/uz/calculator/pul-otkazmalari",
        "statusCode": 301
      },
      {
        "source": "/calculator/money-transfer",
        "destination": "/ru/calculator/denezhnye-perevody",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/denezhnye-perevody",
        "destination": "/uz/calculator/pul-otkazmalari",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/pul-otkazmalari",
        "destination": "/ru/calculator/denezhnye-perevody",
        "statusCode": 301
      },
      {
        "source": "/calculator/rastamozhka",
        "destination": "/ru/calculator/rastamozhka",
        "statusCode": 301
      },
      {
        "source": "/calculator/customs",
        "destination": "/ru/calculator/rastamozhka",
        "statusCode": 301
      },
      {
        "source": "/calculator/osago",
        "destination": "/ru/calculator/osago",
        "statusCode": 301
      },
      {
        "source": "/calculator/rashod-topliva",
        "destination": "/ru/calculator/rashod-topliva",
        "statusCode": 301
      },
      {
        "source": "/calculator/yoqilgi-sarfi",
        "destination": "/uz/calculator/yoqilgi-sarfi",
        "statusCode": 301
      },
      {
        "source": "/calculator/fuel-consumption",
        "destination": "/ru/calculator/rashod-topliva",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/rashod-topliva",
        "destination": "/uz/calculator/yoqilgi-sarfi",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/yoqilgi-sarfi",
        "destination": "/ru/calculator/rashod-topliva",
        "statusCode": 301
      },
      {
        "source": "/calculator/lizing-avto",
        "destination": "/ru/calculator/lizing-avto",
        "statusCode": 301
      },
      {
        "source": "/calculator/avto-lizing",
        "destination": "/uz/calculator/avto-lizing",
        "statusCode": 301
      },
      {
        "source": "/calculator/car-leasing",
        "destination": "/ru/calculator/lizing-avto",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/lizing-avto",
        "destination": "/uz/calculator/avto-lizing",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/avto-lizing",
        "destination": "/ru/calculator/lizing-avto",
        "statusCode": 301
      },
      {
        "source": "/calculator/elektrichestvo",
        "destination": "/ru/calculator/elektrichestvo",
        "statusCode": 301
      },
      {
        "source": "/calculator/elektr-energiya",
        "destination": "/uz/calculator/elektr-energiya",
        "statusCode": 301
      },
      {
        "source": "/calculator/electricity",
        "destination": "/ru/calculator/elektrichestvo",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/elektrichestvo",
        "destination": "/uz/calculator/elektr-energiya",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/elektr-energiya",
        "destination": "/ru/calculator/elektrichestvo",
        "statusCode": 301
      },
      {
        "source": "/calculator/gaz",
        "destination": "/ru/calculator/gaz",
        "statusCode": 301
      },
      {
        "source": "/calculator/gas",
        "destination": "/ru/calculator/gaz",
        "statusCode": 301
      },
      {
        "source": "/calculator/voda",
        "destination": "/ru/calculator/voda",
        "statusCode": 301
      },
      {
        "source": "/calculator/suv",
        "destination": "/uz/calculator/suv",
        "statusCode": 301
      },
      {
        "source": "/calculator/water",
        "destination": "/ru/calculator/voda",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/voda",
        "destination": "/uz/calculator/suv",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/suv",
        "destination": "/ru/calculator/voda",
        "statusCode": 301
      },
      {
        "source": "/calculator/otoplenie",
        "destination": "/ru/calculator/otoplenie",
        "statusCode": 301
      },
      {
        "source": "/calculator/isitish",
        "destination": "/uz/calculator/isitish",
        "statusCode": 301
      },
      {
        "source": "/calculator/heating",
        "destination": "/ru/calculator/otoplenie",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/otoplenie",
        "destination": "/uz/calculator/isitish",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/isitish",
        "destination": "/ru/calculator/otoplenie",
        "statusCode": 301
      },
      {
        "source": "/calculator/obshchaya-kommunalka",
        "destination": "/ru/calculator/obshchaya-kommunalka",
        "statusCode": 301
      },
      {
        "source": "/calculator/umumiy-kommunal",
        "destination": "/uz/calculator/umumiy-kommunal",
        "statusCode": 301
      },
      {
        "source": "/calculator/utilities-total",
        "destination": "/ru/calculator/obshchaya-kommunalka",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/obshchaya-kommunalka",
        "destination": "/uz/calculator/umumiy-kommunal",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/umumiy-kommunal",
        "destination": "/ru/calculator/obshchaya-kommunalka",
        "statusCode": 301
      },
      {
        "source": "/calculator/tarify-zhkh",
        "destination": "/ru/calculator/tarify-zhkh",
        "statusCode": 301
      },
      {
        "source": "/calculator/kommunal-tariflar",
        "destination": "/uz/calculator/kommunal-tariflar",
        "statusCode": 301
      },
      {
        "source": "/calculator/utility-tariffs",
        "destination": "/ru/calculator/tarify-zhkh",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/tarify-zhkh",
        "destination": "/uz/calculator/kommunal-tariflar",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/kommunal-tariflar",
        "destination": "/ru/calculator/tarify-zhkh",
        "statusCode": 301
      },
      {
        "source": "/calculator/stoimost-kvartiry",
        "destination": "/ru/calculator/stoimost-kvartiry",
        "statusCode": 301
      },
      {
        "source": "/calculator/kvartira-narxi",
        "destination": "/uz/calculator/kvartira-narxi",
        "statusCode": 301
      },
      {
        "source": "/calculator/apartment-cost",
        "destination": "/ru/calculator/stoimost-kvartiry",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/stoimost-kvartiry",
        "destination": "/uz/calculator/kvartira-narxi",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/kvartira-narxi",
        "destination": "/ru/calculator/stoimost-kvartiry",
        "statusCode": 301
      },
      {
        "source": "/calculator/arenda-vs-pokupka",
        "destination": "/ru/calculator/arenda-vs-pokupka",
        "statusCode": 301
      },
      {
        "source": "/calculator/ijara-vs-sotib-olish",
        "destination": "/uz/calculator/ijara-vs-sotib-olish",
        "statusCode": 301
      },
      {
        "source": "/calculator/rental",
        "destination": "/ru/calculator/arenda-vs-pokupka",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/arenda-vs-pokupka",
        "destination": "/uz/calculator/ijara-vs-sotib-olish",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/ijara-vs-sotib-olish",
        "destination": "/ru/calculator/arenda-vs-pokupka",
        "statusCode": 301
      },
      {
        "source": "/calculator/stoimost-remonta",
        "destination": "/ru/calculator/stoimost-remonta",
        "statusCode": 301
      },
      {
        "source": "/calculator/tamirlash-narxi",
        "destination": "/uz/calculator/tamirlash-narxi",
        "statusCode": 301
      },
      {
        "source": "/calculator/renovation",
        "destination": "/ru/calculator/stoimost-remonta",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/stoimost-remonta",
        "destination": "/uz/calculator/tamirlash-narxi",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/tamirlash-narxi",
        "destination": "/ru/calculator/stoimost-remonta",
        "statusCode": 301
      },
      {
        "source": "/calculator/kalkulyator-ip",
        "destination": "/ru/calculator/kalkulyator-ip",
        "statusCode": 301
      },
      {
        "source": "/calculator/yatt-kalkulyatori",
        "destination": "/uz/calculator/yatt-kalkulyatori",
        "statusCode": 301
      },
      {
        "source": "/calculator/ip-calculator",
        "destination": "/ru/calculator/kalkulyator-ip",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/kalkulyator-ip",
        "destination": "/uz/calculator/yatt-kalkulyatori",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/yatt-kalkulyatori",
        "destination": "/ru/calculator/kalkulyator-ip",
        "statusCode": 301
      },
      {
        "source": "/calculator/kalkulyator-ooo",
        "destination": "/ru/calculator/kalkulyator-ooo",
        "statusCode": 301
      },
      {
        "source": "/calculator/mchj-kalkulyatori",
        "destination": "/uz/calculator/mchj-kalkulyatori",
        "statusCode": 301
      },
      {
        "source": "/calculator/llc-calculator",
        "destination": "/ru/calculator/kalkulyator-ooo",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/kalkulyator-ooo",
        "destination": "/uz/calculator/mchj-kalkulyatori",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/mchj-kalkulyatori",
        "destination": "/ru/calculator/kalkulyator-ooo",
        "statusCode": 301
      },
      {
        "source": "/calculator/marzhinalnost",
        "destination": "/ru/calculator/marzhinalnost",
        "statusCode": 301
      },
      {
        "source": "/calculator/marjinallik",
        "destination": "/uz/calculator/marjinallik",
        "statusCode": 301
      },
      {
        "source": "/calculator/margin",
        "destination": "/ru/calculator/marzhinalnost",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/marzhinalnost",
        "destination": "/uz/calculator/marjinallik",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/marjinallik",
        "destination": "/ru/calculator/marzhinalnost",
        "statusCode": 301
      },
      {
        "source": "/calculator/tochka-bezubytochnosti",
        "destination": "/ru/calculator/tochka-bezubytochnosti",
        "statusCode": 301
      },
      {
        "source": "/calculator/zararsizlik-nuqtasi",
        "destination": "/uz/calculator/zararsizlik-nuqtasi",
        "statusCode": 301
      },
      {
        "source": "/calculator/break-even",
        "destination": "/ru/calculator/tochka-bezubytochnosti",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/tochka-bezubytochnosti",
        "destination": "/uz/calculator/zararsizlik-nuqtasi",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/zararsizlik-nuqtasi",
        "destination": "/ru/calculator/tochka-bezubytochnosti",
        "statusCode": 301
      },
      {
        "source": "/calculator/vozvrat-investitsiy",
        "destination": "/ru/calculator/vozvrat-investitsiy",
        "statusCode": 301
      },
      {
        "source": "/calculator/investitsiya-qaytimi",
        "destination": "/uz/calculator/investitsiya-qaytimi",
        "statusCode": 301
      },
      {
        "source": "/calculator/roi",
        "destination": "/ru/calculator/vozvrat-investitsiy",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/vozvrat-investitsiy",
        "destination": "/uz/calculator/investitsiya-qaytimi",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/investitsiya-qaytimi",
        "destination": "/ru/calculator/vozvrat-investitsiy",
        "statusCode": 301
      },
      {
        "source": "/calculator/stoimost-sotrudnika",
        "destination": "/ru/calculator/stoimost-sotrudnika",
        "statusCode": 301
      },
      {
        "source": "/calculator/xodim-narxi",
        "destination": "/uz/calculator/xodim-narxi",
        "statusCode": 301
      },
      {
        "source": "/calculator/employer-cost",
        "destination": "/ru/calculator/stoimost-sotrudnika",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/stoimost-sotrudnika",
        "destination": "/uz/calculator/xodim-narxi",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/xodim-narxi",
        "destination": "/ru/calculator/stoimost-sotrudnika",
        "statusCode": 301
      },
      {
        "source": "/calculator/kaloriy",
        "destination": "/ru/calculator/kaloriy",
        "statusCode": 301
      },
      {
        "source": "/calculator/kaloriya",
        "destination": "/uz/calculator/kaloriya",
        "statusCode": 301
      },
      {
        "source": "/calculator/calories",
        "destination": "/ru/calculator/kaloriy",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/kaloriy",
        "destination": "/uz/calculator/kaloriya",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/kaloriya",
        "destination": "/ru/calculator/kaloriy",
        "statusCode": 301
      },
      {
        "source": "/calculator/indeks-massy-tela",
        "destination": "/ru/calculator/indeks-massy-tela",
        "statusCode": 301
      },
      {
        "source": "/calculator/tana-massa-indeksi",
        "destination": "/uz/calculator/tana-massa-indeksi",
        "statusCode": 301
      },
      {
        "source": "/calculator/bmi",
        "destination": "/ru/calculator/indeks-massy-tela",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/indeks-massy-tela",
        "destination": "/uz/calculator/tana-massa-indeksi",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/tana-massa-indeksi",
        "destination": "/ru/calculator/indeks-massy-tela",
        "statusCode": 301
      },
      {
        "source": "/calculator/idealnyy-ves",
        "destination": "/ru/calculator/idealnyy-ves",
        "statusCode": 301
      },
      {
        "source": "/calculator/ideal-vazn",
        "destination": "/uz/calculator/ideal-vazn",
        "statusCode": 301
      },
      {
        "source": "/calculator/ideal-weight",
        "destination": "/ru/calculator/idealnyy-ves",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/idealnyy-ves",
        "destination": "/uz/calculator/ideal-vazn",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/ideal-vazn",
        "destination": "/ru/calculator/idealnyy-ves",
        "statusCode": 301
      },
      {
        "source": "/calculator/bzhu",
        "destination": "/ru/calculator/bzhu",
        "statusCode": 301
      },
      {
        "source": "/calculator/oyu",
        "destination": "/uz/calculator/oyu",
        "statusCode": 301
      },
      {
        "source": "/calculator/macros",
        "destination": "/ru/calculator/bzhu",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/bzhu",
        "destination": "/uz/calculator/oyu",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/oyu",
        "destination": "/ru/calculator/bzhu",
        "statusCode": 301
      },
      {
        "source": "/calculator/beremennost",
        "destination": "/ru/calculator/beremennost",
        "statusCode": 301
      },
      {
        "source": "/calculator/homiladorlik",
        "destination": "/uz/calculator/homiladorlik",
        "statusCode": 301
      },
      {
        "source": "/calculator/pregnancy",
        "destination": "/ru/calculator/beremennost",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/beremennost",
        "destination": "/uz/calculator/homiladorlik",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/homiladorlik",
        "destination": "/ru/calculator/beremennost",
        "statusCode": 301
      },
      {
        "source": "/calculator/ovulyatsiya",
        "destination": "/ru/calculator/ovulyatsiya",
        "statusCode": 301
      },
      {
        "source": "/calculator/ovulyatsiya-kalkulyatori",
        "destination": "/uz/calculator/ovulyatsiya-kalkulyatori",
        "statusCode": 301
      },
      {
        "source": "/calculator/ovulation",
        "destination": "/ru/calculator/ovulyatsiya",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/ovulyatsiya",
        "destination": "/uz/calculator/ovulyatsiya-kalkulyatori",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/ovulyatsiya-kalkulyatori",
        "destination": "/ru/calculator/ovulyatsiya",
        "statusCode": 301
      },
      {
        "source": "/calculator/stoimost-obucheniya",
        "destination": "/ru/calculator/stoimost-obucheniya",
        "statusCode": 301
      },
      {
        "source": "/calculator/oqish-narxi",
        "destination": "/uz/calculator/oqish-narxi",
        "statusCode": 301
      },
      {
        "source": "/calculator/tuition",
        "destination": "/ru/calculator/stoimost-obucheniya",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/stoimost-obucheniya",
        "destination": "/uz/calculator/oqish-narxi",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/oqish-narxi",
        "destination": "/ru/calculator/stoimost-obucheniya",
        "statusCode": 301
      },
      {
        "source": "/calculator/obrazovatelnyy-kredit",
        "destination": "/ru/calculator/obrazovatelnyy-kredit",
        "statusCode": 301
      },
      {
        "source": "/calculator/talim-krediti",
        "destination": "/uz/calculator/talim-krediti",
        "statusCode": 301
      },
      {
        "source": "/calculator/education-loan",
        "destination": "/ru/calculator/obrazovatelnyy-kredit",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/obrazovatelnyy-kredit",
        "destination": "/uz/calculator/talim-krediti",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/talim-krediti",
        "destination": "/ru/calculator/obrazovatelnyy-kredit",
        "statusCode": 301
      },
      {
        "source": "/calculator/gpa",
        "destination": "/ru/calculator/gpa",
        "statusCode": 301
      },
      {
        "source": "/calculator/zakat",
        "destination": "/ru/calculator/zakat",
        "statusCode": 301
      },
      {
        "source": "/calculator/zakot",
        "destination": "/uz/calculator/zakot",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/zakat",
        "destination": "/uz/calculator/zakot",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/zakot",
        "destination": "/ru/calculator/zakat",
        "statusCode": 301
      },
      {
        "source": "/calculator/fitr-sadaka",
        "destination": "/ru/calculator/fitr-sadaka",
        "statusCode": 301
      },
      {
        "source": "/calculator/fitr-sadaqa",
        "destination": "/uz/calculator/fitr-sadaqa",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/fitr-sadaka",
        "destination": "/uz/calculator/fitr-sadaqa",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/fitr-sadaqa",
        "destination": "/ru/calculator/fitr-sadaka",
        "statusCode": 301
      },
      {
        "source": "/calculator/fidiya-sadaka",
        "destination": "/ru/calculator/fidiya-sadaka",
        "statusCode": 301
      },
      {
        "source": "/calculator/fidiya-sadaqa",
        "destination": "/uz/calculator/fidiya-sadaqa",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/fidiya-sadaka",
        "destination": "/uz/calculator/fidiya-sadaqa",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/fidiya-sadaqa",
        "destination": "/ru/calculator/fidiya-sadaka",
        "statusCode": 301
      },
      {
        "source": "/calculator/kurban",
        "destination": "/ru/calculator/kurban",
        "statusCode": 301
      },
      {
        "source": "/calculator/qurbon",
        "destination": "/uz/calculator/qurbon",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/kurban",
        "destination": "/uz/calculator/qurbon",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/qurbon",
        "destination": "/ru/calculator/kurban",
        "statusCode": 301
      },
      {
        "source": "/calculator/protsenty",
        "destination": "/ru/calculator/protsenty",
        "statusCode": 301
      },
      {
        "source": "/calculator/foiz",
        "destination": "/uz/calculator/foiz",
        "statusCode": 301
      },
      {
        "source": "/calculator/percentage",
        "destination": "/ru/calculator/protsenty",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/protsenty",
        "destination": "/uz/calculator/foiz",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/foiz",
        "destination": "/ru/calculator/protsenty",
        "statusCode": 301
      },
      {
        "source": "/calculator/skidki",
        "destination": "/ru/calculator/skidki",
        "statusCode": 301
      },
      {
        "source": "/calculator/chegirma",
        "destination": "/uz/calculator/chegirma",
        "statusCode": 301
      },
      {
        "source": "/calculator/discount",
        "destination": "/ru/calculator/skidki",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/skidki",
        "destination": "/uz/calculator/chegirma",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/chegirma",
        "destination": "/ru/calculator/skidki",
        "statusCode": 301
      },
      {
        "source": "/calculator/kalkulyator-dat",
        "destination": "/ru/calculator/kalkulyator-dat",
        "statusCode": 301
      },
      {
        "source": "/calculator/sana-kalkulyatori",
        "destination": "/uz/calculator/sana-kalkulyatori",
        "statusCode": 301
      },
      {
        "source": "/calculator/date-calc",
        "destination": "/ru/calculator/kalkulyator-dat",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/kalkulyator-dat",
        "destination": "/uz/calculator/sana-kalkulyatori",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/sana-kalkulyatori",
        "destination": "/ru/calculator/kalkulyator-dat",
        "statusCode": 301
      },
      {
        "source": "/calculator/ploshchad",
        "destination": "/ru/calculator/ploshchad",
        "statusCode": 301
      },
      {
        "source": "/calculator/maydon",
        "destination": "/uz/calculator/maydon",
        "statusCode": 301
      },
      {
        "source": "/calculator/area",
        "destination": "/ru/calculator/ploshchad",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/ploshchad",
        "destination": "/uz/calculator/maydon",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/maydon",
        "destination": "/ru/calculator/ploshchad",
        "statusCode": 301
      },
      {
        "source": "/calculator/konverter-edinits",
        "destination": "/ru/calculator/konverter-edinits",
        "statusCode": 301
      },
      {
        "source": "/calculator/birlik-konvertori",
        "destination": "/uz/calculator/birlik-konvertori",
        "statusCode": 301
      },
      {
        "source": "/calculator/unit-converter",
        "destination": "/ru/calculator/konverter-edinits",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/konverter-edinits",
        "destination": "/uz/calculator/birlik-konvertori",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/birlik-konvertori",
        "destination": "/ru/calculator/konverter-edinits",
        "statusCode": 301
      },
      {
        "source": "/calculator/chislo-propisyu",
        "destination": "/ru/calculator/chislo-propisyu",
        "statusCode": 301
      },
      {
        "source": "/calculator/sonni-soz-bilan",
        "destination": "/uz/calculator/sonni-soz-bilan",
        "statusCode": 301
      },
      {
        "source": "/calculator/number-to-words",
        "destination": "/ru/calculator/chislo-propisyu",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/chislo-propisyu",
        "destination": "/uz/calculator/sonni-soz-bilan",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/sonni-soz-bilan",
        "destination": "/ru/calculator/chislo-propisyu",
        "statusCode": 301
      },
      {
        "source": "/calculator/vozrast",
        "destination": "/ru/calculator/vozrast",
        "statusCode": 301
      },
      {
        "source": "/calculator/yosh",
        "destination": "/uz/calculator/yosh",
        "statusCode": 301
      },
      {
        "source": "/calculator/age",
        "destination": "/ru/calculator/vozrast",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/vozrast",
        "destination": "/uz/calculator/yosh",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/yosh",
        "destination": "/ru/calculator/vozrast",
        "statusCode": 301
      },
      {
        "source": "/calculator/generator-chisel",
        "destination": "/ru/calculator/generator-chisel",
        "statusCode": 301
      },
      {
        "source": "/calculator/son-generatori",
        "destination": "/uz/calculator/son-generatori",
        "statusCode": 301
      },
      {
        "source": "/calculator/random",
        "destination": "/ru/calculator/generator-chisel",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/generator-chisel",
        "destination": "/uz/calculator/son-generatori",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/son-generatori",
        "destination": "/ru/calculator/generator-chisel",
        "statusCode": 301
      },
      {
        "source": "/calculator/kalkulyator-onlayn",
        "destination": "/ru/calculator/kalkulyator-onlayn",
        "statusCode": 301
      },
      {
        "source": "/calculator/onlayn-kalkulyator",
        "destination": "/uz/calculator/onlayn-kalkulyator",
        "statusCode": 301
      },
      {
        "source": "/calculator/basic-calculator",
        "destination": "/ru/calculator/kalkulyator-onlayn",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/kalkulyator-onlayn",
        "destination": "/uz/calculator/onlayn-kalkulyator",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/onlayn-kalkulyator",
        "destination": "/ru/calculator/kalkulyator-onlayn",
        "statusCode": 301
      },
      {
        "source": "/calculator/pasportnye-sbory",
        "destination": "/ru/calculator/pasportnye-sbory",
        "statusCode": 301
      },
      {
        "source": "/calculator/pasport-yigimlari",
        "destination": "/uz/calculator/pasport-yigimlari",
        "statusCode": 301
      },
      {
        "source": "/calculator/passport-fees",
        "destination": "/ru/calculator/pasportnye-sbory",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/pasportnye-sbory",
        "destination": "/uz/calculator/pasport-yigimlari",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/pasport-yigimlari",
        "destination": "/ru/calculator/pasportnye-sbory",
        "statusCode": 301
      },
      {
        "source": "/calculator/gosposhliny",
        "destination": "/ru/calculator/gosposhliny",
        "statusCode": 301
      },
      {
        "source": "/calculator/davlat-boji",
        "destination": "/uz/calculator/davlat-boji",
        "statusCode": 301
      },
      {
        "source": "/calculator/state-duties",
        "destination": "/ru/calculator/gosposhliny",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/gosposhliny",
        "destination": "/uz/calculator/davlat-boji",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/davlat-boji",
        "destination": "/ru/calculator/gosposhliny",
        "statusCode": 301
      },
      {
        "source": "/calculator/svadba",
        "destination": "/ru/calculator/svadba",
        "statusCode": 301
      },
      {
        "source": "/calculator/toy",
        "destination": "/uz/calculator/toy",
        "statusCode": 301
      },
      {
        "source": "/calculator/wedding",
        "destination": "/ru/calculator/svadba",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/svadba",
        "destination": "/uz/calculator/toy",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/toy",
        "destination": "/ru/calculator/svadba",
        "statusCode": 301
      },
      {
        "source": "/calculator/stoimost-vizy",
        "destination": "/ru/calculator/stoimost-vizy",
        "statusCode": 301
      },
      {
        "source": "/calculator/viza-narxi",
        "destination": "/uz/calculator/viza-narxi",
        "statusCode": 301
      },
      {
        "source": "/calculator/visa-cost",
        "destination": "/ru/calculator/stoimost-vizy",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/stoimost-vizy",
        "destination": "/uz/calculator/viza-narxi",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/viza-narxi",
        "destination": "/ru/calculator/stoimost-vizy",
        "statusCode": 301
      },
      {
        "source": "/calculator/brv",
        "destination": "/ru/calculator/brv",
        "statusCode": 301
      },
      {
        "source": "/calculator/bhm",
        "destination": "/uz/calculator/bhm",
        "statusCode": 301
      },
      {
        "source": "/uz/calculator/brv",
        "destination": "/uz/calculator/bhm",
        "statusCode": 301
      },
      {
        "source": "/ru/calculator/bhm",
        "destination": "/ru/calculator/brv",
        "statusCode": 301
      },
      {
        "source": "/about",
        "destination": "/ru/about",
        "statusCode": 301
      },
      {
        "source": "/contact",
        "destination": "/ru/contact",
        "statusCode": 301
      },
      {
        "source": "/privacy",
        "destination": "/ru/privacy",
        "statusCode": 301
      },
      {
        "source": "/terms",
        "destination": "/ru/terms",
        "statusCode": 301
      },
      {
        "source": "/updates",
        "destination": "/ru/updates",
        "statusCode": 301
      },
      {
        "source": "/methodology",
        "destination": "/ru/methodology",
        "statusCode": 301
      },
      {
        "source": "/privacy-policy",
        "destination": "/ru/privacy",
        "statusCode": 301
      },
      {
        "source": "/ru/privacy-policy",
        "destination": "/ru/privacy",
        "statusCode": 301
      },
      {
        "source": "/uz/privacy-policy",
        "destination": "/uz/privacy",
        "statusCode": 301
      },
      {
        "source": "/category/:id",
        "destination": "/ru/category/:id",
        "statusCode": 301
      },
      {
        "source": "/author/:id",
        "destination": "/ru/author/:id",
        "statusCode": 301
      }
    ]
  },
  "appDir": "/home/runner/work/calk-uz/calk-uz",
  "relativeAppDir": "",
  "files": [
    ".next/routes-manifest.json",
    ".next/server/pages-manifest.json",
    ".next/build-manifest.json",
    ".next/prerender-manifest.json",
    ".next/server/functions-config-manifest.json",
    ".next/server/middleware-manifest.json",
    ".next/server/middleware-build-manifest.js",
    ".next/server/app-paths-manifest.json",
    ".next/app-path-routes-manifest.json",
    ".next/server/server-reference-manifest.js",
    ".next/server/server-reference-manifest.json",
    ".next/server/prefetch-hints.json",
    ".next/BUILD_ID",
    ".next/server/next-font-manifest.js",
    ".next/server/next-font-manifest.json",
    ".next/required-server-files.json"
  ],
  "ignore": []
}