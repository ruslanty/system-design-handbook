import { locales, type BaseLesson, type Lesson, type Locale } from './content'
import { fundamentals } from './extra-fundamentals'
import { cases } from './extra-cases'
export interface Section { title:string; text:string }
export interface Step { title:string; ask:string; decision:string; mistake:string }
export interface Quiz { question:string; options:string[]; correct:number; explanation:string }
export interface LessonContent { subtitle:string; intro:string; sections:Section[]; steps?:Step[]; quizzes:Quiz[]; refs:{title:string;url:string}[] }
const baseHandbook:Record<Locale,Record<BaseLesson,LessonContent>> = {
  "en": {
    "framework": {
      "subtitle": "A repeatable process for turning a problem into an architecture.",
      "intro": "System design begins with questions, not boxes on a diagram. The objective is to find the simplest system that meets the agreed requirements, then identify what would make it insufficient. Use this framework as a checklist, not a rigid recipe: new information can send you back to an earlier step.",
      "sections": [
        {
          "title": "Start with the problem",
          "text": "Separate what the system must do from how well it must do it. A feature list is not a scaling plan, and a high RPS target does not tell you which features are necessary."
        },
        {
          "title": "From estimates to decisions",
          "text": "Use rough estimates to choose what deserves investigation. A number such as 1,000 RPS is not a database capacity limit; benchmark the actual workload before choosing components."
        },
        {
          "title": "Make trade-offs explicit",
          "text": "Write down why you chose a solution, what can fail, and what you would change when constraints change. A design that is simpler today and can evolve tomorrow may be better than a distributed design from day one."
        }
      ],
      "steps": [
        {
          "title": "Functional Requirements",
          "ask": "Who uses the service? What operations must work? What is out of scope?",
          "decision": "Create a short link from an HTTP(S) URL and redirect visitors. Analytics and custom aliases are outside the first release.",
          "mistake": "Designing features that nobody requested."
        },
        {
          "title": "Non-Functional Requirements",
          "ask": "Which latency, availability, consistency and security targets matter?",
          "decision": "Example target: p95 redirect latency below 100 ms at the service boundary; 99.9% successful redirects in a rolling 30-day window, excluding invalid links. Newly created links must be readable.",
          "mistake": "Stating ‘fast’ or ‘highly available’ without a metric or scope."
        },
        {
          "title": "Back-of-the-Envelope Estimation",
          "ask": "How many users, requests, stored records and bytes? What is the peak?",
          "decision": "100,000 DAU × 10 operations/day ≈ 11.6 average RPS; with a 10× peak factor ≈ 116 peak RPS. Validate the assumed read/write mix.",
          "mistake": "Treating estimates as measured capacity."
        },
        {
          "title": "API & Data Model",
          "ask": "What contracts, keys, constraints and access patterns are necessary?",
          "decision": "POST /links creates a mapping; GET /{code} redirects. Store a unique code, destination URL and creation timestamp.",
          "mistake": "Choosing a database before understanding queries and uniqueness constraints."
        },
        {
          "title": "High-Level Design",
          "ask": "Which components are actually needed? How does each request travel?",
          "decision": "Start with client → application → primary database. The application validates the destination, creates a code or retrieves the mapping.",
          "mistake": "Adding caches, queues or microservices without a demonstrated need."
        },
        {
          "title": "Deep Dive",
          "ask": "Which component or operation deserves detailed analysis?",
          "decision": "Evaluate code generation: a unique database constraint detects collisions; random Base62 codes require retry on conflicts. Define redirect status and caching policy.",
          "mistake": "Explaining the diagram but ignoring concurrency, failure modes or invalid inputs."
        },
        {
          "title": "Bottlenecks & Scaling",
          "ask": "Where are limits, single points of failure and recovery risks?",
          "decision": "Measure application and DB saturation. Add cache for repeated reads only if it helps; add application instances when CPU or concurrency becomes a constraint.",
          "mistake": "Assuming replication solves write capacity, or that more nodes always improve reliability."
        }
      ],
      "quizzes": [
        {
          "question": "What should be defined before choosing infrastructure?",
          "options": [
            "Functional requirements and measurable constraints",
            "A complete list of microservices",
            "A preferred cloud provider"
          ],
          "correct": 0,
          "explanation": "Requirements and constraints determine what the infrastructure must support."
        },
        {
          "question": "A rough estimate predicts 100 RPS. What does it establish?",
          "options": [
            "That one database can handle the workload",
            "A starting workload assumption to validate",
            "That sharding is necessary"
          ],
          "correct": 1,
          "explanation": "Capacity depends on the actual access patterns, hardware, software and measurements."
        }
      ],
      "refs": [
        {
          "title": "Google SRE Workbook — Implementing SLOs",
          "url": "https://sre.google/workbook/implementing-slos/"
        }
      ]
    },
    "capacity": {
      "subtitle": "Estimate the workload before choosing the infrastructure.",
      "intro": "Capacity estimation turns product assumptions into approximate resource demand. You do not need perfect forecasts to start. Make assumptions explicit, keep the units consistent, and revisit them after measuring real traffic.",
      "sections": [
        {
          "title": "Traffic: DAU, RPS and peak load",
          "text": "DAU counts active users per day, not simultaneous connections. Daily requests = DAU × requests per user per day. Average RPS = daily requests ÷ 86,400. Peak RPS uses an assumed multiplier; use an observed traffic distribution when available. Divide peak traffic by the expected read/write proportions."
        },
        {
          "title": "Storage and bandwidth",
          "text": "Estimate how much new data is written, how long it is retained, and how many copies exist. The calculator assumes one new record per write. Estimate network throughput from peak RPS × combined request and response bytes × 8. Separate ingress, egress and replication when sizing a real system."
        },
        {
          "title": "Availability and error budgets",
          "text": "A time-based availability target of 99.9% over 30 days permits 43.2 minutes of total unavailability. This is different from a request-based SLO: 99.9% successful requests limits failed operations, not minutes. Define what counts as a good event, the measurement boundary and the evaluation window."
        },
        {
          "title": "What this estimate cannot answer",
          "text": "Capacity also depends on query complexity, connection limits, memory, CPU, disk I/O, tail latency, replication and burst patterns. Test the actual workload at expected peaks; leave headroom and define overload behavior."
        }
      ],
      "quizzes": [
        {
          "question": "864,000 requests per day. What is the average RPS?",
          "options": [
            "100",
            "10",
            "1,000"
          ],
          "correct": 1,
          "explanation": "864,000 ÷ 86,400 = 10 requests/s."
        },
        {
          "question": "Does 99.9% successful requests imply exactly 43.2 minutes of downtime in 30 days?",
          "options": [
            "Yes",
            "Only if RPS exceeds 100",
            "No"
          ],
          "correct": 2,
          "explanation": "Request-based and time-based availability are distinct measurements."
        }
      ],
      "refs": [
        {
          "title": "Google SRE — Availability Table",
          "url": "https://sre.google/sre-book/availability-table/"
        },
        {
          "title": "Google SRE Workbook — Implementing SLOs",
          "url": "https://sre.google/workbook/implementing-slos/"
        }
      ]
    },
    "cache": {
      "subtitle": "Reduce repeated database work without hiding the costs.",
      "intro": "A cache stores a copy of data so that repeated requests do not need to fetch or compute the original value every time. It can reduce latency and backend demand, but adds another component whose behavior must be understood.",
      "sections": [
        {
          "title": "Cache-aside, hits and misses",
          "text": "The application checks the cache. A hit returns the stored value. A miss queries the database, fills the cache and returns the result. For 10,000 read requests/s and a 90% hit rate, about 1,000 reads/s reach the database in the simple steady-state model."
        },
        {
          "title": "TTL, eviction and invalidation",
          "text": "TTL defines when an entry expires. Eviction removes entries when capacity is constrained; policies such as LRU or LFU approximate which entries are less useful. Invalidation removes or updates entries when the source changes. Expiry alone does not guarantee immediate consistency. Concurrent reads and writes can repopulate stale values even after an invalidation."
        },
        {
          "title": "Cache Stampede",
          "text": "When a popular key expires, concurrent misses can cause many identical backend requests. Request Coalescing groups concurrent requests for the same key behind one refill. Use bounded waits, timeouts and safe coordination. TTL jitter spreads expiry times for many keys; it does not by itself prevent a stampede on one hot key."
        },
        {
          "title": "Trade-offs and mistakes",
          "text": "A cache helps when reads repeat and the source is expensive. It may add overhead for mostly unique or write-heavy data. Measure hit rate, latency, memory pressure and backend saturation. Plan for a cold cache or cache outage; avoid unbounded retries. Cache keys must include every dimension affecting the result, including tenant or user scope where required."
        },
        {
          "title": "When to use it",
          "text": "Start without a distributed cache if the source is already fast enough. Add it when measurements show repeated expensive reads and you can define an acceptable freshness policy. Choose the simplest cache scope that meets the requirements."
        }
      ],
      "quizzes": [
        {
          "question": "What happens when a hot key expires and 500 concurrent requests independently refill it?",
          "options": [
            "One database query is guaranteed",
            "Up to 500 duplicate queries can reach the database",
            "TTL is extended automatically"
          ],
          "correct": 1,
          "explanation": "A stampede occurs when concurrent misses trigger redundant source work."
        },
        {
          "question": "Which technique directly reduces duplicate refills for the same key?",
          "options": [
            "More database replicas",
            "Request Coalescing",
            "Using a shorter TTL"
          ],
          "correct": 1,
          "explanation": "Coalescing shares the result of one in-flight refill; other callers wait for it."
        }
      ],
      "refs": [
        {
          "title": "AWS — Caching Best Practices",
          "url": "https://aws.amazon.com/caching/best-practices/"
        },
        {
          "title": "Redis — Key eviction",
          "url": "https://redis.io/docs/latest/develop/reference/eviction/"
        }
      ]
    },
    "shortener": {
      "subtitle": "Design a URL shortening service, then evolve it under load.",
      "intro": "A URL Shortener maps a short code to a destination URL. Start with a realistic small service, not an architecture designed for billions of users. Follow the seven steps and use the lab to compare possible scaling decisions.",
      "sections": [
        {
          "title": "1 · Functional Requirements",
          "text": "Create a short link and redirect from it. Handle missing codes. For the first version, omit analytics, custom domains and link editing. Assume HTTP(S) destinations only."
        },
        {
          "title": "2 · Non-Functional Requirements",
          "text": "Choose measurable redirect latency and availability targets. Decide whether newly created links must be immediately readable. Define abuse controls, input limits and behavior when a destination is missing or disabled."
        },
        {
          "title": "3 · Capacity Estimation",
          "text": "Suppose 100,000 DAU × 10 operations/day gives one million operations/day, about 11.6 average RPS. At 10× peak, about 116 RPS. If 90% are redirects, about 100,000 links are created daily. At 500 bytes per mapping, 30 days of retained mappings occupy about 1.5 GB before indexes and extra copies."
        },
        {
          "title": "4 · API & Data Model",
          "text": "POST /links accepts a destination and returns a code. GET /{code} looks up the mapping and redirects, or returns 404 if missing. A table with code (unique), destination_url and created_at supports lookup by code. Validate schemes and length; rate-limit creation to reduce abuse. Do not fetch arbitrary destination URLs on the server merely to validate them."
        },
        {
          "title": "5 · High-Level Design",
          "text": "Start with one application and a primary database. The creation path validates the URL and inserts a mapping; the redirect path looks up a code. Cache popular mappings only after evidence of repeated reads. Scale application instances if the application is the constraint."
        },
        {
          "title": "6 · Deep Dive: codes and redirects",
          "text": "Base62 uses 62 characters; seven characters provide 62⁷ = 3,521,614,606,208 possible codes. Random generation still has collisions: enforce uniqueness in the database and retry safely, rather than relying on a check-then-insert sequence. Encoding a unique sequence avoids random collisions but makes codes predictable. Use 302 for a temporary GET redirect with an explicit cache policy; 301 is permanent and can be cached, which may hinder later changes. Use 307/308 when preserving the HTTP method is required."
        },
        {
          "title": "7 · Bottlenecks & Scaling",
          "text": "Load balancing helps application throughput, not necessarily database throughput. Replication can offload read misses, but lag can break read-after-write. Route fresh reads to the primary or use another consistency strategy where required. A replica does not automatically increase write capacity or provide safe failover. If writes become a constraint, investigate schema, indexes, batching and partitioning before introducing sharding. Measure again after each change."
        }
      ],
      "quizzes": [
        {
          "question": "What protects against two concurrent requests generating the same random code?",
          "options": [
            "A database uniqueness constraint and retry",
            "Checking first without a unique constraint",
            "A longer TTL"
          ],
          "correct": 0,
          "explanation": "A unique constraint makes collision detection atomic at insertion; retry a bounded number of times."
        },
        {
          "question": "What can happen after sending all redirect misses to an asynchronous replica?",
          "options": [
            "Writes become faster automatically",
            "A new link may temporarily return 404",
            "All reads become strongly consistent"
          ],
          "correct": 1,
          "explanation": "The replica may not have applied the write yet. A consistency strategy is needed."
        }
      ],
      "refs": [
        {
          "title": "RFC 9110 — HTTP Semantics, §15.4",
          "url": "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.4"
        },
        {
          "title": "PostgreSQL — Unique indexes",
          "url": "https://www.postgresql.org/docs/current/indexes-unique.html"
        },
        {
          "title": "Google SRE Workbook — Implementing SLOs",
          "url": "https://sre.google/workbook/implementing-slos/"
        }
      ]
    }
  },
  "ru": {
    "framework": {
      "subtitle": "Понятная методика: от проблемы к архитектуре.",
      "intro": "Системный дизайн начинается с вопросов, а не с прямоугольников на схеме. Цель — найти простейшую систему, которая удовлетворяет требованиям, и определить, когда её перестанет хватать. Используй методику как рабочий список, а не жёсткий рецепт: новые сведения могут вернуть тебя к предыдущему шагу.",
      "sections": [
        {
          "title": "Начни с проблемы",
          "text": "Разделяй то, что система должна делать, и то, насколько хорошо она должна это делать. Список функций не заменяет план масштабирования, а высокий RPS не определяет нужные функции."
        },
        {
          "title": "От оценок к решениям",
          "text": "Приблизительные расчёты помогают выбрать, что исследовать. Например, 1 000 RPS — не предел пропускной способности БД. Измеряй реальную нагрузку перед выбором компонентов."
        },
        {
          "title": "Объясняй компромиссы",
          "text": "Записывай, почему выбрано решение, что может отказать и что изменится при новых требованиях. Простая сегодня и расширяемая завтра система может быть лучше распределённой архитектуры с первого дня."
        }
      ],
      "steps": [
        {
          "title": "Functional Requirements",
          "ask": "Кто пользуется сервисом? Какие операции нужны? Что не входит в задачу?",
          "decision": "Создание короткой ссылки из HTTP(S) URL и перенаправление посетителей. Аналитика и пользовательские коды не входят в первый релиз.",
          "mistake": "Проектировать функции, которые никто не просил."
        },
        {
          "title": "Non-Functional Requirements",
          "ask": "Какие требования к задержке, доступности, согласованности и безопасности важны?",
          "decision": "Пример: p95 задержки редиректа меньше 100 мс на границе сервиса; 99,9% успешных редиректов за скользящие 30 дней, без учёта невалидных ссылок. Новая ссылка должна сразу читаться.",
          "mistake": "Требовать «быстро» или «высокодоступно» без метрики и области измерения."
        },
        {
          "title": "Back-of-the-Envelope Estimation",
          "ask": "Сколько пользователей, запросов, записей и байт? Какова пиковая нагрузка?",
          "decision": "100 000 DAU × 10 операций/день ≈ 11,6 среднего RPS; при коэффициенте пика 10× ≈ 116 пикового RPS. Уточнить долю чтений и записей.",
          "mistake": "Принимать приблизительные оценки за измеренную пропускную способность."
        },
        {
          "title": "API & Data Model",
          "ask": "Какие контракты, ключи, ограничения и способы доступа нужны?",
          "decision": "POST /links создаёт соответствие; GET /{code} перенаправляет. Храним уникальный код, URL назначения и время создания.",
          "mistake": "Выбирать БД до понимания запросов и требований уникальности."
        },
        {
          "title": "High-Level Design",
          "ask": "Какие компоненты действительно нужны? Как проходит запрос?",
          "decision": "Начать с клиент → приложение → основная БД. Приложение проверяет URL, создаёт код или читает соответствие.",
          "mistake": "Добавлять кэш, очереди и микросервисы без доказанной необходимости."
        },
        {
          "title": "Deep Dive",
          "ask": "Какой компонент или операция требует детального разбора?",
          "decision": "Изучить генерацию кодов: уникальное ограничение БД выявляет коллизии; случайные Base62-коды требуют повторной попытки. Определить статус редиректа и политику кэширования.",
          "mistake": "Рисовать схему, не учитывая конкуренцию, отказы и некорректные данные."
        },
        {
          "title": "Bottlenecks & Scaling",
          "ask": "Где ограничения, единые точки отказа и риски восстановления?",
          "decision": "Измерить насыщение приложения и БД. Добавить кэш для повторных чтений, если это помогает; масштабировать приложение при ограничениях CPU или конкурентности.",
          "mistake": "Считать, что репликация увеличивает пропускную способность записи или что больше узлов всегда надёжнее."
        }
      ],
      "quizzes": [
        {
          "question": "Что нужно определить до выбора инфраструктуры?",
          "options": [
            "Функциональные требования и измеримые ограничения",
            "Полный перечень микросервисов",
            "Предпочитаемого облачного провайдера"
          ],
          "correct": 0,
          "explanation": "Требования и ограничения определяют, что должна поддерживать инфраструктура."
        },
        {
          "question": "Приблизительный расчёт даёт 100 RPS. Что это означает?",
          "options": [
            "Одной БД точно хватит",
            "Получили исходную оценку нагрузки, которую нужно проверить",
            "Необходимо шардирование"
          ],
          "correct": 1,
          "explanation": "Пропускная способность зависит от запросов, оборудования, ПО и результатов измерений."
        }
      ],
      "refs": [
        {
          "title": "Google SRE Workbook — Implementing SLOs",
          "url": "https://sre.google/workbook/implementing-slos/"
        }
      ]
    },
    "capacity": {
      "subtitle": "Оцени нагрузку до выбора инфраструктуры.",
      "intro": "Capacity Estimation превращает предположения о продукте в приблизительные требования к ресурсам. Идеальный прогноз не нужен. Зафиксируй допущения, соблюдай единицы измерения и уточняй оценки после получения реальных данных.",
      "sections": [
        {
          "title": "Нагрузка: DAU, RPS и пики",
          "text": "DAU — активные пользователи за день, а не одновременные соединения. Запросов в день = DAU × запросов на пользователя в день. Средний RPS = запросов в день ÷ 86 400. Пиковый RPS рассчитываем с предполагаемым множителем; когда есть наблюдения, используй реальное распределение. Раздели пик на чтения и записи согласно их долям."
        },
        {
          "title": "Объём данных и трафик",
          "text": "Оцени объём новых данных, срок хранения и количество копий. Калькулятор предполагает одну новую запись за операцию записи. Сетевой трафик: пиковый RPS × байты запроса и ответа × 8. При подборе реальной инфраструктуры отдельно учитывай входящий и исходящий трафик, репликацию."
        },
        {
          "title": "Доступность и Error Budget",
          "text": "Доступность по времени 99,9% за 30 дней допускает 43,2 минуты суммарного простоя. Это не то же самое, что SLO по запросам: 99,9% успешных операций ограничивают долю ошибок, а не минуты. Определи успешное событие, границу измерения и период оценки."
        },
        {
          "title": "Чего расчёт не показывает",
          "text": "Пропускная способность зависит также от сложности запросов, лимитов соединений, памяти, CPU, дисковых операций, хвостовых задержек и пиков. Проверяй реальный профиль нагрузки, оставляй запас и определяй поведение при перегрузке."
        }
      ],
      "quizzes": [
        {
          "question": "864 000 запросов в день. Каков средний RPS?",
          "options": [
            "100",
            "10",
            "1 000"
          ],
          "correct": 1,
          "explanation": "864 000 ÷ 86 400 = 10 запросов/с."
        },
        {
          "question": "Означают ли 99,9% успешных запросов ровно 43,2 минуты простоя за 30 дней?",
          "options": [
            "Да",
            "Только при RPS выше 100",
            "Нет"
          ],
          "correct": 2,
          "explanation": "Доступность по запросам и доступность по времени — разные метрики."
        }
      ],
      "refs": [
        {
          "title": "Google SRE — Availability Table",
          "url": "https://sre.google/sre-book/availability-table/"
        },
        {
          "title": "Google SRE Workbook — Implementing SLOs",
          "url": "https://sre.google/workbook/implementing-slos/"
        }
      ]
    },
    "cache": {
      "subtitle": "Уменьшаем повторную работу базы данных, учитывая последствия.",
      "intro": "Кэш хранит копию данных, чтобы повторные запросы не извлекали и не вычисляли исходное значение каждый раз. Он способен снизить задержку и нагрузку на БД, но добавляет компонент, поведение которого необходимо учитывать.",
      "sections": [
        {
          "title": "Cache-aside, Cache Hit и Miss",
          "text": "Приложение проверяет кэш. При попадании возвращает сохранённое значение. При промахе читает БД, заполняет кэш и возвращает результат. При 10 000 чтений/с и Cache Hit Rate 90% в простой стационарной модели до БД доходит около 1 000 чтений/с."
        },
        {
          "title": "TTL, Eviction и Invalidation",
          "text": "TTL определяет, когда запись устареет. Eviction освобождает память при ограничении ёмкости; LRU и LFU приближённо определяют менее полезные записи. Invalidation удаляет или обновляет запись при изменении источника. Истечение TTL само по себе не обеспечивает немедленную согласованность. Конкурентные чтения и записи могут повторно заполнить кэш устаревшими данными даже после инвалидации."
        },
        {
          "title": "Cache Stampede",
          "text": "Когда популярный ключ истекает, одновременные промахи могут вызвать множество одинаковых запросов в БД. Request Coalescing объединяет конкурирующие запросы одного ключа за одной загрузкой. Нужны ограниченное ожидание, тайм-ауты и надёжная координация. TTL Jitter распределяет истечение множества ключей по времени, но сам по себе не предотвращает Stampede одного горячего ключа."
        },
        {
          "title": "Компромиссы и типичные ошибки",
          "text": "Кэш помогает при повторных чтениях и дорогом источнике. Для преимущественно уникальных запросов или частых записей он может создавать лишнюю работу. Измеряй Hit Rate, задержку, потребление памяти и насыщение БД. Планируй холодный кэш и отказ; избегай бесконечных повторов. Ключ должен учитывать все параметры, влияющие на ответ, включая пользователя или арендатора, если это требуется."
        },
        {
          "title": "Когда использовать",
          "text": "Начни без распределённого кэша, если источник достаточно быстрый. Добавляй кэш, когда измерения показывают дорогие повторные чтения и можно определить приемлемую свежесть данных. Выбирай минимально необходимую область кэширования."
        }
      ],
      "quizzes": [
        {
          "question": "Что произойдёт при истечении горячего ключа, если 500 одновременных запросов независимо загружают значение?",
          "options": [
            "Гарантирован один запрос в БД",
            "До 500 одинаковых запросов могут попасть в БД",
            "TTL автоматически продлится"
          ],
          "correct": 1,
          "explanation": "Cache Stampede возникает при одновременных промахах, вызывающих дублирование работы источника."
        },
        {
          "question": "Что непосредственно уменьшает количество повторных загрузок одного ключа?",
          "options": [
            "Дополнительные реплики БД",
            "Request Coalescing",
            "Более короткий TTL"
          ],
          "correct": 1,
          "explanation": "Coalescing позволяет ожидающим запросам использовать результат одной выполняющейся загрузки."
        }
      ],
      "refs": [
        {
          "title": "AWS — Caching Best Practices",
          "url": "https://aws.amazon.com/caching/best-practices/"
        },
        {
          "title": "Redis — Key eviction",
          "url": "https://redis.io/docs/latest/develop/reference/eviction/"
        }
      ]
    },
    "shortener": {
      "subtitle": "Спроектируй сокращатель ссылок и развивай его под нагрузкой.",
      "intro": "URL Shortener сопоставляет короткий код с URL назначения. Начнём с реалистичного небольшого сервиса, а не с архитектуры на миллиарды пользователей. Пройдём семь шагов и сравним варианты масштабирования в лаборатории.",
      "sections": [
        {
          "title": "1 · Функциональные требования",
          "text": "Создание короткой ссылки и перенаправление по ней. Обработка отсутствующих кодов. Аналитика, пользовательские домены и редактирование ссылок за пределами первой версии. Допускаем только HTTP(S) URL."
        },
        {
          "title": "2 · Нефункциональные требования",
          "text": "Выбери измеримые цели задержки и доступности редиректа. Определи, должна ли новая ссылка читаться сразу. Предусмотри ограничения входных данных, защиту от злоупотреблений и поведение при отсутствующей или отключённой ссылке."
        },
        {
          "title": "3 · Оценка нагрузки",
          "text": "100 000 DAU × 10 операций/день = миллион операций/день, около 11,6 среднего RPS. При пике 10× — около 116 RPS. Если 90% операций — редиректы, ежедневно создаётся около 100 000 ссылок. При 500 байтах на запись за 30 дней потребуется около 1,5 ГБ без индексов и дополнительных копий."
        },
        {
          "title": "4 · API и модель данных",
          "text": "POST /links принимает URL назначения и возвращает код. GET /{code} находит соответствие и перенаправляет либо возвращает 404. Таблица с полями code (уникальный), destination_url и created_at поддерживает поиск по коду. Проверяй схему и длину URL; ограничивай частоту создания ссылок. Не отправляй серверные запросы к произвольным URL только ради проверки."
        },
        {
          "title": "5 · Высокоуровневая архитектура",
          "text": "Начни с одного приложения и основной БД. При создании проверяется URL и добавляется запись; при редиректе ищется код. Кэшируй популярные соответствия только при доказанной повторяемости чтений. Масштабируй экземпляры приложения, если именно приложение стало ограничением."
        },
        {
          "title": "6 · Детальная проработка: коды и редиректы",
          "text": "Base62 использует 62 символа; семь символов дают 62⁷ = 3 521 614 606 208 возможных кодов. Коллизии случайных кодов всё равно возможны: используй уникальное ограничение БД и безопасный повтор вставки, а не проверку перед вставкой без ограничения. Кодирование уникальной последовательности исключает случайные коллизии, но делает коды предсказуемыми. Для временного GET-редиректа подойдёт 302 с явной политикой кэширования; постоянный 301 может кэшироваться и затруднять изменения. 307/308 нужны, когда важно сохранить HTTP-метод."
        },
        {
          "title": "7 · Узкие места и масштабирование",
          "text": "Load Balancer повышает доступную пропускную способность приложения, но не обязательно БД. Репликация позволяет разгрузить чтения, однако задержка реплики нарушает Read-after-write. При необходимости направляй свежие чтения в основную БД или используй другой механизм согласованности. Реплика не увеличивает автоматически пропускную способность записи и не обеспечивает безопасный Failover сама по себе. Если ограничение — запись, изучи схему, индексы, пакетные операции и разделение данных до введения Sharding. После изменений снова измеряй нагрузку."
        }
      ],
      "quizzes": [
        {
          "question": "Что защищает от генерации одного случайного кода двумя конкурентными запросами?",
          "options": [
            "Уникальное ограничение БД и повтор вставки",
            "Предварительная проверка без уникального ограничения",
            "Более длинный TTL"
          ],
          "correct": 0,
          "explanation": "Ограничение позволяет атомарно обнаружить коллизию при вставке; число повторов нужно ограничить."
        },
        {
          "question": "Что может случиться при направлении всех промахов редиректа в асинхронную реплику?",
          "options": [
            "Запись автоматически ускорится",
            "Новая ссылка временно вернёт 404",
            "Все чтения станут строго согласованными"
          ],
          "correct": 1,
          "explanation": "Реплика может ещё не применить запись. Необходим механизм согласованности."
        }
      ],
      "refs": [
        {
          "title": "RFC 9110 — HTTP Semantics, §15.4",
          "url": "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.4"
        },
        {
          "title": "PostgreSQL — Unique indexes",
          "url": "https://www.postgresql.org/docs/current/indexes-unique.html"
        },
        {
          "title": "Google SRE Workbook — Implementing SLOs",
          "url": "https://sre.google/workbook/implementing-slos/"
        }
      ]
    }
  },
  "lv": {
    "framework": {
      "subtitle": "Atkārtojama metode ceļā no problēmas līdz arhitektūrai.",
      "intro": "Sistēmu projektēšana sākas ar jautājumiem, nevis blokiem diagrammā. Mērķis ir atrast vienkāršāko sistēmu, kas atbilst prasībām, un noskaidrot, kad ar to vairs nepietiks. Izmanto šo metodi kā kontrolsarakstu, nevis stingru recepti: jauna informācija var likt atgriezties iepriekšējā solī.",
      "sections": [
        {
          "title": "Sāc ar problēmu",
          "text": "Nošķir, kas sistēmai jādara, no tā, cik labi tai tas jādara. Funkciju saraksts neaizstāj mērogošanas plānu, un augsts RPS mērķis nenosaka vajadzīgās funkcijas."
        },
        {
          "title": "No aprēķiniem līdz lēmumiem",
          "text": "Aptuveni aprēķini palīdz izvēlēties, ko izpētīt sīkāk. Piemēram, 1 000 RPS nav datubāzes caurlaidspējas robeža. Pirms komponentu izvēles izmēri faktisko slodzi."
        },
        {
          "title": "Pamato kompromisus",
          "text": "Pieraksti, kāpēc izvēlēts risinājums, kas var atteikt un ko mainītu, ja mainītos prasības. Vienkārša sistēma, kuru vēlāk var attīstīt, var būt labāka par sadalītu arhitektūru jau pirmajā dienā."
        }
      ],
      "steps": [
        {
          "title": "Functional Requirements",
          "ask": "Kas lietos pakalpojumu? Kādas darbības nepieciešamas? Kas neietilpst uzdevumā?",
          "decision": "Izveidot īsu saiti no HTTP(S) URL un novirzīt apmeklētājus. Analītika un lietotāja izvēlēti kodi neietilpst pirmajā laidienā.",
          "mistake": "Projektēt funkcijas, kuras neviens nav pieprasījis."
        },
        {
          "title": "Non-Functional Requirements",
          "ask": "Kādas aizkaves, pieejamības, konsekvences un drošības prasības ir būtiskas?",
          "decision": "Piemērs: p95 novirzīšanas aizkave zem 100 ms pie pakalpojuma robežas; 99,9% veiksmīgu novirzīšanu slīdošā 30 dienu periodā, neieskaitot nederīgas saites. Jaunai saitei jābūt uzreiz nolasāmai.",
          "mistake": "Prasīt, lai sistēma būtu ātra vai ļoti pieejama, nenosakot metriku un mērījuma robežas."
        },
        {
          "title": "Back-of-the-Envelope Estimation",
          "ask": "Cik lietotāju, pieprasījumu, ierakstu un baitu? Kāda ir maksimumslodze?",
          "decision": "100 000 DAU × 10 darbības dienā ≈ 11,6 vidējais RPS; ar 10× maksimumslodzes koeficientu ≈ 116 RPS maksimumslodzē. Pārbaudi lasīšanas un rakstīšanas proporciju.",
          "mistake": "Uztvert aptuvenus aprēķinus kā izmērītu caurlaidspēju."
        },
        {
          "title": "API & Data Model",
          "ask": "Kādi līgumi, atslēgas, ierobežojumi un piekļuves veidi ir vajadzīgi?",
          "decision": "POST /links izveido atbilstību; GET /{code} novirza. Glabā unikālu kodu, mērķa URL un izveides laiku.",
          "mistake": "Izvēlēties datubāzi pirms vaicājumu un unikalitātes prasību noskaidrošanas."
        },
        {
          "title": "High-Level Design",
          "ask": "Kuri komponenti patiešām vajadzīgi? Kā pieprasījums pārvietojas sistēmā?",
          "decision": "Sāc ar klients → lietotne → primārā datubāze. Lietotne pārbauda URL, ģenerē kodu vai nolasa atbilstību.",
          "mistake": "Pievienot kešatmiņu, rindas vai mikropakalpojumus bez pierādītas vajadzības."
        },
        {
          "title": "Deep Dive",
          "ask": "Kurš komponents vai darbība jāanalizē sīkāk?",
          "decision": "Izpēti kodu ģenerēšanu: DB unikalitātes ierobežojums atklāj kolīzijas; nejaušiem Base62 kodiem vajadzīgi atkārtoti mēģinājumi. Nosaki novirzīšanas statusu un kešatmiņas politiku.",
          "mistake": "Izskaidrot shēmu, ignorējot vienlaicīgas darbības, atteices un nederīgus datus."
        },
        {
          "title": "Bottlenecks & Scaling",
          "ask": "Kur ir ierobežojumi, vienīgie atteices punkti un atkopšanas riski?",
          "decision": "Izmēri lietotnes un DB noslodzi. Pievieno kešatmiņu atkārtotiem lasījumiem, ja tas palīdz; palielini instanču skaitu, ja ierobežojums ir CPU vai vienlaicīgu darbību apstrāde.",
          "mistake": "Pieņemt, ka replikācija palielina rakstīšanas caurlaidspēju vai vairāk mezglu vienmēr uzlabo uzticamību."
        }
      ],
      "quizzes": [
        {
          "question": "Kas jānosaka pirms infrastruktūras izvēles?",
          "options": [
            "Funkcionālās prasības un izmērāmi ierobežojumi",
            "Pilns mikropakalpojumu saraksts",
            "Vēlamais mākoņpakalpojumu sniedzējs"
          ],
          "correct": 0,
          "explanation": "Prasības un ierobežojumi nosaka, kas infrastruktūrai jānodrošina."
        },
        {
          "question": "Aptuvens aprēķins paredz 100 RPS. Ko tas nozīmē?",
          "options": [
            "Ar vienu datubāzi noteikti pietiks",
            "Iegūts sākotnējs slodzes pieņēmums, kas jāpārbauda",
            "Nepieciešams Sharding"
          ],
          "correct": 1,
          "explanation": "Caurlaidspēja ir atkarīga no vaicājumiem, aparatūras, programmatūras un mērījumiem."
        }
      ],
      "refs": [
        {
          "title": "Google SRE Workbook — Implementing SLOs",
          "url": "https://sre.google/workbook/implementing-slos/"
        }
      ]
    },
    "capacity": {
      "subtitle": "Novērtē slodzi pirms infrastruktūras izvēles.",
      "intro": "Capacity Estimation pārvērš pieņēmumus par produktu aptuvenās resursu prasībās. Sākumam nav vajadzīga perfekta prognoze. Fiksē pieņēmumus, lieto vienotas mērvienības un precizē aprēķinus pēc faktiskās slodzes mērījumiem.",
      "sections": [
        {
          "title": "Slodze: DAU, RPS un maksimumslodze",
          "text": "DAU ir dienā aktīvo lietotāju skaits, nevis vienlaicīgo savienojumu skaits. Pieprasījumi dienā = DAU × pieprasījumi uz lietotāju dienā. Vidējais RPS = pieprasījumi dienā ÷ 86 400. Maksimālo RPS aprēķina ar pieņemtu koeficientu; ja pieejami mērījumi, izmanto faktisko slodzes sadalījumu. Sadali maksimumslodzi atbilstoši lasīšanas un rakstīšanas īpatsvaram."
        },
        {
          "title": "Datu apjoms un datplūsma",
          "text": "Novērtē jauno datu apjomu, glabāšanas ilgumu un kopiju skaitu. Kalkulators pieņem vienu jaunu ierakstu katrā rakstīšanas operācijā. Tīkla caurlaidspējas novērtējums: maksimālais RPS × pieprasījuma un atbildes baiti × 8. Reālā sistēmā atsevišķi ņem vērā ienākošo, izejošo un replikācijas datplūsmu."
        },
        {
          "title": "Pieejamība un Error Budget",
          "text": "99,9% pieejamība pēc laika 30 dienās pieļauj 43,2 minūtes kopējās dīkstāves. Tas atšķiras no SLO, kas balstās uz pieprasījumiem: 99,9% veiksmīgu darbību ierobežo neveiksmīgo darbību īpatsvaru, nevis minūtes. Nosaki veiksmīga notikuma kritēriju, mērījuma robežas un vērtēšanas periodu."
        },
        {
          "title": "Ko aprēķins neparāda",
          "text": "Caurlaidspēja ir atkarīga arī no vaicājumu sarežģītības, savienojumu skaita, atmiņas, CPU, diska operācijām, augstu percentiļu aizkaves un slodzes lēcieniem. Testē faktisko slodzes profilu, atstāj rezervi un nosaki rīcību pārslodzes gadījumā."
        }
      ],
      "quizzes": [
        {
          "question": "864 000 pieprasījumu dienā. Kāds ir vidējais RPS?",
          "options": [
            "100",
            "10",
            "1 000"
          ],
          "correct": 1,
          "explanation": "864 000 ÷ 86 400 = 10 pieprasījumi/s."
        },
        {
          "question": "Vai 99,9% veiksmīgu pieprasījumu nozīmē tieši 43,2 minūtes dīkstāves 30 dienās?",
          "options": [
            "Jā",
            "Tikai tad, ja RPS pārsniedz 100",
            "Nē"
          ],
          "correct": 2,
          "explanation": "Pieejamība pēc pieprasījumiem un pieejamība pēc laika ir atšķirīgas metrikas."
        }
      ],
      "refs": [
        {
          "title": "Google SRE — Availability Table",
          "url": "https://sre.google/sre-book/availability-table/"
        },
        {
          "title": "Google SRE Workbook — Implementing SLOs",
          "url": "https://sre.google/workbook/implementing-slos/"
        }
      ]
    },
    "cache": {
      "subtitle": "Samazini atkārtotu datubāzes darbu, ņemot vērā sekas.",
      "intro": "Kešatmiņa glabā datu kopiju, lai atkārtoti pieprasījumi katru reizi neielādētu vai neaprēķinātu sākotnējo vērtību. Tā var samazināt aizkavi un datubāzes slodzi, bet pievieno komponentu, kura darbība jāizprot.",
      "sections": [
        {
          "title": "Cache-aside, Cache Hit un Cache Miss",
          "text": "Lietotne pārbauda kešatmiņu. Cache Hit gadījumā tā atgriež saglabāto vērtību. Cache Miss gadījumā tā nolasa datus no DB, aizpilda kešatmiņu un atgriež rezultātu. Pie 10 000 lasīšanas pieprasījumiem/s un 90% Cache Hit Rate vienkāršā stabilas slodzes modelī DB sasniedz apmēram 1 000 lasījumu/s."
        },
        {
          "title": "TTL, Eviction un Invalidation",
          "text": "TTL nosaka, kad ierakstam beidzas derīguma termiņš. Eviction atbrīvo vietu, ja ietilpība ir ierobežota; LRU un LFU aptuveni nosaka mazāk noderīgos ierakstus. Invalidation dzēš vai atjaunina ierakstus, mainoties avota datiem. TTL beigas pašas par sevi nenodrošina tūlītēju konsekvenci. Vienlaicīga lasīšana un rakstīšana var atkārtoti ievietot novecojušus datus pat pēc invalidācijas."
        },
        {
          "title": "Cache Stampede",
          "text": "Kad populārai atslēgai beidzas TTL, vienlaicīgi Cache Miss var radīt daudz vienādu DB pieprasījumu. Request Coalescing apvieno vienas atslēgas vienlaicīgus pieprasījumus vienā ielādē. Nepieciešams ierobežots gaidīšanas laiks, taimauti un droša koordinācija. TTL Jitter sadala daudzu atslēgu termiņa beigas laikā, taču pats par sevi nenovērš vienas populāras atslēgas Stampede."
        },
        {
          "title": "Kompromisi un biežākās kļūdas",
          "text": "Kešatmiņa palīdz, ja lasījumi atkārtojas un avota vaicājumi ir dārgi. Ja vairums pieprasījumu ir unikāli vai bieži notiek rakstīšana, tā var radīt papildu darbu. Mēri Cache Hit Rate, aizkavi, atmiņas noslodzi un DB noslodzi. Rēķinies ar tukšu kešatmiņu vai tās atteici; izvairies no neierobežotiem atkārtotiem mēģinājumiem. Atslēgā jāiekļauj visi parametri, kas maina rezultātu, tostarp lietotāja vai klienta organizācijas konteksts, ja nepieciešams."
        },
        {
          "title": "Kad izmantot",
          "text": "Sāc bez sadalītas kešatmiņas, ja avots ir pietiekami ātrs. Pievieno to, kad mērījumi parāda atkārtotus dārgus lasījumus un ir iespējams noteikt pieļaujamo datu aktualitāti. Izvēlies vienkāršāko nepieciešamo kešatmiņas tvērumu."
        }
      ],
      "quizzes": [
        {
          "question": "Kas notiek, ja populārai atslēgai beidzas TTL un 500 vienlaicīgi pieprasījumi neatkarīgi ielādē vērtību?",
          "options": [
            "Garantēts viens DB pieprasījums",
            "DB var sasniegt līdz 500 vienādiem pieprasījumiem",
            "TTL tiek automātiski pagarināts"
          ],
          "correct": 1,
          "explanation": "Cache Stampede rodas, ja vienlaicīgi Cache Miss dublē avota darbu."
        },
        {
          "question": "Kas tieši samazina vienas atslēgas atkārtotas ielādes?",
          "options": [
            "Papildu DB replikas",
            "Request Coalescing",
            "Īsāks TTL"
          ],
          "correct": 1,
          "explanation": "Coalescing ļauj gaidošajiem pieprasījumiem izmantot vienas notiekošas ielādes rezultātu."
        }
      ],
      "refs": [
        {
          "title": "AWS — Caching Best Practices",
          "url": "https://aws.amazon.com/caching/best-practices/"
        },
        {
          "title": "Redis — Key eviction",
          "url": "https://redis.io/docs/latest/develop/reference/eviction/"
        }
      ]
    },
    "shortener": {
      "subtitle": "Projektē īso saišu pakalpojumu un attīsti to, slodzei pieaugot.",
      "intro": "URL Shortener sasaista īsu kodu ar mērķa URL. Sāc ar reālistisku nelielu pakalpojumu, nevis miljardiem lietotāju paredzētu arhitektūru. Izmanto septiņus soļus un laboratorijā salīdzini mērogošanas risinājumus.",
      "sections": [
        {
          "title": "1 · Funkcionālās prasības",
          "text": "Īsas saites izveide un novirzīšana no tās. Apstrādā neeksistējošus kodus. Analītika, pielāgoti domēni un saišu rediģēšana neietilpst pirmajā versijā. Atļaujam tikai HTTP(S) URL."
        },
        {
          "title": "2 · Nefunkcionālās prasības",
          "text": "Izvēlies izmērāmus novirzīšanas aizkaves un pieejamības mērķus. Nosaki, vai jaunai saitei jābūt uzreiz nolasāmai. Paredzi ievaddatu ierobežojumus, aizsardzību pret ļaunprātīgu izmantošanu un rīcību, ja saites nav vai tā ir atspējota."
        },
        {
          "title": "3 · Slodzes novērtēšana",
          "text": "100 000 DAU × 10 darbības dienā = viens miljons darbību dienā jeb aptuveni 11,6 vidējais RPS. Ar 10× maksimumslodzes koeficientu — ap 116 RPS. Ja 90% darbību ir novirzīšana, dienā izveido ap 100 000 saišu. Pie 500 baitiem vienam ierakstam 30 dienās vajag ap 1,5 GB bez indeksiem un papildu kopijām."
        },
        {
          "title": "4 · API un datu modelis",
          "text": "POST /links pieņem mērķa URL un atgriež kodu. GET /{code} atrod atbilstību un novirza vai atgriež 404. Tabulā ir code (unikāls), destination_url un created_at; meklēšana notiek pēc koda. Pārbaudi URL shēmu un garumu, ierobežo saišu izveides biežumu. Neveic servera pieprasījumus uz patvaļīgiem mērķa URL tikai pārbaudes nolūkā."
        },
        {
          "title": "5 · Augsta līmeņa arhitektūra",
          "text": "Sāc ar vienu lietotni un primāro DB. Izveidojot saiti, pārbauda URL un pievieno ierakstu; novirzot, atrod kodu. Glabā populārās atbilstības kešatmiņā tikai tad, ja ir pierādīti atkārtoti lasījumi. Palielini lietotnes instanču skaitu, ja ierobežojums ir lietotne."
        },
        {
          "title": "6 · Padziļināta analīze: kodi un novirzīšana",
          "text": "Base62 izmanto 62 rakstzīmes; septiņas rakstzīmes dod 62⁷ = 3 521 614 606 208 iespējamos kodus. Nejauši ģenerētiem kodiem joprojām iespējamas kolīzijas: izmanto DB unikalitātes ierobežojumu un drošu atkārtotu ievietošanu, nevis pārbaudi pirms ievietošanas bez ierobežojuma. Unikālas secības kodēšana novērš nejaušas kolīzijas, bet kodi kļūst paredzami. Pagaidu GET novirzīšanai piemērots 302 ar skaidru kešatmiņas politiku; pastāvīgu 301 var saglabāt kešatmiņā, apgrūtinot izmaiņas. 307/308 izmanto, ja jāsaglabā HTTP metode."
        },
        {
          "title": "7 · Ierobežojumi un mērogošana",
          "text": "Load Balancer palīdz palielināt lietotnes caurlaidspēju, bet ne vienmēr DB caurlaidspēju. Replikācija var atslogot lasījumus, taču aizkave var traucēt Read-after-write. Ja vajadzīgs, novirzi svaigu datu lasījumus uz primāro DB vai izmanto citu konsekvences mehānismu. Replika automātiski nepalielina rakstīšanas caurlaidspēju un pati nenodrošina drošu Failover. Ja ierobežojums ir rakstīšana, pirms Sharding izpēti shēmu, indeksus, grupētas operācijas un datu sadalīšanu. Pēc izmaiņām mēri slodzi vēlreiz."
        }
      ],
      "quizzes": [
        {
          "question": "Kas pasargā no viena nejauša koda ģenerēšanas divos vienlaicīgos pieprasījumos?",
          "options": [
            "DB unikalitātes ierobežojums un atkārtota ievietošana",
            "Pārbaude pirms ievietošanas bez unikalitātes ierobežojuma",
            "Garāks TTL"
          ],
          "correct": 0,
          "explanation": "Unikalitātes ierobežojums atomāri atklāj kolīziju ievietošanas brīdī; atkārtotu mēģinājumu skaitam jābūt ierobežotam."
        },
        {
          "question": "Kas var notikt, ja visi novirzīšanas Cache Miss nonāk asinhronā replikā?",
          "options": [
            "Rakstīšana automātiski paātrinās",
            "Jauna saite īslaicīgi var atgriezt 404",
            "Visi lasījumi kļūst stingri konsekventi"
          ],
          "correct": 1,
          "explanation": "Replika var vēl nebūt apstrādājusi ierakstu. Vajadzīgs konsekvences mehānisms."
        }
      ],
      "refs": [
        {
          "title": "RFC 9110 — HTTP Semantics, §15.4",
          "url": "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.4"
        },
        {
          "title": "PostgreSQL — Unique indexes",
          "url": "https://www.postgresql.org/docs/current/indexes-unique.html"
        },
        {
          "title": "Google SRE Workbook — Implementing SLOs",
          "url": "https://sre.google/workbook/implementing-slos/"
        }
      ]
    }
  }
}

const extended={...fundamentals,...cases}
export const handbook=Object.fromEntries(locales.map((locale,index)=>{
 const localized=Object.fromEntries(Object.entries(extended).map(([id,lesson])=>[id,{
  subtitle:lesson.subtitle[index],intro:lesson.intro[index],
  sections:lesson.sections.map(section=>({title:typeof section.title==='string'?section.title:section.title[index],text:section.text[index]})),
  quizzes:lesson.quizzes.map(q=>({question:q.question[index],options:q.options.map(option=>option[index]),correct:q.correct,explanation:q.explanation[index]})),refs:lesson.refs
 }]))
 return [locale,{...baseHandbook[locale],...localized}]
})) as Record<Locale,Record<Lesson,LessonContent>>
