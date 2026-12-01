# ОТЧЁТ ПО ЛАБОРАТОРНОЙ РАБОТЕ №2

**Главная страница React-приложения с mock-загрузкой и первыми хуками**

|              |                                                                                    |
| ------------ | ---------------------------------------------------------------------------------- |
| Проект       | «Токенвхор» — браузерная аркадная игра с виртуальными токенами                     |
| Лабораторная | №2. Главная страница, mock-данные и хуки `useState` / `useEffect`                  |
| Ветка        | `lab-2`                                                                            |
| Репозиторий  | https://github.com/GolubiJmikh/tokenwhor/tree/lab-2                                |
| Стек         | React 19, TypeScript, Vite, CSS, react-router-dom. Backend и Redux не используются |

## 1. Цель работы

Доработать главную страницу приложения «Токенвхор» (лобби): выполнить вёрстку, получить данные
через mock-функцию, имитирующую ответ сервера, сохранить их в состоянии React с помощью `useState`,
запустить загрузку через `useEffect`, показать состояние «Загрузка...» и вывести данные в интерфейсе.

## 2. Выполненная работа

| Требование ЛР2             | Реализация в проекте                                                                                                                                                   |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Сверстать главную страницу | Страница `LobbyPage`: шапка с навигацией и балансом, hero-блок с названием и описанием, карточки статистики, быстрые действия, задания дня, последние операции, footer |
| Использовать mock-данные   | `src/mocks/api.ts`: функции `fetchWalletMock`, `fetchQuestsMock`, `fetchLeaderboardMock` возвращают `Promise` с задержкой через `setTimeout`                           |
| Применить `useState`       | Хранятся транзакции, купленные предметы, дата бонуса, задания дня и флаги загрузки                                                                                     |
| Применить `useEffect`      | При открытии приложения и лобби запускаются mock-запросы (пустой массив зависимостей)                                                                                  |
| Показывать «Загрузка...»   | Компонент `Loader` отображается, пока `isLoading === true`                                                                                                             |
| Вывести данные             | Списки строятся через `map`; статистика считается через `filter` / `reduce`                                                                                            |
| Разделить на компоненты    | `Header`, `Footer`, `Hero`, `StatsGrid`, `StatCard`, `FeatureCards`, `QuestList`, `TransactionList`, `SectionHeading`, `Loader`; данные передаются через props         |

Дополнительно выполнен рефакторинг: монолитный `App.tsx` разделён на `components/`, `pages/`,
`mocks/`, `hooks/`, `utils/`; обновлена цветовая палитра; все подписи переведены на русский язык.

## 3. Структура главной страницы

- Шапка: логотип «Токенвхор», навигация по шести разделам, текущий баланс.
- Hero-блок: заголовок «Играй. Выигрывай. Собирай.», описание приложения, кнопки «Начать игру»
  и «Получить бонус», изображение монеты.
- Карточки статистики: баланс, уровень с прогресс-баром, количество операций.
- Быстрый доступ: карточки-ссылки на рулетку, магазин и профиль.
- Задания дня: список заданий с прогрессом и наградой.
- Последние операции: четыре последние транзакции со ссылкой на полную историю.
- Footer с пометкой о demo-данных.

## 4. Mock-данные и их поля

Основная сущность `TokenTransaction` (`src/types/token.ts`):

| Поле           | Тип                                          | Назначение                            |
| -------------- | -------------------------------------------- | ------------------------------------- |
| `id`           | `string`                                     | Уникальный идентификатор операции     |
| `description`  | `string`                                     | Описание операции                     |
| `amount`       | `number`                                     | Начислено (+) или списано (−) токенов |
| `category`     | `'game' \| 'bonus' \| 'purchase' \| 'quest'` | Категория операции                    |
| `status`       | `'completed' \| 'cancelled'`                 | Статус                                |
| `createdAt`    | `string` (ISO)                               | Дата и время                          |
| `isBonus`      | `boolean`                                    | Признак бонусной операции             |
| `balanceAfter` | `number`                                     | Баланс после операции                 |

Дополнительные сущности: `Quest` (задание дня: `title`, `kind`, `target`, `reward`),
`ShopItem`, `LeaderboardPlayer`, `WalletSnapshot` (снимок кошелька, который «отдаёт сервер»).

Файл `src/mocks/api.ts`:

