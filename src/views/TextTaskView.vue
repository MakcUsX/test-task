<template>
  <section class="text-task">
    <header class="panel">
      <h2>Задача «Текст»</h2>
      <p>
        В этом примере намеренно использованы разные семантические элементы:
        заголовки, списки, цитата, таблица и фрагменты кода.
      </p>
    </header>

    <article class="panel article">
      <h3>Семантический элемент &lt;article&gt; — самостоятельная статья</h3>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat.
      </p>

      <blockquote>
        Семантический элемент &lt;blockquote&gt; — блочная цитата. Duis aute
        irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
        fugiat nulla pariatur.
      </blockquote>

      <h4>Семантический элемент &lt;ul&gt; — маркированный список</h4>
      <ul>
        <li>Lorem ipsum dolor sit amet.</li>
        <li>Consectetur adipiscing elit.</li>
        <li>Sed do eiusmod tempor incididunt.</li>
      </ul>

      <h4>Семантический элемент &lt;ol&gt; — нумерованный список</h4>
      <ol>
        <li>Ut enim ad minim veniam.</li>
        <li>Quis nostrud exercitation ullamco.</li>
        <li>Laboris nisi ut aliquip ex ea commodo consequat.</li>
      </ol>

      <h4>Семантический элемент &lt;table&gt; — таблица данных</h4>
      <table>
        <thead>
          <tr>
            <th scope="col">Lorem</th>
            <th scope="col">Ipsum</th>
            <th scope="col">Dolor</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Consectetur</th>
            <td>Adipiscing</td>
            <td>Elit</td>
          </tr>
          <tr>
            <th scope="row">Sed eiusmod</th>
            <td>Tempor</td>
            <td>Incididunt</td>
          </tr>
          <tr>
            <th scope="row">Ut labore</th>
            <td>Et dolore</td>
            <td>Magna aliqua</td>
          </tr>
        </tbody>
      </table>

      <h4>Семантический элемент &lt;code&gt; — фрагмент кода</h4>
      <p>
        Excepteur sint occaecat cupidatat non proident:
        <code>sunt in culpa qui officia deserunt mollit anim id est laborum</code>.
      </p>
    </article>
  </section>
</template>

<style scoped lang="scss">
.text-task {
  display: grid;
  gap: 16px;

  .panel {
    background: #ffffff;
    border: 1px solid var(--text-panel-border);
    border-radius: 14px;
    padding: 20px;
  }

  h2,
  h3,
  h4 {
    margin-top: 0;
    color: var(--text-heading);
  }

  h2 {
    margin-bottom: 10px;
  }

  p {
    margin: 0 0 var(--text-content-gap);
    line-height: 1.6;
  }

  .article p:last-child {
    margin-bottom: 0;
  }

  blockquote {
    margin: 0 0 var(--text-content-gap);
    padding: 12px 14px;
    border-left: 4px solid #335ec7;
    background: #f3f7ff;
  }

  ul,
  ol {
    margin: 0 0 var(--text-content-gap);
    padding-left: 22px;
    line-height: 1.5;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    margin: 0 0 var(--text-content-gap);
  }

  th,
  td {
    border: 1px solid #cad5e7;
    padding: 10px 12px;
    text-align: left;
  }

  thead {
    background: #eef3ff;
  }

  code {
    background: #edf0f7;
    padding: 3px 6px;
    border-radius: 6px;
  }
}
</style>
