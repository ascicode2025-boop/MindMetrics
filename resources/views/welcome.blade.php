<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>MindMetrics - Kenali Kepribadianmu</title>
    <link rel="icon" type="image/png" sizes="32x32" href="{{ asset('Assets/favicon.png') }}?v=2">
    <link rel="icon" type="image/png" sizes="16x16" href="{{ asset('Assets/favicon.png') }}?v=2">
    <link rel="shortcut icon" href="{{ asset('Assets/favicon.png') }}?v=2">
    <link rel="apple-touch-icon" href="{{ asset('Assets/favicon.png') }}?v=2">

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">

    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/app.jsx'])
</head>

<body>
    <div id="app"></div>
</body>
</html>
