Frontmike | Михаил

# QuizApp1

Интерактивное приложение для создания и прохождения викторин.

## 🚀 Быстрый старт

### Установка зависимостей

```bash
npm install
```

### Запуск проекта в dev режиме

```bash
npm run dev
```

### Сборка production версии

```bash
npm run build
```

### Предпросмотр сборки

```bash
npm run preview
```

## 🛠 Вспомогательные команды

## Форматирование кода (Prettier)

#### Проверить форматирование без изменений

```bash
npx prettier . --check
```

#### Отформатировать все файлы

```bash
npx prettier . --write
```

## 📁 Структура проекта

QuizApp1/

```
├── public/             # Статические файлы
├── src/
│   ├── app/                    
│   ├── assets/         # Шрифты, стили
│   ├── components/     # Переиспользуемые React компоненты
│   ├── constants/      # Константы
│   ├── context/        # Контекст
│   ├── hooks/          # Кастомные хуки
│   ├── layouts/        # Слои
│   ├── pages/          # Страницы приложения
│   └── utils/          # Вспомогательные функции
├── index.html
├── package.json
├── vite.config.ts
└── .prettierrc
```

## 📝 Конфигурация Prettier

```json
{
  "tabWidth": 2,
  "singleQuote": true,
  "semi": true,
  "trailingComma": "es5",
  "printWidth": 80,
  "bracketSpacing": true,
  "endOfLine": "lf",
  "jsxSingleQuote": false,
  "bracketSameLine": false,
  "arrowParens": "always"
}
```
