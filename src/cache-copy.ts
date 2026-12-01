export const cacheCopy = {
  "en": {
    "guides": [
      {
        "title": "The first request costs a database read.",
        "text": "A browser opens a short link. The application tries its cache first. Nothing has been cached yet, so the database must supply the destination.",
        "task": "Send GET /a7. Follow the request to the database and watch the cache fill.",
        "take": "On a miss, the application reads the source, then caches the value."
      },
      {
        "title": "The next request skips the database.",
        "text": "The first request has already stored a7 → /docs. The application can return the destination from the cache without querying the source again.",
        "task": "Send the same request. Compare its four steps with the seven steps in Cache Miss.",
        "take": "A hit avoids the database for this read. Cached values still need a freshness policy."
      },
      {
        "title": "What if a hot key expires?",
        "text": "Hundreds of clients request the same link at once. If its cached value has expired, independent refills duplicate the same database work.",
        "task": "Expire the hot key, compare the number of DB queries, then enable Request Coalescing.",
        "take": "Coalescing shares one in-flight refill; other callers wait. This model assumes requests arrive before the first refill finishes."
      },
      {
        "title": "How much load reaches the database?",
        "text": "A hit rate describes the fraction of reads that avoid the database. Traffic and cache failures can turn a comfortable load into overload.",
        "task": "Change RPS, hit rate and capacity. Disable the cache or expire a hot key.",
        "take": "The model counts attempted database queries, not successful responses or latency."
      }
    ],
    "events": {
      "request": [
        "Request arrives",
        "The browser asks the application for /a7.",
        "GET /a7 → API"
      ],
      "lookup": [
        "Look up a7",
        "The application reads the cache.",
        "API → GET a7"
      ],
      "miss": [
        "Cache Miss",
        "There is no cached mapping for a7.",
        "Cache → MISS"
      ],
      "query": [
        "Read the source",
        "The application queries the database by its unique code.",
        "API → SELECT a7"
      ],
      "fetched": [
        "Mapping found",
        "The database returns /docs.",
        "DB → /docs"
      ],
      "fill": [
        "Fill the cache",
        "Store a7 → /docs for subsequent reads.",
        "API → SET a7 /docs"
      ],
      "hit": [
        "Cache Hit",
        "The cached value is returned; the database is not read.",
        "Cache → /docs"
      ],
      "response": [
        "Redirect returned",
        "The application returns HTTP 302 with Location: /docs.",
        "API → HTTP 302"
      ]
    },
    "burstEvents": [
      "All requests are cache hits.",
      "Independent refills issue one read per request.",
      "One read is shared; the other requests wait."
    ]
  },
  "ru": {
    "guides": [
      {
        "title": "Первый запрос требует чтения из БД.",
        "text": "Браузер открывает короткую ссылку. Приложение сначала проверяет кэш. Значение ещё не сохранено, поэтому URL назначения нужно получить из БД.",
        "task": "Отправь GET /a7. Проследи запрос до БД и посмотри, как заполняется кэш.",
        "take": "При промахе приложение читает источник, а затем сохраняет значение в кэше."
      },
      {
        "title": "Следующий запрос обходится без БД.",
        "text": "Первый запрос уже сохранил a7 → /docs. Приложение может вернуть URL из кэша, не обращаясь снова к источнику.",
        "task": "Отправь тот же запрос. Сравни четыре шага с семью шагами Cache Miss.",
        "take": "Попадание исключает обращение к БД для этого чтения. Кэшированным данным нужна политика актуальности."
      },
      {
        "title": "Что будет, если истечёт TTL горячего ключа?",
        "text": "Сотни клиентов одновременно запрашивают одну ссылку. Если значение устарело, независимые загрузки дублируют работу БД.",
        "task": "Вызови истечение TTL, сравни число запросов к БД, затем включи Request Coalescing.",
        "take": "Coalescing объединяет загрузку одного ключа; остальные запросы ждут. Модель предполагает, что все запросы пришли до завершения первой загрузки."
      },
      {
        "title": "Какая нагрузка дойдёт до базы данных?",
        "text": "Hit Rate показывает долю чтений, которым не нужна БД. Рост трафика и отказ кэша могут привести к перегрузке.",
        "task": "Меняй RPS, Hit Rate и ёмкость. Отключи кэш или вызови истечение TTL.",
        "take": "Модель считает попытки запросов к БД, а не успешные ответы или задержку."
      }
    ],
    "events": {
      "request": [
        "Запрос получен",
        "Браузер запрашивает /a7 у приложения.",
        "GET /a7 → API"
      ],
      "lookup": [
        "Поиск a7",
        "Приложение читает кэш.",
        "API → GET a7"
      ],
      "miss": [
        "Cache Miss",
        "В кэше нет соответствия a7.",
        "Cache → MISS"
      ],
      "query": [
        "Чтение источника",
        "Приложение запрашивает БД по уникальному коду.",
        "API → SELECT a7"
      ],
      "fetched": [
        "Запись найдена",
        "База данных возвращает /docs.",
        "DB → /docs"
      ],
      "fill": [
        "Заполнение кэша",
        "Сохраняем a7 → /docs для следующих чтений.",
        "API → SET a7 /docs"
      ],
      "hit": [
        "Cache Hit",
        "Получаем сохранённое значение, не читая БД.",
        "Cache → /docs"
      ],
      "response": [
        "Возвращён редирект",
        "Приложение возвращает HTTP 302 и Location: /docs.",
        "API → HTTP 302"
      ]
    },
    "burstEvents": [
      "Все запросы попали в кэш.",
      "Каждая независимая загрузка создаёт запрос к БД.",
      "Один запрос к БД; остальные ожидают общий результат."
    ]
  },
  "lv": {
    "guides": [
      {
        "title": "Pirmajam pieprasījumam jālasa datubāze.",
        "text": "Pārlūks atver īso saiti. Lietotne vispirms pārbauda kešatmiņu. Vērtība vēl nav saglabāta, tāpēc mērķa URL jāiegūst no DB.",
        "task": "Nosūti GET /a7. Seko pieprasījumam līdz DB un vēro kešatmiņas aizpildīšanu.",
        "take": "Cache Miss gadījumā lietotne nolasa avotu un saglabā vērtību kešatmiņā."
      },
      {
        "title": "Nākamajam pieprasījumam DB nav vajadzīga.",
        "text": "Pirmais pieprasījums jau saglabāja a7 → /docs. Lietotne var atgriezt mērķi no kešatmiņas, vēlreiz nelasot avotu.",
        "task": "Nosūti to pašu pieprasījumu. Salīdzini četrus soļus ar septiņiem Cache Miss soļiem.",
        "take": "Cache Hit ļauj izlaist DB lasījumu. Saglabātajiem datiem vajadzīga aktualitātes politika."
      },
      {
        "title": "Kas notiek, kad populārai atslēgai beidzas TTL?",
        "text": "Simtiem klientu vienlaikus pieprasa vienu saiti. Ja vērtībai beidzies termiņš, neatkarīgas ielādes dublē DB darbu.",
        "task": "Izraisi TTL beigas, salīdzini DB vaicājumu skaitu, tad ieslēdz Request Coalescing.",
        "take": "Coalescing apvieno vienas atslēgas ielādi; pārējie gaida. Modelī visi pieprasījumi pienāk pirms pirmās ielādes beigām."
      },
      {
        "title": "Cik liela slodze sasniegs datubāzi?",
        "text": "Hit Rate raksturo lasījumu daļu, kam nav vajadzīga DB. Slodzes pieaugums un kešatmiņas atteice var izraisīt pārslodzi.",
        "task": "Maini RPS, Hit Rate un caurlaidspēju. Izslēdz kešatmiņu vai izraisi TTL beigas.",
        "take": "Modelis skaita DB pieprasījumu mēģinājumus, nevis veiksmīgas atbildes vai aizkavi."
      }
    ],
    "events": {
      "request": [
        "Saņemts pieprasījums",
        "Pārlūks pieprasa /a7 no lietotnes.",
        "GET /a7 → API"
      ],
      "lookup": [
        "Meklē a7",
        "Lietotne lasa kešatmiņu.",
        "API → GET a7"
      ],
      "miss": [
        "Cache Miss",
        "Kešatmiņā nav a7 atbilstības.",
        "Cache → MISS"
      ],
      "query": [
        "Lasa avotu",
        "Lietotne vaicā DB pēc unikālā koda.",
        "API → SELECT a7"
      ],
      "fetched": [
        "Atbilstība atrasta",
        "Datubāze atgriež /docs.",
        "DB → /docs"
      ],
      "fill": [
        "Aizpilda kešatmiņu",
        "Saglabā a7 → /docs nākamajiem lasījumiem.",
        "API → SET a7 /docs"
      ],
      "hit": [
        "Cache Hit",
        "Atgriež saglabāto vērtību, nelasot DB.",
        "Cache → /docs"
      ],
      "response": [
        "Atgriezta novirzīšana",
        "Lietotne atgriež HTTP 302 un Location: /docs.",
        "API → HTTP 302"
      ]
    },
    "burstEvents": [
      "Visi pieprasījumi ir Cache Hit.",
      "Katra neatkarīgā ielāde rada vienu DB lasījumu.",
      "Viens DB lasījums; pārējie pieprasījumi gaida kopīgo rezultātu."
    ]
  }
} as const
