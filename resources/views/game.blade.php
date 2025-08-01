<!DOCTYPE html>
<html lang="en">
<head>
    <link rel="stylesheet" href="{{ asset('css/styles.css') }}">
    <meta charset="UTF-8">
    <title>Steam More or Less</title>
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body class="bg-dark text-light">

    <div class="container py-4">

        <h1 class="mb-4 text-center">¿Cuál tiene más ventas?</h1>

        <div id="score" class="mb-3 fs-4 fw-bold text-center"></div>

        <div id="game-container" class="d-flex flex-wrap justify-content-center gap-4"></div>

        <p id="result" class="text-center fs-5 mt-4"></p>

    </div>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
    
    <script src="{{ asset('js/script.js') }}"></script>
</body>
</html>
