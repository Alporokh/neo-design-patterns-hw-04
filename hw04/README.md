# Домашнє завдання до Теми 4 — Породжувальні патерни

У цьому домашньому завданні реалізовано три породжувальні патерни проєктування на TypeScript: **Одинак**, **Будівельник** та **Прототип**.

---

## Патерни

### Singleton (Одинак)
`AppConfigService` — глобальний конфігураційний сервіс. Конструктор є приватним; єдиний екземпляр отримується через статичний метод `getInstance()`. Будь-який повторний виклик повертає той самий об'єкт.

### Builder (Будівельник)
`DocumentBuilder` — будівельник текстового документа. Надає fluent API: `addHeader()`, `addBody()`, `addFooter()` та `build()`. Порядок частин у документі фіксовано (заголовок → тіло → підпис) незалежно від порядку викликів.

### Prototype (Прототип)
`UserProfile` реалізує інтерфейс `UserProfilePrototype` з методом `clone()`. Метод повертає новий об'єкт із глибокою копією поля `permissions`, тому зміни у копії не впливають на оригінал.

---

## Структура проєкту

```
src/
├── singleton/
│   ├── AppConfigService.ts
│   └── main.ts
├── builder/
│   ├── DocumentBuilder.ts
│   └── main.ts
└── prototype/
    ├── UserProfilePrototype.ts
    ├── UserProfile.ts
    └── main.ts
```

---

## Встановлення

```bash
npm install
```

## Запуск

```bash
npx ts-node src/singleton/main.ts
npx ts-node src/builder/main.ts
npx ts-node src/prototype/main.ts
```

Або через npm-скрипти:

```bash
npm run singleton
npm run builder
npm run prototype
```