```ts
function delay<T>(value: T, ms = 700): Promise<T> {
  return new Promise((resolve) => {
    window.setTimeout(() => resolve(value), ms);
  });
}

export function fetchWalletMock(): Promise<WalletSnapshot> {
  const saved = loadWallet();
  return delay(
    saved ?? {
      transactions: initialTransactions.map((tx) => ({ ...tx })),
      purchased: [],
      lastBonus: null,
    },
  );
}
```

Задержка 700 мс нужна, чтобы состояние загрузки было видно в интерфейсе. При повторном
открытии данные берутся из `localStorage`, что имитирует сохранённый на сервере профиль.

## 5. Созданные компоненты

| Файл                             | Назначение          | Props                                                                            |
| -------------------------------- | ------------------- | -------------------------------------------------------------------------------- |
| `pages/LobbyPage.tsx`            | Главная страница    | `isLoading, balance, level, progress, transactions, canClaimBonus, onClaimBonus` |
| `components/Header.tsx`          | Шапка с навигацией  | `balance, isLoading`                                                             |
| `components/Hero.tsx`            | Приветственный блок | `canClaimBonus, onClaimBonus, message`                                           |
| `components/StatsGrid.tsx`       | Сетка статистики    | `balance, level, progress, operationsCount`                                      |
| `components/StatCard.tsx`        | Карточка показателя | `label, value, hint?, progress?`                                                 |
| `components/FeatureCards.tsx`    | Быстрые действия    | —                                                                                |
| `components/QuestList.tsx`       | Список заданий      | `quests, transactions`                                                           |
| `components/TransactionList.tsx` | Список операций     | `transactions`                                                                   |
| `components/SectionHeading.tsx`  | Заголовок секции    | `eyebrow, title, action?`                                                        |
| `components/Loader.tsx`          | Индикатор загрузки  | `text?`                                                                          |
| `components/Footer.tsx`          | Подвал              | —                                                                                |

## 6. Где используется `useState`

- `hooks/useWallet.ts`: `transactions`, `purchased`, `lastBonus` — данные из mock-источника;
  `isLoading` — флаг, пока ответ не пришёл.
- `pages/LobbyPage.tsx`: `quests` и `isQuestsLoading` — задания дня; `message` — текст
  результата действия (получение бонуса).
- Остальные страницы: `result` (игра), `message` (магазин), `filter` (история), `players` (лидерборд).

## 7. Где используется `useEffect`

- `hooks/useWallet.ts`: при монтировании вызывает `fetchWalletMock()`, после ответа кладёт данные
  в состояние и снимает `isLoading`. Второй эффект сохраняет состояние в `localStorage`, но только
  после завершения загрузки, чтобы не затереть данные пустым массивом.
- `pages/LobbyPage.tsx`: при открытии лобби вызывает `fetchQuestsMock()`.
- Во всех эффектах передан пустой массив зависимостей `[]` — запрос выполняется один раз.
  Функция очистки выставляет флаг `isActive = false`, чтобы не обновлять состояние размонтированного компонента.

```ts
useEffect(() => {
  let isActive = true;
  fetchQuestsMock().then((data) => {
    if (!isActive) return;
    setQuests(data);
    setIsQuestsLoading(false);
  });
  return () => {
    isActive = false;
  };
}, []);
```

## 8. Последовательность работы страницы

1. Приложение открывается, `transactions` пустой, `isLoading === true`.
2. Пользователь видит шапку, hero-блок и индикаторы «Загрузка данных игрока...» / «Загрузка заданий...».
3. `useEffect` запускает `fetchWalletMock()` и `fetchQuestsMock()`.
4. Через ~0,7 с Promise разрешается, вызываются `setTransactions(data)` и `setIsLoading(false)`.
5. React перерисовывает страницу: появляются статистика, задания и последние операции.

## 9. Скриншот

![Главная страница Токенвхор](./screenshots/lab-02-lobby.png)

## 10. Проверка

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # tsc -b && vite build — без ошибок
npm run lint    # без ошибок
```

В браузере проверено: сначала отображается «Загрузка...», затем появляются 5 стартовых
транзакций, статистика и 4 задания. Ошибок в консоли нет.

## 11. Итог

Главная страница «Токенвхор» сверстана и разделена на компоненты. Данные приходят из
mock-источника с имитацией сетевой задержки, хранятся в `useState`, загрузка запускается
в `useEffect`, до получения ответа показывается состояние загрузки.

Ссылка: https://github.com/GolubiJmikh/tokenwhor/tree/lab-2
