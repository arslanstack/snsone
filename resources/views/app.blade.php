<!DOCTYPE html>
<html lang="en-GB">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        {{-- Primary SEO --}}
        <title>S&S Builders Trading Ltd — Expert Construction &amp; Trading, UK</title>
        <meta name="description" content="S&S Builders Trading Ltd is a UK-registered construction and trading company delivering residential builds, commercial construction, interior fit-out and material supply nationwide from Morden, London.">
        <meta name="keywords" content="builders London, construction company UK, residential builds, new builds, commercial construction, interior fit-out, trading supply, Morden builders, SM4, Greater London">
        <meta name="author" content="S&S Builders Trading Ltd">
        <meta name="robots" content="index, follow">
        <meta name="theme-color" content="#1A1A1A">

        {{-- Canonical --}}
        <link rel="canonical" href="https://ssbuilders.co.uk">

        {{-- Open Graph --}}
        <meta property="og:type" content="website">
        <meta property="og:site_name" content="S&S Builders Trading Ltd">
        <meta property="og:title" content="S&S Builders Trading Ltd — Expert Construction &amp; Trading, UK">
        <meta property="og:description" content="UK-registered construction and trading company. Residential builds, commercial construction, fit-out and trading supply — delivered nationwide from Morden, London.">
        <meta property="og:url" content="https://ssbuilders.co.uk">
        <meta property="og:image" content="https://ssbuilders.co.uk/assets/aerial-shot-concrete-roof-pouring.jpg">
        <meta property="og:image:width" content="1200">
        <meta property="og:image:height" content="630">
        <meta property="og:image:alt" content="Aerial view of an S&S Builders construction site">
        <meta property="og:locale" content="en_GB">

        {{-- Twitter / X Card --}}
        <meta name="twitter:card" content="summary_large_image">
        <meta name="twitter:title" content="S&S Builders Trading Ltd — Expert Construction &amp; Trading, UK">
        <meta name="twitter:description" content="UK-registered construction and trading company. Residential builds, commercial construction, fit-out and trading supply — delivered nationwide.">
        <meta name="twitter:image" content="https://ssbuilders.co.uk/assets/aerial-shot-concrete-roof-pouring.jpg">

        {{-- Geo --}}
        <meta name="geo.region" content="GB-ENG">
        <meta name="geo.placename" content="Morden, London">
        <meta name="geo.position" content="51.4014;-0.1958">
        <meta name="ICBM" content="51.4014, -0.1958">

        {{-- Structured Data (LocalBusiness) — @verbatim prevents Blade parsing @ symbols --}}
        @verbatim
        <script type="application/ld+json">
        {
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "S&S Builders Trading Ltd",
            "description": "UK-registered construction and trading company delivering residential builds, commercial construction, fit-out and trading supply nationwide.",
            "url": "https://ssbuilders.co.uk",
            "telephone": "+442000000000",
            "email": "contact@snsbuilder.co.uk",
            "foundingDate": "2018",
            "address": {
                "@type": "PostalAddress",
                "streetAddress": "Suite 21/25, 124 Middleton Road",
                "addressLocality": "Morden",
                "addressRegion": "England",
                "postalCode": "SM4 6RW",
                "addressCountry": "GB"
            },
            "geo": {
                "@type": "GeoCoordinates",
                "latitude": 51.4014,
                "longitude": -0.1958
            },
            "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"],
                "opens": "08:00",
                "closes": "17:30"
            },
            "sameAs": []
        }
        </script>
        @endverbatim

        {{-- Favicons --}}
        <link rel="icon" href="/favicon.ico" sizes="any">
        <link rel="icon" href="/favicon.svg" type="image/svg+xml">

        {{-- Google Fonts: Syne (display), Inter (body), JetBrains Mono --}}
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400..800&family=Inter:wght@300..700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">

        {{-- Inline style to set HTML background on load (prevents flash) --}}
        <style>
            html { background-color: #1a1a1a; }
        </style>

        @fonts
        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        <x-inertia::head />
    </head>
    <body class="font-sans antialiased">
        <x-inertia::app />
    </body>
</html>
