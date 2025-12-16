<!doctype html>
<html lang="uk">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Glitch Text Builder</title>
  <link rel="stylesheet" href="./assets/main.css" />
  <script src="./assets/page1.js" defer></script>
</head>
<body>
  <div class="app">
    <header class="topbar">
      <div class="topbar__title">
        <div class="pill">1</div>
        <h1>Glitch Text — Builder</h1>
      </div>
      <nav class="topbar__nav">
        <a class="link" href="view.php">Перейти на 2-гу сторінку</a>
      </nav>
    </header>

    <main class="layout">
      <section class="panel">
        <h2 class="panel__title">Параметри об’єкта</h2>

        <form id="glitchForm" class="form">
          <div class="field">
            <label class="label" for="text">Текст</label>
            <input class="input" id="text" name="text" type="text" maxlength="60" required value="HELLO!" />
          </div>

          <div class="grid">
            <div class="field">
              <label class="label" for="fontSize">Розмір (px)</label>
              <input class="input" id="fontSize" name="fontSize" type="number" min="16" max="220" step="1" value="96" />
            </div>

            <div class="field">
              <label class="label" for="paddingY">Відступ Y (px)</label>
              <input class="input" id="paddingY" name="paddingY" type="number" min="0" max="80" step="1" value="10" />
            </div>

            <div class="field">
              <label class="label" for="paddingX">Відступ X (px)</label>
              <input class="input" id="paddingX" name="paddingX" type="number" min="0" max="120" step="1" value="14" />
            </div>

            <div class="field">
              <label class="label" for="durationMs">Тривалість (ms)</label>
              <input class="input" id="durationMs" name="durationMs" type="number" min="6" max="80" step="1" value="12" />
            </div>
          </div>

          <div class="grid">
            <div class="field">
              <label class="label" for="baseColor">Колір тексту</label>
              <input class="input input--color" id="baseColor" name="baseColor" type="color" value="#f6d8d5" />
            </div>

            <div class="field">
              <label class="label" for="ghostColor">Колір “двійника”</label>
              <input class="input input--color" id="ghostColor" name="ghostColor" type="color" value="#e0ffff" />
            </div>

            <div class="field">
              <label class="label" for="shadowA">Тінь A</label>
              <input class="input input--color" id="shadowA" name="shadowA" type="color" value="#ec2225" />
            </div>

            <div class="field">
              <label class="label" for="shadowB">Тінь B</label>
              <input class="input input--color" id="shadowB" name="shadowB" type="color" value="#00c2cb" />
            </div>
          </div>

          <div class="grid">
            <div class="field">
              <label class="label" for="bgA">Фон A</label>
              <input class="input input--color" id="bgA" name="bgA" type="color" value="#480d35" />
            </div>

            <div class="field">
              <label class="label" for="bgB">Фон B</label>
              <input class="input input--color" id="bgB" name="bgB" type="color" value="#17151d" />
            </div>

            <div class="field">
              <label class="label" for="hoverOnly">Режим</label>
              <select class="input" id="hoverOnly" name="hoverOnly">
                <option value="true" selected>Glitch лише при hover</option>
                <option value="false">Glitch постійно</option>
              </select>
            </div>

            <div class="field">
              <label class="label" for="count">Кількість (1..20)</label>
              <input class="input" id="count" name="count" type="number" min="1" max="20" step="1" value="1" />
            </div>
          </div>

          <div class="actions">
            <button class="btn" id="addBtn" type="button">Додати в набір</button>
            <button class="btn btn--primary" id="saveBtn" type="button">Зберегти на сервер</button>
            <button class="btn btn--danger" id="clearBtn" type="button">Очистити набір</button>
          </div>
        </form>

        <div class="meta">
          <div class="meta__row"><span class="meta__k">Статус:</span> <span id="status" class="meta__v">готово</span></div>
          <div class="meta__row"><span class="meta__k">Елементів у наборі:</span> <span id="countOut" class="meta__v">0</span></div>
        </div>
      </section>

      <section class="stage">
        <div class="stage__head">
          <h2 class="stage__title">Прев’ю об’єктів</h2>
          <div class="pill">3</div>
        </div>

        <div id="preview" class="preview"></div>

        <div class="hint">
          Порядок, кількість і контент задає користувач на цій сторінці. Збереження виконується асинхронно (fetch → PHP).
        </div>
      </section>
    </main>
  </div>
</body>
</html>
