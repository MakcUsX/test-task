# Тестовые задания 1.0.1

SPA-приложение на Vue 3 и Vite с выполненными фронтенд-задачами.

## Локальный запуск

```bash
npm install
npm run dev
```

## Сборка

```bash
npm run build
npm run preview
```

## Публикация на GitHub Pages

В репозитории уже есть workflow `.github/workflows/deploy.yml`. Он собирает проект и публикует содержимое `dist` в GitHub Pages при push в ветку `main` или `master`.

1. Создайте пустой репозиторий на GitHub.
2. Добавьте remote и отправьте текущую ветку:

```bash
git remote add origin git@github.com:USER/REPOSITORY.git
git push -u origin master
```

3. В настройках GitHub-репозитория откройте `Settings` -> `Pages`.
4. В разделе `Build and deployment` выберите `Source: GitHub Actions`.
5. После завершения workflow сайт будет доступен по адресу GitHub Pages, который покажет GitHub.

Проект использует относительный `base` Vite и hash-роутинг, поэтому не зависит от имени репозитория на GitHub.
