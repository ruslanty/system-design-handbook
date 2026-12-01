import type {Tri} from './extra-labs'
export type LocalizedLesson={title:string;subtitle:Tri;intro:Tri;sections:{title:string|Tri;text:Tri}[];quizzes:{question:Tri;options:Tri[];correct:number;explanation:Tri}[];refs:{title:string;url:string}[]}
export const fundamentals:Record<string,LocalizedLesson> = {
  "networking": {
    "title": "Networking",
    "subtitle": [
      "Follow a request from a name to its first response.",
      "Проследи путь запроса от имени до первого ответа.",
      "Izseko pieprasījumu no nosaukuma līdz pirmajai atbildei."
    ],
    "intro": [
      "Network latency can dominate a fast backend. Compare a cold HTTPS request with a reused connection; separate transport setup from server work.",
      "Сетевая задержка может быть больше времени работы быстрого backend. Сравни холодный HTTPS-запрос и запрос по готовому соединению; отдели установление транспорта от обработки.",
      "Tīkla aizkave var pārsniegt ātra backend darba laiku. Salīdzini aukstu HTTPS pieprasījumu ar atkārtoti izmantotu savienojumu; nošķir transporta izveidi no servera darba."
    ],
    "sections": [
      {
        "title": "DNS",
        "text": [
          "DNS maps names to records such as A and AAAA. A recursive resolver can reuse answers until their TTL expires. A cold lookup can involve several authoritative servers. DNS is not a request proxy; the client connects to the address it obtains.",
          "DNS сопоставляет имена с записями A, AAAA и другими. Recursive Resolver переиспользует ответы до истечения TTL; холодный поиск может затронуть несколько авторитетных серверов. DNS не проксирует HTTP-запрос: клиент подключается к полученному адресу.",
          "DNS sasaista nosaukumus ar A, AAAA un citiem ierakstiem. Rekursīvs resolver var izmantot atbildes līdz TTL beigām; auksta meklēšana var iesaistīt vairākus autoritatīvos serverus. DNS nav HTTP starpnieks: klients savienojas ar iegūto adresi."
        ]
      },
      {
        "title": "TCP, TLS & HTTP",
        "text": [
          "TCP establishes a reliable byte stream. TLS authenticates the peer and protects data in transit. HTTP defines request and response semantics above transport. HTTP/2 multiplexes streams; HTTP/3 uses QUIC rather than TCP. Reuse an existing connection to avoid repeated handshake overhead.",
          "TCP создаёт надёжный поток байтов. TLS аутентифицирует сторону и защищает данные в пути. HTTP задаёт семантику запросов и ответов над транспортом. HTTP/2 мультиплексирует потоки; HTTP/3 использует QUIC вместо TCP. Переиспользование соединения сокращает повторные handshake.",
          "TCP izveido uzticamu baitu plūsmu. TLS autentificē otru pusi un aizsargā datus ceļā. HTTP nosaka pieprasījumu un atbilžu semantiku virs transporta. HTTP/2 multipleksē plūsmas; HTTP/3 lieto QUIC, nevis TCP. Savienojuma atkārtota izmantošana samazina rokasspiedienu izmaksas."
        ]
      },
      {
        "title": [
          "Trade-offs",
          "Компромиссы",
          "Kompromisi"
        ],
        "text": [
          "A reverse proxy can terminate TLS, route by host/path and reuse upstream connections, but adds a trust boundary and a possible failure point. Distinguish RTT, server time and transfer time; use real traces before optimizing.",
          "Reverse Proxy может завершать TLS, маршрутизировать по host/path и переиспользовать upstream-соединения, но добавляет границу доверия и точку отказа. Разделяй RTT, время сервера и передачи; оптимизируй по реальным трассам.",
          "Reverse Proxy var pabeigt TLS, maršrutēt pēc host/path un atkārtoti izmantot upstream savienojumus, bet pievieno uzticības robežu un atteices punktu. Nošķir RTT, servera un pārsūtīšanas laiku; optimizē pēc reālām trasēm."
        ]
      }
    ],
    "quizzes": [
      {
        "question": [
          "Does a DNS cache hit eliminate the TLS handshake for a new connection?",
          "Устраняет ли DNS Cache Hit TLS handshake нового соединения?",
          "Vai DNS Cache Hit novērš TLS rokasspiedienu jaunam savienojumam?"
        ],
        "options": [
          [
            "Yes",
            "Да",
            "Jā"
          ],
          [
            "No",
            "Нет",
            "Nē"
          ]
        ],
        "correct": 1,
        "explanation": [
          "DNS caching and TLS session setup are separate mechanisms.",
          "Кэш DNS и установление TLS — разные механизмы.",
          "DNS kešatmiņa un TLS sesijas izveide ir atšķirīgi mehānismi."
        ]
      },
      {
        "question": [
          "What directly reduces repeated connection setup?",
          "Что непосредственно сокращает повторное установление соединения?",
          "Kas tieši samazina atkārtotu savienojuma izveidi?"
        ],
        "options": [
          [
            "Connection reuse",
            "Переиспользование соединения",
            "Savienojuma atkārtota izmantošana"
          ],
          [
            "A larger database",
            "Более крупная БД",
            "Lielāka DB"
          ]
        ],
        "correct": 0,
        "explanation": [
          "An established connection can carry additional requests.",
          "Готовое соединение может обслуживать новые запросы.",
          "Izveidots savienojums var pārnest papildu pieprasījumus."
        ]
      }
    ],
    "refs": [
      {
        "title": "RFC 1034 — Domain Names",
        "url": "https://www.rfc-editor.org/rfc/rfc1034.html"
      },
      {
        "title": "RFC 8446 — TLS 1.3",
        "url": "https://www.rfc-editor.org/rfc/rfc8446.html"
      },
      {
        "title": "RFC 9110 — HTTP Semantics",
        "url": "https://www.rfc-editor.org/rfc/rfc9110.html"
      }
    ]
  },
  "scaling": {
    "title": "Scaling",
    "subtitle": [
      "Increase capacity where the bottleneck actually is.",
      "Увеличивай ёмкость там, где реальное узкое место.",
      "Palielini caurlaidspēju tur, kur tiešām ir ierobežojums."
    ],
    "intro": [
      "More application instances do not guarantee more throughput. Increase the number of nodes and observe the shared database limit.",
      "Больше экземпляров приложения не гарантируют больший RPS. Увеличь число узлов и наблюдай ограничение общей БД.",
      "Vairāk lietotnes instanču negarantē lielāku RPS. Palielini mezglu skaitu un vēro kopīgās DB ierobežojumu."
    ],
    "sections": [
      {
        "title": "Vertical & Horizontal Scaling",
        "text": [
          "Vertical scaling increases resources of an existing machine; horizontal scaling adds machines. Stateless application workers are usually easier to replicate because request-specific state is external or transferable. Both strategies have finite capacity and cost.",
          "Vertical Scaling увеличивает ресурсы машины; Horizontal Scaling добавляет машины. Stateless workers обычно проще тиражировать: состояние запроса внешнее или переносимое. Обе стратегии имеют пределы и стоимость.",
          "Vertical Scaling palielina esošās mašīnas resursus; Horizontal Scaling pievieno mašīnas. Stateless darbiniekus parasti vieglāk pavairot: pieprasījuma stāvoklis ir ārējs vai pārnesams. Abām stratēģijām ir robežas un izmaksas."
        ]
      },
      {
        "title": "Bottlenecks",
        "text": [
          "In a serial path, throughput is bounded by the slowest required stage. More app instances can move the bottleneck to connections, DB locks, disk or a third-party API. Measure utilization, queue time and tail latency under realistic load.",
          "В последовательном пути пропускная способность ограничена самым медленным обязательным этапом. Новые приложения могут перенести узкое место на соединения, блокировки БД, диск или внешнее API. Измеряй утилизацию, ожидание и хвостовые задержки.",
          "Secīgā ceļā caurlaidspēju ierobežo lēnākais obligātais posms. Vairāk lietotņu var pārvietot ierobežojumu uz savienojumiem, DB bloķēšanu, disku vai ārēju API. Mēri noslodzi, gaidīšanu un astes aizkavi."
        ]
      },
      {
        "title": "Capacity & overload",
        "text": [
          "Reserve headroom for traffic bursts and node loss. Autoscaling has detection and startup delays. Bound concurrency and queues, shed excess load, and test recovery rather than assuming spare nodes always solve overload.",
          "Оставляй запас на пики и отказ узла. Autoscaling имеет задержки обнаружения и запуска. Ограничивай конкурентность и очереди, сбрасывай лишнюю нагрузку, проверяй восстановление вместо надежды на новые узлы.",
          "Atstāj rezervi slodzes lēcieniem un mezgla atteicei. Autoscaling ir noteikšanas un palaišanas aizkave. Ierobežo vienlaicību un rindas, noraidi lieko slodzi un pārbaudi atkopšanu."
        ]
      }
    ],
    "quizzes": [
      {
        "question": [
          "App capacity is 2,000 RPS, DB capacity 1,000 RPS. Each request needs the DB. Can more app nodes raise throughput above 1,000?",
          "Приложения выдерживают 2 000 RPS, БД — 1 000. Каждый запрос требует БД. Помогут ли новые приложения превысить 1 000?",
          "Lietotņu caurlaidspēja 2 000 RPS, DB 1 000 RPS. Katram pieprasījumam vajag DB. Vai jaunas lietotnes pārsniegs 1 000?"
        ],
        "options": [
          [
            "Yes",
            "Да",
            "Jā"
          ],
          [
            "No",
            "Нет",
            "Nē"
          ]
        ],
        "correct": 1,
        "explanation": [
          "The shared database is the modeled bottleneck.",
          "Общая БД — узкое место модели.",
          "Kopīgā DB ir modeļa ierobežojums."
        ]
      },
      {
        "question": [
          "What must a resilient capacity plan account for?",
          "Что должен учитывать устойчивый план ёмкости?",
          "Kas jāņem vērā noturīgā caurlaidspējas plānā?"
        ],
        "options": [
          [
            "Only the daily average",
            "Только среднее за день",
            "Tikai dienas vidējais"
          ],
          [
            "Peaks and lost nodes",
            "Пики и потерю узлов",
            "Maksimumi un mezglu zudumi"
          ]
        ],
        "correct": 1,
        "explanation": [
          "Demand and available capacity change during failures.",
          "При отказах меняются спрос и доступная ёмкость.",
          "Atteicēs mainās slodze un pieejamā caurlaidspēja."
        ]
      }
    ],
    "refs": [
      {
        "title": "Google SRE — Addressing Cascading Failures",
        "url": "https://sre.google/sre-book/addressing-cascading-failures/"
      }
    ]
  },
  "load-balancing": {
    "title": "Load Balancing",
    "subtitle": [
      "Distribute requests, not just request counts.",
      "Распределяй работу, а не только число запросов.",
      "Sadali darbu, ne tikai pieprasījumu skaitu."
    ],
    "intro": [
      "Compare Round Robin with Least Connections for requests that take different amounts of time. Remove one server and inspect the resulting assignments.",
      "Сравни Round Robin и Least Connections на запросах разной длительности. Отключи сервер и посмотри на распределение.",
      "Salīdzini Round Robin un Least Connections dažāda ilguma pieprasījumiem. Atslēdz serveri un apskati sadalījumu."
    ],
    "sections": [
      {
        "title": "L4 & L7",
        "text": [
          "L4 balancing routes transport connections using network information; L7 understands application protocols such as HTTP and can route by path or host. The choice affects TLS termination, routing rules and observability.",
          "L4 распределяет транспортные соединения по сетевой информации; L7 понимает прикладной протокол, например HTTP, и маршрутизирует по path или host. Выбор влияет на завершение TLS, правила и наблюдаемость.",
          "L4 sadala transporta savienojumus pēc tīkla informācijas; L7 saprot lietotnes protokolu, piemēram HTTP, un maršrutē pēc path vai host. Izvēle ietekmē TLS pabeigšanu, noteikumus un novērojamību."
        ]
      },
      {
        "title": "Dispatch algorithms",
        "text": [
          "Round Robin rotates through healthy destinations. Least Connections prefers a node with fewer active connections; the lab uses unfinished requests as an approximation. Neither guarantees equal CPU load. Weighted routing helps when nodes differ in capacity; sticky routing may increase skew.",
          "Round Robin циклически выбирает здоровые цели. Least Connections предпочитает узел с меньшим числом активных соединений; в лаборатории это приближённо незавершённые запросы. Ни один алгоритм не гарантирует равную нагрузку CPU. Веса помогают при разной ёмкости, sticky routing может усилить перекос.",
          "Round Robin cikliski izvēlas veselus mērķus. Least Connections dod priekšroku mezglam ar mazāk aktīvu savienojumu; laboratorijā tuvinājums ir nepabeigti pieprasījumi. Neviens negarantē vienādu CPU slodzi. Svari palīdz atšķirīgai caurlaidspējai, sticky routing var pastiprināt nevienmērību."
        ]
      },
      {
        "title": "Health checks & draining",
        "text": [
          "Remove unhealthy nodes from new traffic, but drain established work before planned shutdown where possible. Health checks need meaningful readiness and hysteresis. Redundant balancers and capacity headroom avoid turning a single balancer or failed node into a service outage.",
          "Убирай нездоровые узлы из нового трафика, а перед плановым остановом по возможности заверши текущую работу. Health Checks нужны осмысленные readiness и гистерезис. Резервирование балансировщиков и запас ёмкости уменьшают риск общего отказа.",
          "Izņem neveselus mezglus no jaunas slodzes, pirms plānotas apturēšanas ļauj pabeigt esošo darbu. Health Checks vajag jēgpilnu readiness un histerēzi. Rezerves balansētāji un caurlaidspējas rezerve mazina kopējas atteices risku."
        ]
      }
    ],
    "quizzes": [
      {
        "question": [
          "Does equal request count imply equal work?",
          "Означает ли равное число запросов равную работу?",
          "Vai vienāds pieprasījumu skaits nozīmē vienādu darbu?"
        ],
        "options": [
          [
            "Yes",
            "Да",
            "Jā"
          ],
          [
            "No",
            "Нет",
            "Nē"
          ]
        ],
        "correct": 1,
        "explanation": [
          "Requests may have very different service times.",
          "Запросы могут иметь разную длительность.",
          "Pieprasījumiem var būt atšķirīgs izpildes laiks."
        ]
      },
      {
        "question": [
          "What should happen to new requests after a node fails its readiness checks?",
          "Куда направлять новые запросы при отказе readiness?",
          "Kur virzīt jaunus pieprasījumus pēc readiness atteices?"
        ],
        "options": [
          [
            "Healthy nodes",
            "На здоровые узлы",
            "Uz veseliem mezgliem"
          ],
          [
            "Only the failed node",
            "Только на отказавший узел",
            "Tikai uz atteikušos mezglu"
          ]
        ],
        "correct": 0,
        "explanation": [
          "Exclude the unhealthy destination and check remaining capacity.",
          "Исключи нездоровый узел и проверь оставшуюся ёмкость.",
          "Izslēdz neveselo mērķi un pārbaudi atlikušo caurlaidspēju."
        ]
      }
    ],
    "refs": [
      {
        "title": "NGINX — HTTP load balancing",
        "url": "https://nginx.org/en/docs/http/load_balancing.html"
      }
    ]
  },
  "databases": {
    "title": "Databases",
    "subtitle": [
      "Choose a data model based on access patterns and invariants.",
      "Выбирай модель данных по запросам и инвариантам.",
      "Izvēlies datu modeli pēc piekļuves veidiem un invariantiem."
    ],
    "intro": [
      "An index changes the work needed to find a record. Compare linear and binary search before reasoning about real database indexes.",
      "Индекс меняет объём работы при поиске записи. Сравни линейный и бинарный поиск, прежде чем оценивать реальные индексы БД.",
      "Indekss maina ieraksta meklēšanas darbu. Salīdzini lineāro un bināro meklēšanu pirms reālu DB indeksu novērtēšanas."
    ],
    "sections": [
      {
        "title": "SQL & NoSQL",
        "text": [
          "Relational databases express tables, joins and constraints; transactions can preserve cross-row invariants. Document, key-value and wide-column stores suit different access patterns. NoSQL is not a single consistency model; choose from concrete guarantees, queries and operational costs.",
          "Реляционные БД выражают таблицы, JOIN и ограничения; транзакции могут сохранять инварианты между строками. Document, Key-Value и Wide-Column подходят разным запросам. NoSQL — не единая модель согласованности; сравни конкретные гарантии, запросы и эксплуатацию.",
          "Relāciju DB izmanto tabulas, JOIN un ierobežojumus; transakcijas var saglabāt starprindu invariantus. Document, Key-Value un Wide-Column atbilst dažādiem piekļuves veidiem. NoSQL nav viena konsekvences modeļa; salīdzini konkrētas garantijas, vaicājumus un ekspluatāciju."
        ]
      },
      {
        "title": "Indexes",
        "text": [
          "An index stores an additional searchable structure. B-tree indexes support equality and ordered ranges; composite index column order matters. An index can reduce examined rows but increases storage and write maintenance. Inspect EXPLAIN with representative data; a sequential scan can be optimal for large result sets.",
          "Индекс хранит дополнительную структуру для поиска. B-tree поддерживает равенство и диапазоны; порядок столбцов составного индекса важен. Индекс может сократить просмотр строк, но увеличивает хранение и работу при записи. Смотри EXPLAIN на характерных данных; для больших выборок scan может быть оптимален.",
          "Indekss glabā papildu meklēšanas struktūru. B-tree atbalsta vienādību un intervālus; kombinētā indeksa kolonnu secībai ir nozīme. Indekss var samazināt apskatītās rindas, bet palielina vietu un rakstīšanas darbu. Skati EXPLAIN ar raksturīgiem datiem; lielām izlasēm scan var būt optimāls."
        ]
      },
      {
        "title": "Data modeling & transactions",
        "text": [
          "Start from access paths and required constraints. Use unique constraints and appropriate isolation for concurrent invariants; do not rely on an application check followed by an unprotected insert. Denormalization may speed reads but introduces update coordination.",
          "Начинай с путей доступа и необходимых ограничений. Используй Unique Constraints и подходящую изоляцию для конкурентных инвариантов; не полагайся на проверку с незащищённой вставкой. Denormalization ускоряет некоторые чтения, но усложняет обновление.",
          "Sāc ar piekļuves ceļiem un nepieciešamiem ierobežojumiem. Lieto Unique Constraints un atbilstošu izolāciju vienlaicīgiem invariantiem; nepaļaujies uz pārbaudi un neaizsargātu ievietošanu. Denormalization paātrina dažus lasījumus, bet sarežģī atjaunināšanu."
        ]
      }
    ],
    "quizzes": [
      {
        "question": [
          "Does adding indexes always make every operation faster?",
          "Всегда ли индексы ускоряют все операции?",
          "Vai indeksi vienmēr paātrina visas darbības?"
        ],
        "options": [
          [
            "Yes",
            "Да",
            "Jā"
          ],
          [
            "No",
            "Нет",
            "Nē"
          ]
        ],
        "correct": 1,
        "explanation": [
          "Index maintenance adds work on writes.",
          "Обновление индексов добавляет работу при записи.",
          "Indeksu uzturēšana pievieno rakstīšanas darbu."
        ]
      },
      {
        "question": [
          "Which protects a unique code under concurrent inserts?",
          "Что защищает уникальность кода при конкурентных вставках?",
          "Kas aizsargā koda unikalitāti vienlaicīgās ievietošanās?"
        ],
        "options": [
          [
            "Database unique constraint",
            "Уникальное ограничение БД",
            "DB unikalitātes ierobežojums"
          ],
          [
            "Only a prior SELECT",
            "Только предварительный SELECT",
            "Tikai iepriekšējs SELECT"
          ]
        ],
        "correct": 0,
        "explanation": [
          "The database enforces uniqueness at insertion.",
          "БД обеспечивает уникальность при вставке.",
          "DB nodrošina unikalitāti ievietošanas brīdī."
        ]
      }
    ],
    "refs": [
      {
        "title": "PostgreSQL — Indexes",
        "url": "https://www.postgresql.org/docs/current/indexes.html"
      },
      {
        "title": "PostgreSQL — Transaction Isolation",
        "url": "https://www.postgresql.org/docs/current/transaction-iso.html"
      }
    ]
  },
  "replication": {
    "title": "Replication",
    "subtitle": [
      "Understand when a replica sees the latest write.",
      "Пойми, когда реплика увидит последнюю запись.",
      "Izproti, kad replika redz jaunāko ierakstu."
    ],
    "intro": [
      "Write v2 to the primary, then read at a chosen time from primary or replica. Observe replication lag.",
      "Запиши v2 в Primary и прочитай в выбранный момент из Primary или Replica. Наблюдай Replication Lag.",
      "Ieraksti v2 Primary un izvēlētā laikā nolasi no Primary vai Replica. Vēro Replication Lag."
    ],
    "sections": [
      {
        "title": "Leader & follower",
        "text": [
          "In leader-based replication, the primary accepts writes and followers apply changes. Read replicas can spread read load. They do not automatically increase write throughput. Copies also reduce loss risk only within the guarantees of the replication and failover design.",
          "В leader-based replication Primary принимает записи, Followers применяют изменения. Read Replicas распределяют чтения, но не увеличивают автоматически пропускную способность записи. Копии уменьшают риск потерь только в пределах гарантий репликации и Failover.",
          "Leader-based replication Primary pieņem rakstīšanu, Followers piemēro izmaiņas. Read Replicas sadala lasījumus, bet automātiski nepalielina rakstīšanas caurlaidspēju. Kopijas mazina zudumu risku tikai replikācijas un Failover garantiju robežās."
        ]
      },
      {
        "title": "Synchronous vs asynchronous",
        "text": [
          "An asynchronous primary may acknowledge before a follower applies the change, allowing stale reads and possible data loss on failover. Synchronous acknowledgement waits for configured durability or apply conditions, increasing latency and potentially reducing availability. The exact guarantee depends on configuration.",
          "Асинхронный Primary может подтвердить до применения изменения на Replica: возможны устаревшие чтения и потеря данных при Failover. Synchronous acknowledgement ждёт настроенного условия durable storage или применения, увеличивая задержку и иногда снижая доступность. Гарантия зависит от конфигурации.",
          "Asinhrons Primary var apstiprināt pirms Replica piemēro izmaiņu: iespējami novecojuši lasījumi un datu zudums Failover laikā. Sinhrons apstiprinājums gaida konfigurētu noturības vai piemērošanas nosacījumu, palielinot aizkavi un reizēm mazinot pieejamību. Garantija atkarīga no konfigurācijas."
        ]
      },
      {
        "title": "Read-after-write & recovery",
        "text": [
          "For a flow that must immediately see its own write, route relevant reads to the primary or wait for a suitable replication position. Failover requires safe leader selection and fencing the old primary. Define RPO and RTO, and keep backups: replication can copy accidental deletion.",
          "Если поток должен сразу видеть свою запись, направляй нужные чтения на Primary или жди подходящей позиции репликации. Failover требует безопасного выбора лидера и изоляции старого Primary. Определи RPO/RTO и храни бэкапы: репликация копирует и ошибочное удаление.",
          "Ja darbplūsmai uzreiz jāredz savs ieraksts, virzi attiecīgos lasījumus uz Primary vai gaidi piemērotu replikācijas pozīciju. Failover vajag drošu līdera izvēli un vecā Primary izolēšanu. Nosaki RPO/RTO un saglabā rezerves kopijas: replikācija var kopēt kļūdainu dzēšanu."
        ]
      }
    ],
    "quizzes": [
      {
        "question": [
          "Can an asynchronous replica return the previous value just after a committed write?",
          "Может ли асинхронная реплика сразу после записи вернуть старое значение?",
          "Vai asinhrona replika tūlīt pēc fiksēta ieraksta var atgriezt veco vērtību?"
        ],
        "options": [
          [
            "Yes",
            "Да",
            "Jā"
          ],
          [
            "No",
            "Нет",
            "Nē"
          ]
        ],
        "correct": 0,
        "explanation": [
          "The follower may not have applied the write yet.",
          "Follower мог ещё не применить запись.",
          "Follower vēl var nebūt piemērojis ierakstu."
        ]
      },
      {
        "question": [
          "Does replication replace backups?",
          "Заменяет ли репликация бэкапы?",
          "Vai replikācija aizstāj rezerves kopijas?"
        ],
        "options": [
          [
            "Yes",
            "Да",
            "Jā"
          ],
          [
            "No",
            "Нет",
            "Nē"
          ]
        ],
        "correct": 1,
        "explanation": [
          "Accidental changes can be replicated as well.",
          "Ошибочные изменения также могут реплицироваться.",
          "Arī kļūdainas izmaiņas var tikt replicētas."
        ]
      }
    ],
    "refs": [
      {
        "title": "PostgreSQL — High Availability and Replication",
        "url": "https://www.postgresql.org/docs/current/high-availability.html"
      }
    ]
  },
  "sharding": {
    "title": "Sharding",
    "subtitle": [
      "Split ownership of data and discover uneven traffic.",
      "Раздели владение данными и обнаружь перекос нагрузки.",
      "Sadali datu īpašumtiesības un atklāj nevienmērīgu slodzi."
    ],
    "intro": [
      "Distribute requests among shards by hash or range. Increase the traffic of one hot key; adding shards does not split that key by itself.",
      "Распредели запросы между шардами по Hash или Range. Увеличь трафик одного Hot Key; новые шарды сами по себе не разделят этот ключ.",
      "Sadali pieprasījumus starp shardiem ar Hash vai Range. Palielini viena Hot Key slodzi; jauni shardi paši šo atslēgu nesadala."
    ],
    "sections": [
      {
        "title": "Partitioning",
        "text": [
          "Sharding assigns different subsets of data to different owners. Hash partitioning often spreads distinct keys; range partitioning supports ordered scans but may concentrate sequential inserts. Replication copies data; sharding divides ownership. They can be combined.",
          "Sharding назначает разные подмножества данных разным владельцам. Hash часто распределяет разные ключи, Range поддерживает диапазонные чтения, но может концентрировать последовательные вставки. Replication копирует данные, Sharding разделяет владение. Их можно сочетать.",
          "Sharding piešķir atšķirīgas datu apakškopas dažādiem īpašniekiem. Hash bieži izkliedē dažādas atslēgas, Range atbalsta intervālu lasījumus, bet var koncentrēt secīgus ierakstus. Replication kopē datus, Sharding sadala īpašumtiesības. Tos var kombinēt."
        ]
      },
      {
        "title": "Shard key & Hot Key",
        "text": [
          "Choose a key that distributes expected traffic, not merely record count. A single popular item remains hot even with a uniform hash. Caching, read replication, batching or splitting an aggregatable counter can help depending on semantics; arbitrary salting breaks direct lookup unless the mapping is known.",
          "Выбирай Shard Key по ожидаемому трафику, а не только числу записей. Один популярный объект остаётся горячим даже при равномерном хеше. Кэш, реплики чтения, batching или разделение агрегируемого счётчика помогают по ситуации; случайное salting ломает прямой поиск без известного отображения.",
          "Izvēlies Shard Key pēc gaidāmās slodzes, ne tikai ierakstu skaita. Viens populārs objekts paliek karsts pat ar vienmērīgu hash. Kešatmiņa, lasīšanas replikas, batching vai agregējama skaitītāja sadalīšana var palīdzēt; patvaļīgs salting traucē tiešu meklēšanu bez zināmas atbilstības."
        ]
      },
      {
        "title": "Cross-shard operations",
        "text": [
          "Queries across shards need fan-out and merging; cross-shard transactions require coordination. Resharding must copy data, route traffic and handle writes during migration. Prefer a single primary until measured storage or write capacity justifies distribution.",
          "Запросы по нескольким шардам требуют Fan-out и объединения; транзакции — координации. Resharding должен копировать данные, маршрутизировать трафик и учитывать записи во время миграции. Не распределяй БД до измеренного ограничения хранения или записи.",
          "Vairāku shardu vaicājumiem vajag Fan-out un apvienošanu; transakcijām — koordināciju. Resharding jākopē dati, jāmaršrutē slodze un jāapstrādā rakstīšana migrācijas laikā. Nesadali DB, pirms mērījumi parāda glabāšanas vai rakstīšanas ierobežojumu."
        ]
      }
    ],
    "quizzes": [
      {
        "question": [
          "Can hashing alone split all requests for exactly one key across shards?",
          "Может ли один Hash разделить обращения к одному ключу между шардами?",
          "Vai viens Hash sadala visus vienas atslēgas pieprasījumus starp shardiem?"
        ],
        "options": [
          [
            "Yes",
            "Да",
            "Jā"
          ],
          [
            "No",
            "Нет",
            "Nē"
          ]
        ],
        "correct": 1,
        "explanation": [
          "The same key maps to the same owner.",
          "Одинаковый ключ отображается одному владельцу.",
          "Viena atslēga atbilst vienam īpašniekam."
        ]
      },
      {
        "question": [
          "Which approach directly divides data ownership?",
          "Что непосредственно делит владение данными?",
          "Kas tieši sadala datu īpašumtiesības?"
        ],
        "options": [
          [
            "Sharding",
            "Sharding",
            "Sharding"
          ],
          [
            "Replication",
            "Replication",
            "Replication"
          ]
        ],
        "correct": 0,
        "explanation": [
          "Replicas are copies, shards are distinct subsets.",
          "Реплики — копии, шарды — разные подмножества.",
          "Replikas ir kopijas, shardi — atšķirīgas apakškopas."
        ]
      }
    ],
    "refs": [
      {
        "title": "Redis — Cluster specification",
        "url": "https://redis.io/docs/latest/operate/oss_and_stack/reference/cluster-spec/"
      }
    ]
  },
  "consistent-hashing": {
    "title": "Consistent Hashing",
    "subtitle": [
      "Change cluster membership without remapping most keys.",
      "Меняй состав кластера без переназначения большинства ключей.",
      "Maini klastera sastāvu, nepārvietojot lielāko daļu atslēgu."
    ],
    "intro": [
      "Add one server and compare modulo ownership with a hash ring. Adjust virtual nodes to observe balance and key movement.",
      "Добавь сервер и сравни modulo с хеш-кольцом. Меняй число Virtual Nodes и наблюдай баланс и перемещение ключей.",
      "Pievieno serveri un salīdzini modulo ar hash gredzenu. Maini Virtual Nodes skaitu un vēro līdzsvaru un atslēgu kustību."
    ],
    "sections": [
      {
        "title": "Modulo vs ring",
        "text": [
          "With hash(key) mod N, changing N changes many owners. In a ring, hash keys and node positions into the same space; each key belongs to the first node clockwise, wrapping around at the end. Adding a node changes ownership of the intervals it takes over.",
          "При hash(key) mod N изменение N меняет многих владельцев. В Ring ключи и позиции узлов хешируются в общее пространство; ключ принадлежит первому узлу по часовой стрелке, с переходом через конец. Новый узел меняет владение захваченными интервалами.",
          "Ar hash(key) mod N N maiņa maina daudzus īpašniekus. Ring atslēgas un mezglu pozīcijas jauktas vienā telpā; atslēgai pieder pirmais mezgls pulksteņrādītāja virzienā, pārejot pāri beigām. Jauns mezgls pārņem savus intervālus."
        ]
      },
      {
        "title": "Virtual Nodes",
        "text": [
          "A few randomly placed physical nodes may own unequal intervals. Multiple virtual positions per physical server reduce variance on average and can support weighting. They do not guarantee perfect balance, especially for skewed request frequencies.",
          "Несколько случайно расположенных физических узлов могут владеть разными по размеру интервалами. Несколько Virtual Nodes на сервер обычно уменьшают разброс и поддерживают веса. Идеальный баланс не гарантирован, особенно при неравной популярности ключей.",
          "Daži nejauši izvietoti fiziski mezgli var pārvaldīt dažāda lieluma intervālus. Vairāki Virtual Nodes uz serveri vidēji mazina izkliedi un atbalsta svarus. Perfekts līdzsvars nav garantēts, īpaši nevienādam atslēgu pieprasījumu biežumam."
        ]
      },
      {
        "title": "Membership & migration",
        "text": [
          "The ring maps keys; it is not a replication or failure recovery protocol. Clients must agree on membership, migrate or rebuild affected data safely, and handle stale routing. Alternatives include fixed slots and rendezvous hashing.",
          "Ring отображает ключи, но не является протоколом репликации или восстановления. Клиенты должны согласовать состав, безопасно мигрировать или восстановить затронутые данные и учитывать устаревшую маршрутизацию. Альтернативы — фиксированные slots и Rendezvous Hashing.",
          "Ring attēlo atslēgas, bet nav replikācijas vai atkopšanas protokols. Klientiem jāvienojas par sastāvu, droši jāmigrē vai jāatjauno skartie dati un jāņem vērā novecojusi maršrutēšana. Alternatīvas ir fiksēti slots un Rendezvous Hashing."
        ]
      }
    ],
    "quizzes": [
      {
        "question": [
          "When a ring node is added, must all keys change owners?",
          "При добавлении узла в Ring все ключи обязаны сменить владельца?",
          "Vai, pievienojot Ring mezglu, visām atslēgām jāmaina īpašnieks?"
        ],
        "options": [
          [
            "Yes",
            "Да",
            "Jā"
          ],
          [
            "No",
            "Нет",
            "Nē"
          ]
        ],
        "correct": 1,
        "explanation": [
          "Only intervals captured by the new positions change in this model.",
          "Меняются только интервалы, занятые новыми позициями.",
          "Modelī mainās tikai jauno pozīciju pārņemtie intervāli."
        ]
      },
      {
        "question": [
          "Do virtual nodes automatically repair lost data?",
          "Восстанавливают ли Virtual Nodes потерянные данные?",
          "Vai Virtual Nodes automātiski atjauno zaudētus datus?"
        ],
        "options": [
          [
            "Yes",
            "Да",
            "Jā"
          ],
          [
            "No",
            "Нет",
            "Nē"
          ]
        ],
        "correct": 1,
        "explanation": [
          "Ownership mapping and durability are separate concerns.",
          "Отображение владельцев и сохранность — разные задачи.",
          "Īpašnieku attēlojums un noturība ir atšķirīgi uzdevumi."
        ]
      }
    ],
    "refs": [
      {
        "title": "Amazon Dynamo — original paper",
        "url": "https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf"
      }
    ]
  },
  "distributed-systems": {
    "title": "Distributed Systems",
    "subtitle": [
      "Reason about partial failures and consistency guarantees.",
      "Разберись с частичными отказами и гарантиями согласованности.",
      "Izproti daļējas atteices un konsekvences garantijas."
    ],
    "intro": [
      "Separate three replicas into two reachable groups. Change the write acknowledgement requirement and see which operations can proceed.",
      "Раздели три реплики на две группы. Измени требование подтверждений и посмотри, какие операции проходят.",
      "Sadali trīs replikas divās grupās. Maini apstiprinājumu prasību un vēro, kuras darbības var turpināt."
    ],
    "sections": [
      {
        "title": "CAP",
        "text": [
          "During a network partition a distributed read/write system cannot guarantee both linearizable consistency and availability for every request at a non-failed node. CAP is not a permanent choose-two label and its availability is a formal property, not an uptime percentage.",
          "При сетевом разделении распределённая read/write-система не может гарантировать одновременно линеаризуемость и доступность каждого запроса на неотказавшем узле. CAP — не постоянный выбор любых двух свойств; Availability здесь формальное свойство, не процент uptime.",
          "Tīkla sadalījumā sadalīta read/write sistēma nevar garantēt gan linearizability, gan pieejamību katram pieprasījumam neatteikušā mezglā. CAP nav pastāvīga jebkuru divu īpašību izvēle; Availability šeit ir formāla īpašība, ne uptime procents."
        ]
      },
      {
        "title": "Quorums & consistency",
        "text": [
          "A write quorum requires enough acknowledgements; a read quorum may overlap a write quorum when R + W > N. Overlap alone is not a complete linearizability protocol: versions, concurrent writes, failures and read repair matter. Eventual consistency allows replicas to converge when updates stop and communication recovers.",
          "Write Quorum требует достаточно подтверждений; Read Quorum пересекается с Write Quorum при R + W > N для фиксированного набора. Пересечение само по себе не является протоколом линеаризуемости: важны версии, конкурентные записи, отказы и repair. Eventual Consistency допускает сходимость после прекращения обновлений и восстановления связи.",
          "Write Quorum prasa pietiekami apstiprinājumu; Read Quorum krustojas ar Write Quorum, ja R + W > N fiksētai kopai. Krustošanās pati nav linearizability protokols: nozīme versijām, vienlaicīgai rakstīšanai, atteicēm un repair. Eventual Consistency ļauj replikām konverģēt pēc izmaiņu beigām un sakaru atjaunošanās."
        ]
      },
      {
        "title": "Consensus & clocks",
        "text": [
          "Consensus protocols coordinate agreement on a sequence or value despite certain failures. A leader and majority often permit progress only in the reachable majority; safe membership changes and fencing matter. Network delay is indistinguishable from some failures for a while, so timeouts are suspicions, not proof.",
          "Consensus координирует согласие о последовательности или значении при допустимых отказах. Лидер и большинство часто допускают прогресс только в доступном большинстве; важны безопасная смена состава и fencing. Задержку сети некоторое время нельзя отличить от отказа, поэтому Timeout — подозрение, не доказательство.",
          "Consensus koordinē vienošanos par secību vai vērtību pie pieļaujamām atteicēm. Līderis un vairākums bieži ļauj progresēt tikai sasniedzamajam vairākumam; svarīga droša sastāva maiņa un fencing. Tīkla aizkavi kādu laiku nevar atšķirt no atteices, tāpēc Timeout ir aizdomas, ne pierādījums."
        ]
      }
    ],
    "quizzes": [
      {
        "question": [
          "Does CAP availability mean 99.99% uptime?",
          "Означает ли CAP Availability uptime 99,99%?",
          "Vai CAP Availability nozīmē 99,99% uptime?"
        ],
        "options": [
          [
            "Yes",
            "Да",
            "Jā"
          ],
          [
            "No",
            "Нет",
            "Nē"
          ]
        ],
        "correct": 1,
        "explanation": [
          "It concerns whether every request to a non-failed node eventually receives a response.",
          "Речь о том, получит ли каждый запрос к неотказавшему узлу ответ.",
          "Runa ir par to, vai katrs pieprasījums neatteikušam mezglam saņem atbildi."
        ]
      },
      {
        "question": [
          "With three fixed replicas and W=2, can an isolated single replica satisfy a write quorum?",
          "При трёх фиксированных репликах и W=2 может ли одиночная изолированная реплика подтвердить Write Quorum?",
          "Ar trim fiksētām replikām un W=2, vai viena izolēta replika var izpildīt Write Quorum?"
        ],
        "options": [
          [
            "Yes",
            "Да",
            "Jā"
          ],
          [
            "No",
            "Нет",
            "Nē"
          ]
        ],
        "correct": 1,
        "explanation": [
          "It can supply only one acknowledgement.",
          "Она может дать лишь одно подтверждение.",
          "Tā var dot tikai vienu apstiprinājumu."
        ]
      }
    ],
    "refs": [
      {
        "title": "Amazon Dynamo — original paper",
        "url": "https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf"
      },
      {
        "title": "Raft consensus paper",
        "url": "https://raft.github.io/raft.pdf"
      }
    ]
  },
  "message-queues": {
    "title": "Message Queues",
    "subtitle": [
      "Watch backlog grow when producers outrun consumers.",
      "Наблюдай рост очереди, когда Producer быстрее Consumer.",
      "Vēro rindas pieaugumu, kad Producer apsteidz Consumer."
    ],
    "intro": [
      "Run ten seconds of queue activity. Change producer and consumer rates or the queue limit to see when messages are rejected.",
      "Смоделируй десять секунд работы очереди. Меняй скорость Producer, Consumer и лимит, наблюдай отклонённые сообщения.",
      "Modelē desmit sekundes rindas darba. Maini Producer, Consumer ātrumu un limitu, vēro noraidītos ziņojumus."
    ],
    "sections": [
      {
        "title": "Producer, broker, consumer",
        "text": [
          "A queue decouples producer and consumer timing. The broker stores or forwards messages; consumers acknowledge after processing. A queue absorbs bounded bursts, but if average incoming work exceeds processing capacity, backlog grows until retention, memory or another limit is reached.",
          "Очередь разделяет время работы Producer и Consumer. Broker хранит или передаёт сообщения; Consumer подтверждает после обработки. Очередь сглаживает конечные пики, но при устойчивом превышении входа над обработкой backlog растёт до ограничения.",
          "Rinda atdala Producer un Consumer darba laikus. Broker glabā vai pārsūta ziņojumus; Consumer apstiprina pēc apstrādes. Rinda izlīdzina ierobežotus lēcienus, bet pie ilgstošas ieejas virs apstrādes backlog aug līdz ierobežojumam."
        ]
      },
      {
        "title": "Delivery guarantees",
        "text": [
          "At-most-once can lose messages; at-least-once can redeliver. A consumer crash after committing an effect but before ACK can trigger duplicate processing. Use stable IDs and atomic deduplication with the side effect, or a destination that supports idempotency. Exactly-once claims must specify the boundary.",
          "At-most-once допускает потери; At-least-once — повторную доставку. Сбой Consumer после фиксации эффекта до ACK может повторить обработку. Используй стабильные ID и атомарную дедупликацию с эффектом либо идемпотентный получатель. Exactly-once требует указания границы гарантии.",
          "At-most-once var zaudēt ziņojumus; At-least-once var piegādāt atkārtoti. Consumer atteice pēc efekta fiksēšanas pirms ACK var atkārtot apstrādi. Lieto stabilus ID un atomāru deduplikāciju ar efektu vai idempotentu saņēmēju. Exactly-once jānorāda garantijas robeža."
        ]
      },
      {
        "title": "Backpressure & retries",
        "text": [
          "Bound queue length and monitor oldest-message age, lag and retry rate. Apply backpressure or reject work when saturated. Separate transient errors from poison messages; use bounded retries, backoff and a dead-letter path with operational review. Ordering usually has a defined scope such as a partition.",
          "Ограничивай очередь, следи за возрастом старейшего сообщения, lag и повторами. При насыщении применяй Backpressure или отклонение. Разделяй временные ошибки и Poison Messages; ограничивай повторы, используй Backoff и Dead-letter с разбором. Порядок обычно ограничен partition.",
          "Ierobežo rindu, uzraugi vecākā ziņojuma vecumu, lag un atkārtojumus. Piesātinājumā lieto Backpressure vai noraidīšanu. Nošķir īslaicīgas kļūdas un Poison Messages; ierobežo atkārtojumus, lieto Backoff un Dead-letter ar pārbaudi. Secībai parasti ir partition robeža."
        ]
      }
    ],
    "quizzes": [
      {
        "question": [
          "Can an unbounded queue solve a permanent producer/consumer capacity mismatch?",
          "Решает ли бесконечная очередь постоянный дисбаланс Producer/Consumer?",
          "Vai neierobežota rinda atrisina pastāvīgu Producer/Consumer neatbilstību?"
        ],
        "options": [
          [
            "Yes",
            "Да",
            "Jā"
          ],
          [
            "No",
            "Нет",
            "Nē"
          ]
        ],
        "correct": 1,
        "explanation": [
          "Unprocessed work accumulates indefinitely.",
          "Необработанная работа накапливается.",
          "Neapstrādātais darbs uzkrājas."
        ]
      },
      {
        "question": [
          "When can an at-least-once message be delivered again?",
          "Когда сообщение At-least-once может прийти повторно?",
          "Kad At-least-once ziņojumu var piegādāt atkārtoti?"
        ],
        "options": [
          [
            "Effect committed but ACK lost",
            "Эффект зафиксирован, ACK потерян",
            "Efekts fiksēts, ACK pazudis"
          ],
          [
            "Only before any work",
            "Только до начала работы",
            "Tikai pirms darba"
          ]
        ],
        "correct": 0,
        "explanation": [
          "The broker cannot infer whether the effect was committed.",
          "Broker не знает, зафиксирован ли эффект.",
          "Broker nezina, vai efekts fiksēts."
        ]
      }
    ],
    "refs": [
      {
        "title": "RabbitMQ — Reliability guide",
        "url": "https://www.rabbitmq.com/docs/reliability"
      }
    ]
  },
  "api-design": {
    "title": "API Design",
    "subtitle": [
      "Design contracts that survive retries and evolution.",
      "Проектируй контракты, переживающие повторы и изменения.",
      "Projektē līgumus, kas iztur atkārtojumus un izmaiņas."
    ],
    "intro": [
      "A client repeats POST after losing the response. Compare the number of orders with and without atomic idempotency.",
      "Клиент повторяет POST после потери ответа. Сравни число заказов с атомарной идемпотентностью и без неё.",
      "Klients atkārto POST pēc pazudušas atbildes. Salīdzini pasūtījumu skaitu ar atomāru idempotenci un bez tās."
    ],
    "sections": [
      {
        "title": "REST, GraphQL & gRPC",
        "text": [
          "REST-style HTTP APIs expose resources and use method/status semantics. GraphQL lets a client select fields against a schema; bound query complexity and authorization. gRPC commonly uses typed protobuf contracts and RPC streams; consider browser support, deadlines and compatibility. Choose by client needs, not fashion.",
          "REST-style HTTP API описывает ресурсы и использует семантику методов/статусов. GraphQL позволяет выбирать поля по схеме; ограничивай сложность запросов и проверяй доступ. gRPC обычно использует protobuf-контракты и RPC streams; учитывай браузеры, deadlines и совместимость. Выбирай по потребностям клиента.",
          "REST-style HTTP API apraksta resursus un lieto metožu/statusu semantiku. GraphQL ļauj izvēlēties laukus pēc shēmas; ierobežo vaicājuma sarežģītību un pārbaudi piekļuvi. gRPC parasti lieto protobuf līgumus un RPC streams; ņem vērā pārlūkus, deadlines un savietojamību. Izvēlies pēc klienta vajadzībām."
        ]
      },
      {
        "title": "Idempotency",
        "text": [
          "Idempotent operations have the same intended effect when repeated. HTTP PUT and DELETE are defined as idempotent; POST is not generally so. For an order-creation POST, scope a client-provided key to the caller and operation, check payload compatibility, and commit the effect and saved result together. Bound key retention.",
          "Idempotent операция при повторе имеет тот же ожидаемый эффект. HTTP PUT и DELETE определены как идемпотентные; POST в общем случае нет. Для POST заказа привязывай ключ клиента к вызывающему и операции, проверяй payload и фиксируй эффект с результатом атомарно. Ограничивай срок хранения ключей.",
          "Idempotent darbībai atkārtojumā ir tas pats paredzētais efekts. HTTP PUT un DELETE ir idempotentas; POST parasti nav. Pasūtījuma POST klienta atslēgu piesaisti izsaucējam un darbībai, pārbaudi payload un atomāri fiksē efektu ar rezultātu. Ierobežo atslēgu glabāšanas laiku."
        ]
      },
      {
        "title": "Contracts & evolution",
        "text": [
          "Document input validation, status codes, errors and limits. Use stable pagination and deterministic sort order. Prefer backward-compatible additions; version breaking changes and define deprecation. Timeout does not tell a client whether the server committed the operation.",
          "Документируй валидацию, статусы, ошибки и лимиты. Используй стабильную пагинацию и детерминированную сортировку. Предпочитай обратно совместимые дополнения, версионируй ломающие изменения и определяй deprecation. Timeout не сообщает клиенту, была ли операция зафиксирована.",
          "Dokumentē validāciju, statusus, kļūdas un limitus. Lieto stabilu lapošanu un determinētu kārtošanu. Dod priekšroku atpakaļsavietojamiem papildinājumiem, versē lauzošas izmaiņas un nosaki deprecation. Timeout nepasaka klientam, vai darbība fiksēta."
        ]
      }
    ],
    "quizzes": [
      {
        "question": [
          "Does a client timeout prove the server did not commit an order?",
          "Доказывает ли Timeout клиента, что сервер не создал заказ?",
          "Vai klienta Timeout pierāda, ka serveris neizveidoja pasūtījumu?"
        ],
        "options": [
          [
            "Yes",
            "Да",
            "Jā"
          ],
          [
            "No",
            "Нет",
            "Nē"
          ]
        ],
        "correct": 1,
        "explanation": [
          "The response may have been lost after the commit.",
          "Ответ мог потеряться после commit.",
          "Atbilde var pazust pēc commit."
        ]
      },
      {
        "question": [
          "Where should a deduplication result be committed?",
          "Где фиксировать результат дедупликации?",
          "Kur fiksēt deduplikācijas rezultātu?"
        ],
        "options": [
          [
            "Atomically with the effect",
            "Атомарно с эффектом",
            "Atomāri ar efektu"
          ],
          [
            "In an unrelated later update",
            "В несвязанном обновлении позже",
            "Nesaistītā vēlākā atjauninājumā"
          ]
        ],
        "correct": 0,
        "explanation": [
          "Separate commits leave a crash window.",
          "Раздельные commit оставляют окно отказа.",
          "Atsevišķi commit atstāj atteices logu."
        ]
      }
    ],
    "refs": [
      {
        "title": "RFC 9110 — HTTP Semantics",
        "url": "https://www.rfc-editor.org/rfc/rfc9110.html"
      },
      {
        "title": "Stripe — Idempotent requests",
        "url": "https://docs.stripe.com/api/idempotent_requests"
      }
    ]
  },
  "rate-limiting": {
    "title": "Rate Limiting",
    "subtitle": [
      "Control bursts with different time-window algorithms.",
      "Управляй всплесками разными алгоритмами временных окон.",
      "Vadi slodzes viļņus ar dažādiem laika logu algoritmiem."
    ],
    "intro": [
      "Send bursts at fixed times and compare Token Bucket, Fixed Window and Sliding Window. Watch the boundary between windows.",
      "Отправь всплески в заданные моменты и сравни Token Bucket, Fixed Window и Sliding Window. Наблюдай границу окон.",
      "Sūti viļņus noteiktos laikos un salīdzini Token Bucket, Fixed Window un Sliding Window. Vēro logu robežu."
    ],
    "sections": [
      {
        "title": "Fixed & Sliding Window",
        "text": [
          "Fixed Window counts requests in discrete intervals; a boundary can admit two bursts close together. Sliding Window counts requests over the recent interval, avoiding that reset boundary but requiring timestamps or an approximation. Both need an explicit key such as user or tenant.",
          "Fixed Window считает запросы в дискретных интервалах; граница допускает два близких всплеска. Sliding Window считает за последний интервал, избегая сброса на границе, но требует timestamp или приближения. Оба нуждаются в явном ключе пользователя или tenant.",
          "Fixed Window skaita pieprasījumus diskrētos intervālos; robeža var atļaut divus tuvus viļņus. Sliding Window skaita pēdējā intervālā, izvairoties no robežas atiestatīšanas, bet prasa timestamp vai tuvinājumu. Abiem vajag skaidru lietotāja vai tenant atslēgu."
        ]
      },
      {
        "title": "Token Bucket & Leaky Bucket",
        "text": [
          "Token Bucket refills tokens at a configured rate up to capacity. Each admitted request spends tokens; unused capacity permits a burst. Leaky Bucket as a shaper releases queued work at a controlled rate and rejects overflow. Define whether excess requests wait or fail.",
          "Token Bucket пополняет токены с заданной скоростью до ёмкости. Запрос тратит токены; накопленный запас допускает всплеск. Leaky Bucket как shaper выпускает очередь с ограниченной скоростью и отклоняет переполнение. Определи, ждут лишние запросы или получают отказ.",
          "Token Bucket papildina tokenus noteiktā ātrumā līdz ietilpībai. Pieņemts pieprasījums tērē tokenus; uzkrājums atļauj vilni. Leaky Bucket kā shaper izlaiž rindas darbu kontrolētā ātrumā un noraida pārpalikumu. Nosaki, vai liekie pieprasījumi gaida vai tiek noraidīti."
        ]
      },
      {
        "title": "Distributed limits",
        "text": [
          "Per-instance counters do not enforce a global limit. A shared atomic operation can enforce one counter but introduces latency and availability decisions. Use bounded keys, explicit TTLs and an overload response such as HTTP 429; communicate retry timing when meaningful.",
          "Счётчики экземпляров не обеспечивают глобальный лимит. Общая атомарная операция соблюдает один счётчик, но добавляет задержку и решение при отказе. Ограничивай ключи, задавай TTL и ответ перегрузки, например HTTP 429; сообщай время повтора, когда оно известно.",
          "Instanču skaitītāji nenodrošina kopīgu limitu. Kopīga atomāra darbība nodrošina vienu skaitītāju, bet pievieno aizkavi un lēmumu atteicē. Ierobežo atslēgas, nosaki TTL un pārslodzes atbildi, piemēram HTTP 429; norādi atkārtošanas laiku, kad tas zināms."
        ]
      }
    ],
    "quizzes": [
      {
        "question": [
          "Which algorithm can allow bursts using accumulated unused capacity?",
          "Какой алгоритм допускает всплеск за счёт накопленного запаса?",
          "Kurš algoritms atļauj vilni ar uzkrātu neizmantoto ietilpību?"
        ],
        "options": [
          [
            "Token Bucket",
            "Token Bucket",
            "Token Bucket"
          ],
          [
            "No limit",
            "Нет лимита",
            "Nav limita"
          ]
        ],
        "correct": 0,
        "explanation": [
          "Its token capacity and refill rate are separate parameters.",
          "Ёмкость токенов и скорость пополнения — отдельные параметры.",
          "Tokenu ietilpība un papildināšanas ātrums ir atsevišķi parametri."
        ]
      },
      {
        "question": [
          "Can a fixed-window counter admit two full bursts near a boundary?",
          "Может ли Fixed Window пропустить два полных всплеска рядом с границей?",
          "Vai Fixed Window var pieņemt divus pilnus viļņus pie robežas?"
        ],
        "options": [
          [
            "Yes",
            "Да",
            "Jā"
          ],
          [
            "No",
            "Нет",
            "Nē"
          ]
        ],
        "correct": 0,
        "explanation": [
          "The counter resets at the window boundary.",
          "Счётчик сбрасывается на границе окна.",
          "Skaitītājs atiestatās pie loga robežas."
        ]
      }
    ],
    "refs": [
      {
        "title": "Redis — Rate limiter",
        "url": "https://redis.io/docs/latest/develop/use-cases/rate-limiter/"
      }
    ]
  },
  "real-time": {
    "title": "Real-time Communication",
    "subtitle": [
      "Compare how server events reach a browser.",
      "Сравни доставку событий сервера в браузер.",
      "Salīdzini servera notikumu piegādi pārlūkam."
    ],
    "intro": [
      "Select Polling, SSE or WebSocket and observe delivery delays for a fixed event sequence.",
      "Выбери Polling, SSE или WebSocket и наблюдай задержки доставки фиксированной последовательности событий.",
      "Izvēlies Polling, SSE vai WebSocket un vēro fiksētas notikumu secības piegādes aizkavi."
    ],
    "sections": [
      {
        "title": "Polling & SSE",
        "text": [
          "Polling periodically fetches changes; its interval trades delay for repeated requests. Long polling keeps a request pending until data or timeout. SSE provides a server-to-client HTTP event stream and browser reconnect support. The client can send commands separately using HTTP.",
          "Polling периодически запрашивает изменения; интервал меняет задержку и число запросов. Long Polling держит запрос до данных или Timeout. SSE — HTTP-поток событий от сервера клиенту с поддержкой переподключения браузера. Команды клиента могут идти отдельным HTTP.",
          "Polling periodiski pieprasa izmaiņas; intervāls maina aizkavi un pieprasījumu skaitu. Long Polling tur pieprasījumu līdz datiem vai Timeout. SSE nodrošina HTTP notikumu plūsmu no servera klientam un pārlūka atkārtotu savienošanos. Klienta komandas var sūtīt ar atsevišķu HTTP."
        ]
      },
      {
        "title": "WebSocket",
        "text": [
          "WebSocket provides bidirectional messages over a persistent connection. It suits frequent interactive exchange, but needs connection management, heartbeat, limits, authentication and backpressure. Neither WebSocket nor SSE automatically provides durable offline delivery or global message ordering.",
          "WebSocket обеспечивает двунаправленные сообщения по постоянному соединению. Подходит для частого интерактивного обмена, но требует управления соединениями, heartbeat, лимитов, аутентификации и Backpressure. Ни WebSocket, ни SSE сами не дают durable offline delivery или глобальный порядок.",
          "WebSocket nodrošina divvirzienu ziņojumus pastāvīgā savienojumā. Tas der biežai mijiedarbībai, bet vajag savienojumu vadību, heartbeat, limitus, autentifikāciju un Backpressure. Ne WebSocket, ne SSE automātiski nedod noturīgu offline piegādi vai globālu secību."
        ]
      },
      {
        "title": "Reconnect & scaling",
        "text": [
          "Store event IDs or sequence positions if replay is needed. A reconnect can land on a different node; keep required state in a shared durable store or route consistently. Monitor connection count, memory, slow clients and reconnect storms, not only RPS.",
          "Храни ID событий или sequence position для replay. Reconnect может попасть на другой узел; нужное состояние хранится в общей durable storage либо нужна согласованная маршрутизация. Следи за числом соединений, памятью, медленными клиентами и reconnect storm, а не только RPS.",
          "Glabā notikumu ID vai secības pozīcijas, ja vajag replay. Reconnect var nonākt citā mezglā; vajadzīgo stāvokli glabā kopīgā noturīgā glabātuvē vai lieto konsekventu maršrutēšanu. Uzraugi savienojumu skaitu, atmiņu, lēnus klientus un reconnect storm, ne tikai RPS."
        ]
      }
    ],
    "quizzes": [
      {
        "question": [
          "Which transport is bidirectional on one persistent connection?",
          "Какой транспорт двунаправленный по одному постоянному соединению?",
          "Kurš transports ir divvirzienu vienā pastāvīgā savienojumā?"
        ],
        "options": [
          [
            "WebSocket",
            "WebSocket",
            "WebSocket"
          ],
          [
            "SSE alone",
            "Только SSE",
            "Tikai SSE"
          ]
        ],
        "correct": 0,
        "explanation": [
          "SSE is server-to-client; WebSocket supports both directions.",
          "SSE — от сервера к клиенту; WebSocket работает в обе стороны.",
          "SSE ir serveris–klients; WebSocket atbalsta abus virzienus."
        ]
      },
      {
        "question": [
          "Does WebSocket itself guarantee messages missed while offline are replayed?",
          "Гарантирует ли WebSocket сам повтор пропущенных offline-сообщений?",
          "Vai WebSocket pats garantē offline laikā nokavēto ziņojumu replay?"
        ],
        "options": [
          [
            "Yes",
            "Да",
            "Jā"
          ],
          [
            "No",
            "Нет",
            "Nē"
          ]
        ],
        "correct": 1,
        "explanation": [
          "Application-level persistence and resume are needed.",
          "Нужны хранение и resume на уровне приложения.",
          "Vajag lietotnes līmeņa glabāšanu un resume."
        ]
      }
    ],
    "refs": [
      {
        "title": "RFC 6455 — WebSocket",
        "url": "https://www.rfc-editor.org/rfc/rfc6455.html"
      },
      {
        "title": "WHATWG — Server-sent events",
        "url": "https://html.spec.whatwg.org/multipage/server-sent-events.html"
      }
    ]
  },
  "object-storage-cdn": {
    "title": "Object Storage & CDN",
    "subtitle": [
      "Separate durable object storage from delivery.",
      "Раздели долговременное хранение объектов и доставку.",
      "Nošķir noturīgu objektu glabāšanu no piegādes."
    ],
    "intro": [
      "Change file size, traffic and CDN hit rate. Compare bytes served by the edge and fetched from the origin.",
      "Меняй размер файла, трафик и CDN Hit Rate. Сравни байты с Edge и из Origin.",
      "Maini faila izmēru, slodzi un CDN Hit Rate. Salīdzini Edge piegādātos un Origin ielādētos baitus."
    ],
    "sections": [
      {
        "title": "Object Storage",
        "text": [
          "Object storage exposes objects by keys rather than a mounted filesystem. Store metadata and object references in a database when needed; use multipart upload for large objects and temporary scoped access URLs where appropriate. Know the provider's consistency, durability and lifecycle guarantees.",
          "Object Storage предоставляет объекты по ключам, а не как смонтированную ФС. При необходимости храни метаданные и ссылки в БД; для больших объектов используй Multipart Upload и временные ограниченные URL. Уточняй гарантии consistency, durability и lifecycle поставщика.",
          "Object Storage dod objektus pēc atslēgām, nevis montētu failu sistēmu. Vajadzības gadījumā glabā metadatus un atsauces DB; lieliem objektiem lieto Multipart Upload un īslaicīgas ierobežotas URL. Noskaidro pakalpojuma consistency, durability un lifecycle garantijas."
        ]
      },
      {
        "title": "CDN & cache keys",
        "text": [
          "A CDN serves cacheable content from edge locations. A miss fetches from the origin; a hit avoids the origin for that response. Cache keys and Cache-Control determine reuse. Version immutable static assets; never let a shared cache expose private data across users.",
          "CDN доставляет кэшируемый контент с Edge. Miss загружает Origin, Hit избегает обращения к нему для ответа. Cache Key и Cache-Control определяют переиспользование. Версионируй неизменяемые ресурсы; не допускай выдачи приватных данных другим пользователям через shared cache.",
          "CDN piegādā kešojamu saturu no Edge. Miss ielādē Origin, Hit izvairās no tā attiecīgajai atbildei. Cache Key un Cache-Control nosaka atkārtotu izmantošanu. Versē nemainīgus resursus; nepieļauj privātu datu izsniegšanu citiem lietotājiem no kopīgas kešatmiņas."
        ]
      },
      {
        "title": "Trade-offs",
        "text": [
          "CDN offload reduces origin bandwidth but adds cache invalidation, distribution policy and potential staleness. Separate total viewer traffic from origin traffic, and account for storage, transfer and request charges. Edge caching is not the same as durable replication.",
          "CDN снижает трафик Origin, но добавляет инвалидацию, политику распространения и возможное устаревание. Различай общий клиентский и Origin-трафик, учитывай хранение, передачу и запросы. Edge caching — не durable replication.",
          "CDN mazina Origin datplūsmu, bet pievieno invalidāciju, izplatīšanas politiku un iespējamu novecošanu. Nošķir klientu kopējo un Origin datplūsmu, ņem vērā glabāšanas, pārsūtīšanas un pieprasījumu izmaksas. Edge caching nav noturīga replikācija."
        ]
      }
    ],
    "quizzes": [
      {
        "question": [
          "If the CDN hit rate rises, does the total object data requested by viewers necessarily fall?",
          "При росте CDN Hit Rate обязательно ли падает общий объём данных клиентов?",
          "Vai, palielinot CDN Hit Rate, obligāti krītas klientu pieprasīto datu apjoms?"
        ],
        "options": [
          [
            "Yes",
            "Да",
            "Jā"
          ],
          [
            "No",
            "Нет",
            "Nē"
          ]
        ],
        "correct": 1,
        "explanation": [
          "The origin sees less demand; viewer bytes can stay the same.",
          "Спрос Origin падает, байты клиентов могут не меняться.",
          "Origin slodze krītas; klientu baiti var nemainīties."
        ]
      },
      {
        "question": [
          "What is important for shared caching of personalized responses?",
          "Что важно для shared cache персональных ответов?",
          "Kas svarīgs personalizētu atbilžu kopīgā kešatmiņā?"
        ],
        "options": [
          [
            "Correct scope or no shared caching",
            "Корректный scope или запрет shared cache",
            "Pareizs tvērums vai bez shared cache"
          ],
          [
            "Only longer TTL",
            "Только больший TTL",
            "Tikai garāks TTL"
          ]
        ],
        "correct": 0,
        "explanation": [
          "Cache scope must preserve access boundaries.",
          "Scope кэша должен сохранять границы доступа.",
          "Kešatmiņas tvērumam jāsaglabā piekļuves robežas."
        ]
      }
    ],
    "refs": [
      {
        "title": "CloudFront — Cache hit ratio",
        "url": "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cache-hit-ratio.html"
      },
      {
        "title": "RFC 9111 — HTTP Caching",
        "url": "https://www.rfc-editor.org/rfc/rfc9111.html"
      }
    ]
  },
  "fault-tolerance": {
    "title": "Fault Tolerance",
    "subtitle": [
      "See how retries can amplify an outage.",
      "Увидь, как повторы усиливают отказ.",
      "Redzi, kā atkārtojumi var pastiprināt atteici."
    ],
    "intro": [
      "Simulate a dependency outage. Compare fixed retries with exponential backoff; inspect the total attempts and completed originals.",
      "Смоделируй отказ зависимости. Сравни фиксированные повторы и Exponential Backoff; проверь число попыток и завершённых запросов.",
      "Modelē atkarības atteici. Salīdzini fiksētus atkārtojumus un Exponential Backoff; pārbaudi mēģinājumus un pabeigtos pieprasījumus."
    ],
    "sections": [
      {
        "title": "Timeouts & retries",
        "text": [
          "Set deadlines based on the entire operation and downstream latency. Retry only transient failures when semantics permit it, using a bounded attempt or time budget. A timeout does not prove a side effect did not happen. Retries at multiple layers can multiply traffic.",
          "Задавай Deadlines по всей операции и задержкам зависимостей. Повторяй временные ошибки только при подходящей семантике, с ограничением попыток или времени. Timeout не доказывает отсутствие эффекта. Повторы на нескольких слоях умножают трафик.",
          "Nosaki Deadlines visai darbībai un atkarību aizkavēm. Atkārto īslaicīgas kļūdas tikai piemērotai semantikai, ar mēģinājumu vai laika budžetu. Timeout nepierāda efekta neesamību. Atkārtojumi vairākos slāņos reizina slodzi."
        ]
      },
      {
        "title": "Backoff, jitter & circuit breaker",
        "text": [
          "Exponential Backoff spaces attempts; jitter randomizes them to avoid synchronized retry waves. A Circuit Breaker temporarily rejects calls after evidence of failure, later probing recovery. Bound concurrency, isolate pools and prefer fast failure over exhausting all resources.",
          "Exponential Backoff разносит попытки во времени; Jitter добавляет случайность против синхронных волн. Circuit Breaker временно отклоняет вызовы при признаках отказа, позже проверяя восстановление. Ограничивай конкурентность, разделяй pools и предпочитай быстрый отказ исчерпанию ресурсов.",
          "Exponential Backoff izkliedē mēģinājumus laikā; Jitter tos nejaušina pret sinhroniem viļņiem. Circuit Breaker īslaicīgi noraida izsaukumus pēc atteices pazīmēm, vēlāk pārbaudot atkopšanu. Ierobežo vienlaicību, izolē pools un dod priekšroku ātram atteikumam."
        ]
      },
      {
        "title": "Failover & degraded operation",
        "text": [
          "Identify single points of failure and failure domains. Redundancy must have spare capacity and safe failover; two instances on one host do not cover host loss. Define a useful degraded mode, recovery objectives and drills. A backup only matters if restore works.",
          "Найди единые точки отказа и Failure Domains. Резервирование требует запаса и безопасного Failover; два экземпляра на одном хосте не покрывают потерю хоста. Определи полезный degraded mode, цели восстановления и учения. Бэкап ценен при рабочем восстановлении.",
          "Atrodi vienīgos atteices punktus un Failure Domains. Redundance prasa rezervi un drošu Failover; divas instances vienā host neaizsargā pret host zudumu. Nosaki noderīgu degraded mode, atkopšanas mērķus un treniņus. Rezerves kopija ir vērtīga, ja atjaunošana darbojas."
        ]
      }
    ],
    "quizzes": [
      {
        "question": [
          "Why add jitter to retry delays?",
          "Зачем добавлять Jitter к задержкам повторов?",
          "Kāpēc atkārtojumu aizkavēm pievienot Jitter?"
        ],
        "options": [
          [
            "Reduce synchronized waves",
            "Уменьшить синхронные волны",
            "Mazināt sinhronus viļņus"
          ],
          [
            "Guarantee success",
            "Гарантировать успех",
            "Garantēt panākumus"
          ]
        ],
        "correct": 0,
        "explanation": [
          "Randomized delays spread retry attempts.",
          "Случайные задержки разносят попытки во времени.",
          "Nejaušas aizkaves izkliedē mēģinājumus."
        ]
      },
      {
        "question": [
          "Do two workers on one host cover loss of that host?",
          "Защищают ли два Worker на одном хосте от потери хоста?",
          "Vai divi Worker vienā host aizsargā pret šī host zudumu?"
        ],
        "options": [
          [
            "Yes",
            "Да",
            "Jā"
          ],
          [
            "No",
            "Нет",
            "Nē"
          ]
        ],
        "correct": 1,
        "explanation": [
          "They share the same failure domain.",
          "Они в одном Failure Domain.",
          "Tie ir vienā Failure Domain."
        ]
      }
    ],
    "refs": [
      {
        "title": "Google SRE — Cascading failures",
        "url": "https://sre.google/sre-book/addressing-cascading-failures/"
      },
      {
        "title": "AWS — Timeouts, retries and backoff with jitter",
        "url": "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/"
      }
    ]
  },
  "architecture-patterns": {
    "title": "Architecture Patterns",
    "subtitle": [
      "Compare local calls, synchronous services and asynchronous work.",
      "Сравни локальные вызовы, синхронные сервисы и асинхронную работу.",
      "Salīdzini lokālus izsaukumus, sinhronus servisus un asinhronu darbu."
    ],
    "intro": [
      "Run an order workflow with a slow or unavailable dependency. Compare the time and meaning of each client response.",
      "Запусти обработку заказа с медленной или недоступной зависимостью. Сравни время и смысл ответа клиенту.",
      "Palaid pasūtījuma darbplūsmu ar lēnu vai nepieejamu atkarību. Salīdzini klienta atbildes laiku un nozīmi."
    ],
    "sections": [
      {
        "title": "Monolith & microservices",
        "text": [
          "A modular monolith deploys together and can use local calls and transactions. Microservices split deployment and ownership but introduce network failures, versioned contracts, data boundaries and distributed operations. Split where team autonomy or scaling needs justify the operational cost.",
          "Modular Monolith разворачивается целиком и использует локальные вызовы и транзакции. Microservices разделяют деплой и владение, но добавляют сетевые отказы, версионирование контрактов, границы данных и распределённую эксплуатацию. Разделяй, когда автономия команды или масштабирование оправдывают цену.",
          "Modular Monolith tiek izvietots kopā un var lietot lokālus izsaukumus un transakcijas. Microservices sadala izvietošanu un īpašumtiesības, bet pievieno tīkla atteices, versētus līgumus, datu robežas un sadalītu ekspluatāciju. Dali, kad komandas autonomija vai mērogošana attaisno izmaksas."
        ]
      },
      {
        "title": "Synchronous & event-driven",
        "text": [
          "Synchronous callers wait for a result and share downstream failures. Event-driven workflows publish facts or commands for later processing. Durable queues absorb bounded bursts, but eventual completion, duplicate handling, ordering and correlation must be designed. HTTP 202 acknowledges acceptance rather than finished work.",
          "Синхронный клиент ждёт результат и зависит от отказов downstream. Event-driven процессы публикуют факты или команды для последующей обработки. Durable Queue сглаживает ограниченные пики, но надо проектировать завершение, дубликаты, порядок и correlation. HTTP 202 подтверждает принятие, а не завершение.",
          "Sinhrons klients gaida rezultātu un ir atkarīgs no downstream atteicēm. Event-driven darbplūsmas publicē faktus vai komandas vēlākai apstrādei. Noturīga rinda absorbē ierobežotus lēcienus, bet jāprojektē pabeigšana, dublikāti, secība un correlation. HTTP 202 apstiprina pieņemšanu, ne pabeigšanu."
        ]
      },
      {
        "title": "Boundaries & consistency",
        "text": [
          "Define component responsibilities and ownership of data. Do not write to a database and publish an event independently when both must happen: a transactional outbox can persist the event with the business change and publish asynchronously, with deduplication. Use the smallest architecture meeting the requirements.",
          "Определи ответственность компонентов и владение данными. Не выполняй независимо запись БД и публикацию события, когда нужны обе: Transactional Outbox может сохранить событие с изменением и опубликовать асинхронно, с дедупликацией. Используй минимальную архитектуру под требования.",
          "Nosaki komponentu atbildību un datu īpašumtiesības. Neraksti DB un nepublicē notikumu neatkarīgi, ja vajag abus: Transactional Outbox var saglabāt notikumu ar biznesa izmaiņu un publicēt asinhroni ar deduplikāciju. Lieto mazāko prasībām atbilstošo arhitektūru."
        ]
      }
    ],
    "quizzes": [
      {
        "question": [
          "Does a 202 response guarantee the downstream job is complete?",
          "Гарантирует ли HTTP 202 завершение downstream-задачи?",
          "Vai HTTP 202 garantē downstream uzdevuma pabeigšanu?"
        ],
        "options": [
          [
            "Yes",
            "Да",
            "Jā"
          ],
          [
            "No",
            "Нет",
            "Nē"
          ]
        ],
        "correct": 1,
        "explanation": [
          "It indicates acceptance for processing, not completion.",
          "Он означает принятие в обработку, не завершение.",
          "Tas nozīmē pieņemšanu apstrādei, ne pabeigšanu."
        ]
      },
      {
        "question": [
          "Which architecture is mandatory for a small service with one team?",
          "Какая архитектура обязательна для маленького сервиса одной команды?",
          "Kura arhitektūra ir obligāta mazam servisam ar vienu komandu?"
        ],
        "options": [
          [
            "Microservices",
            "Microservices",
            "Microservices"
          ],
          [
            "None; choose by constraints",
            "Никакая; выбирай по ограничениям",
            "Neviena; izvēlies pēc ierobežojumiem"
          ]
        ],
        "correct": 1,
        "explanation": [
          "A modular monolith can be a better fit.",
          "Modular Monolith может подходить лучше.",
          "Modular Monolith var būt piemērotāks."
        ]
      }
    ],
    "refs": [
      {
        "title": "RFC 9110 — 202 Accepted",
        "url": "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.3.3"
      },
      {
        "title": "RabbitMQ — Reliability",
        "url": "https://www.rabbitmq.com/docs/reliability"
      }
    ]
  },
  "security": {
    "title": "Security",
    "subtitle": [
      "Distinguish identity from permission.",
      "Отличай идентификацию от разрешения.",
      "Nošķir identitāti no atļaujas."
    ],
    "intro": [
      "Change the caller and operation on a document. Disable object-level authorization and observe an unintended access decision.",
      "Меняй вызывающего и действие над документом. Отключи проверку объекта и наблюдай ошибочное разрешение.",
      "Maini izsaucēju un dokumenta darbību. Atslēdz objekta autorizāciju un vēro kļūdainu piekļuves lēmumu."
    ],
    "sections": [
      {
        "title": "Authentication & authorization",
        "text": [
          "Authentication establishes who is calling; authorization decides what that caller may do to a specific resource. Enforce server-side checks for each protected operation. A valid session does not imply access to every object. Deny by default and apply least privilege.",
          "Authentication определяет, кто вызывает; Authorization — что он вправе сделать с конкретным ресурсом. Проверяй на сервере каждую защищённую операцию. Действительная сессия не даёт доступ ко всем объектам. Deny by default и Least Privilege.",
          "Authentication nosaka, kas izsauc; Authorization — ko izsaucējs drīkst darīt ar konkrētu resursu. Serverī pārbaudi katru aizsargātu darbību. Derīga sesija nenozīmē piekļuvi visiem objektiem. Deny by default un Least Privilege."
        ]
      },
      {
        "title": "Trust boundaries",
        "text": [
          "Identify where untrusted input, secrets and identities enter a component. Validate data at boundaries, use parameterized database queries, protect credentials and encrypt transport. Separate tenant-scoped state, including cache keys. Do not trust UI hiding as an access control.",
          "Найди, где в компонент входят недоверенные данные, секреты и идентичности. Валидируй на границе, используй параметризованные запросы, защищай учётные данные и шифруй транспорт. Разделяй данные Tenant, включая cache keys. Скрытие кнопки не является контролем доступа.",
          "Atrodi, kur komponentā ienāk neuzticami dati, noslēpumi un identitātes. Validē robežās, lieto parametrizētus vaicājumus, aizsargā akreditācijas datus un šifrē transportu. Nošķir Tenant stāvokli, arī cache keys. Pogas paslēpšana nav piekļuves kontrole."
        ]
      },
      {
        "title": "Abuse & defense in depth",
        "text": [
          "Threat-model sensitive workflows. Combine authorization, rate limits, secure defaults, logging without secrets, dependency updates and incident response. Test negative cases, including cross-tenant access and revoked sessions. Random object identifiers do not replace authorization.",
          "Моделируй угрозы чувствительных процессов. Сочетай Authorization, лимиты, безопасные defaults, логи без секретов, обновления зависимостей и реагирование. Тестируй негативные случаи, включая cross-tenant доступ и отозванные сессии. Случайные ID не заменяют Authorization.",
          "Modelē jutīgu darbplūsmu draudus. Apvieno Authorization, limitus, drošus defaults, žurnālus bez noslēpumiem, atkarību atjaunināšanu un reaģēšanu. Testē negatīvus gadījumus, arī cross-tenant piekļuvi un atsauktas sesijas. Nejauši ID neaizstāj Authorization."
        ]
      }
    ],
    "quizzes": [
      {
        "question": [
          "Is a logged-in user automatically allowed to read any document ID?",
          "Может ли вошедший пользователь автоматически читать любой ID документа?",
          "Vai autentificēts lietotājs automātiski drīkst lasīt jebkuru dokumenta ID?"
        ],
        "options": [
          [
            "Yes",
            "Да",
            "Jā"
          ],
          [
            "No",
            "Нет",
            "Nē"
          ]
        ],
        "correct": 1,
        "explanation": [
          "Identity and object permission are separate.",
          "Идентичность и разрешение объекта различаются.",
          "Identitāte un objekta atļauja atšķiras."
        ]
      },
      {
        "question": [
          "Where must permission be enforced?",
          "Где должна проверяться авторизация?",
          "Kur jāpārbauda atļauja?"
        ],
        "options": [
          [
            "Server for each protected request",
            "Сервером для каждого защищённого запроса",
            "Serverī katram aizsargātam pieprasījumam"
          ],
          [
            "Only by hiding UI controls",
            "Только скрытием UI",
            "Tikai paslēpjot UI"
          ]
        ],
        "correct": 0,
        "explanation": [
          "Clients are not a trusted enforcement boundary.",
          "Клиент не является доверенной границей контроля.",
          "Klients nav uzticama kontroles robeža."
        ]
      }
    ],
    "refs": [
      {
        "title": "OWASP — Authorization Cheat Sheet",
        "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
      }
    ]
  },
  "observability": {
    "title": "Observability",
    "subtitle": [
      "Find where request latency and errors originate.",
      "Найди источник задержек и ошибок запроса.",
      "Atrodi pieprasījuma aizkaves un kļūdu avotu."
    ],
    "intro": [
      "Change individual spans of a synthetic request trace. Identify the slowest component and introduce a downstream error.",
      "Меняй отдельные Spans учебной трассы. Найди медленный компонент и вызови ошибку downstream.",
      "Maini atsevišķus mācību trases Span. Atrodi lēnāko komponentu un izraisi downstream kļūdu."
    ],
    "sections": [
      {
        "title": "Logs, metrics & traces",
        "text": [
          "Logs capture events and context; metrics aggregate measurements over time; traces connect spans along a request path. Use correlation IDs and consistent attributes, but avoid secrets and unbounded high-cardinality metric labels. Trace sampling trades coverage against cost.",
          "Logs фиксируют события и контекст; Metrics агрегируют измерения во времени; Traces связывают spans пути запроса. Используй correlation IDs и согласованные атрибуты, но не секреты и не безграничную cardinality метрик. Trace Sampling меняет покрытие и стоимость.",
          "Logs fiksē notikumus un kontekstu; Metrics apkopo mērījumus laikā; Traces sasaista spans pieprasījuma ceļā. Lieto correlation ID un konsekventus atribūtus, bet ne noslēpumus un ne neierobežotu metriku cardinality. Trace Sampling maina pārklājumu un izmaksas."
        ]
      },
      {
        "title": "SLI, SLO & error budgets",
        "text": [
          "An SLI measures a user-relevant property such as successful requests or latency below a threshold. An SLO is the target over a defined window. The error budget is the permitted bad-event fraction under that target. Inspect distributions and p95/p99, not just the mean.",
          "SLI измеряет важное пользователю свойство: успешные запросы или задержку ниже порога. SLO — цель за заданный период. Error Budget — разрешённая доля плохих событий. Изучай распределения и p95/p99, а не только среднее.",
          "SLI mēra lietotājam būtisku īpašību: veiksmīgus pieprasījumus vai aizkavi zem sliekšņa. SLO ir mērķis noteiktā logā. Error Budget ir atļautā slikto notikumu daļa. Skati sadalījumus un p95/p99, ne tikai vidējo."
        ]
      },
      {
        "title": "Diagnosis & alerts",
        "text": [
          "Start from the user-visible symptom, then compare latency, traffic, errors and saturation. Traces help isolate slow dependencies; logs explain individual failures. Alert on actionable symptoms or budget burn, not every brief metric change. One trace is not a percentile or a complete incident diagnosis.",
          "Начни с пользовательского симптома, сравни задержку, трафик, ошибки и насыщение. Traces помогают найти медленные зависимости, Logs — детали отказов. Алерти по значимым симптомам или сгоранию бюджета, не каждому скачку. Одна трасса не является процентилем или полной диагностикой.",
          "Sāc ar lietotājam redzamu simptomu, salīdzini aizkavi, slodzi, kļūdas un piesātinājumu. Traces palīdz atrast lēnas atkarības, Logs — atteices detaļas. Brīdini par rīcībspējīgiem simptomiem vai budžeta izdegšanu, ne katru lēcienu. Viena trase nav percentile vai pilna incidenta diagnostika."
        ]
      }
    ],
    "quizzes": [
      {
        "question": [
          "Can one trace establish p99 latency for a service?",
          "Может ли одна трасса определить p99 сервиса?",
          "Vai viena trase nosaka servisa p99 aizkavi?"
        ],
        "options": [
          [
            "Yes",
            "Да",
            "Jā"
          ],
          [
            "No",
            "Нет",
            "Nē"
          ]
        ],
        "correct": 1,
        "explanation": [
          "A percentile needs a distribution of measurements.",
          "Процентиль требует распределения измерений.",
          "Percentile vajag mērījumu sadalījumu."
        ]
      },
      {
        "question": [
          "Which signal links individual operations along a request path?",
          "Какой сигнал связывает операции пути запроса?",
          "Kurš signāls sasaista darbības pieprasījuma ceļā?"
        ],
        "options": [
          [
            "Trace with spans",
            "Trace со spans",
            "Trace ar spans"
          ],
          [
            "Only a CPU average",
            "Только среднее CPU",
            "Tikai CPU vidējais"
          ]
        ],
        "correct": 0,
        "explanation": [
          "Trace context relates spans across components.",
          "Trace Context связывает spans компонентов.",
          "Trace Context sasaista komponentu spans."
        ]
      }
    ],
    "refs": [
      {
        "title": "OpenTelemetry — Traces",
        "url": "https://opentelemetry.io/docs/concepts/signals/traces/"
      },
      {
        "title": "Google SRE — Implementing SLOs",
        "url": "https://sre.google/workbook/implementing-slos/"
      }
    ]
  }
}
