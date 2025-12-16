<!doctype html>
<html lang="uk">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Glitch Text Viewer</title>
  <link rel="stylesheet" href="assets/main.css" />
  <script src="assets/page2.js" defer></script>
</head>
<body>
  <div class="app">
    <header class="topbar">
      <div class="topbar__title">
        <div class="pill">2</div>
        <h1>Glitch Text — Viewer</h1>
      </div>
      <nav class="topbar__nav">
        <a class="link" href="index.php">Повернутись на 1-шу сторінку</a>
      </nav>
    </header>

    <main class="layout layout--single">
      <section class="stage">
        <div class="stage__head">
          <h2 class="stage__title">Об’єкти з сервера</h2>
          <div class="pill">3</div>
        </div>

        <div class="meta meta--inline">
          <div class="meta__row"><span class="meta__k">Версія:</span> <span id="verOut" class="meta__v">—</span></div>
          <div class="meta__row"><span class="meta__k">Останнє оновлення:</span> <span id="timeOut" class="meta__v">—</span></div>
          <div class="meta__row"><span class="meta__k">Polling:</span> <span id="pollOut" class="meta__v">—</span></div>
        </div>

        <div id="serverStage" class="preview preview--viewer"></div>

        <div class="hint">
          Сторінка асинхронно отримує дані з PHP та періодично перевіряє зміни на сервері для регулярного оновлення.
        </div>
      </section>
    </main>
  </div>
</body>
</html>
