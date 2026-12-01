import type {LocalizedLesson} from './extra-fundamentals'
export const cases:Record<string,LocalizedLesson> = {
  "rate-limiter-case": {
    "title": "Distributed Rate Limiter",
    "subtitle": [
      "Enforce one user limit across many instances.",
      "Соблюдай общий лимит пользователя на нескольких узлах.",
      "Nodrošini vienu lietotāja limitu vairākās instancēs."
    ],
    "intro": [
      "A client sends a burst across load-balanced API nodes. Test why independent local counters can violate a global policy and what a shared atomic counter changes.",
      "Клиент отправляет всплеск на несколько API через балансировщик. Проверь, почему независимые локальные счётчики нарушают глобальный лимит и что меняет общий атомарный счётчик.",
      "Klients sūta slodzes vilni uz vairākām API instancēm caur balansētāju. Pārbaudi, kāpēc neatkarīgi lokālie skaitītāji pārkāpj kopīgo limitu un ko maina kopīgs atomārs skaitītājs."
    ],
    "sections": [
      {
        "title": [
          "1 · Functional Requirements",
          "1 · Функциональные требования",
          "1 · Funkcionālās prasības"
        ],
        "text": [
          "Enforce a per-user request quota for a protected API; reject excess requests with HTTP 429. Administrators define policies. For this first version, support one region and one fixed-window policy.",
          "Соблюдать квоту запросов пользователя для защищённого API; лишние отклонять HTTP 429. Администратор задаёт политику. Для первой версии — один регион и Fixed Window.",
          "Nodrošināt lietotāja pieprasījumu kvotu aizsargātai API; liekos noraidīt ar HTTP 429. Administrators nosaka politiku. Pirmajā versijā viens reģions un Fixed Window."
        ]
      },
      {
        "title": [
          "2 · Non-Functional Requirements",
          "2 · Нефункциональные требования",
          "2 · Nefunkcionālās prasības"
        ],
        "text": [
          "Limit enforcement must be atomic for one key. Define acceptable check latency and what to do if the shared store fails: fail closed for sensitive operations; fail open or use a bounded local fallback for selected low-risk traffic.",
          "Лимит одного ключа проверяется атомарно. Определи допустимую задержку и поведение при отказе хранилища: Fail Closed для чувствительных операций, Fail Open или ограниченный локальный fallback для выбранного низкорискового трафика.",
          "Vienas atslēgas limits jāizpilda atomāri. Nosaki pieļaujamo aizkavi un rīcību glabātuves atteicē: Fail Closed jutīgām darbībām, Fail Open vai ierobežots lokāls fallback izvēlētai zema riska slodzei."
        ]
      },
      {
        "title": [
          "3 · Capacity Estimation",
          "3 · Оценка нагрузки",
          "3 · Slodzes novērtēšana"
        ],
        "text": [
          "At 20,000 incoming requests/s, checking every request means 20,000 counter decisions/s before retries. With one million active keys and 100 bytes of logical counter data per key, raw state is about 100 MB, before allocator, key, index and replica overhead.",
          "При 20 000 входящих RPS проверка каждого запроса требует 20 000 решений/с до повторов. Миллион активных ключей по 100 байт логических данных — около 100 МБ без overhead аллокатора, ключей, индексов и реплик.",
          "Pie 20 000 ienākošiem RPS katra pieprasījuma pārbaude prasa 20 000 lēmumu/s pirms atkārtojumiem. Miljons aktīvu atslēgu ar 100 baitiem loģisko datu aizņem ap 100 MB bez allocator, atslēgu, indeksu un repliku izmaksām."
        ]
      },
      {
        "title": [
          "4 · API & Data Model",
          "4 · API и модель данных",
          "4 · API un datu modelis"
        ],
        "text": [
          "Keep policy(user or tenant, route, limit, window) and counter(policy scope, window ID, count, expiry). Internal check(scope, cost) returns allowed, remaining and reset information; derive the identity on the trusted server, not from arbitrary client headers.",
          "Храни policy(user/tenant, route, limit, window) и counter(scope, window_id, count, expiry). Внутренний check(scope, cost) возвращает разрешение, остаток и сброс; определяй identity на доверенном сервере, не из произвольного заголовка.",
          "Glabā policy(user/tenant, route, limit, window) un counter(scope, window_id, count, expiry). Iekšējais check(scope, cost) atgriež atļauju, atlikumu un atiestatīšanu; identitāti nosaka uzticams serveris, ne patvaļīga klienta galvene."
        ]
      },
      {
        "title": [
          "5 · High-Level Design",
          "5 · Высокоуровневая архитектура",
          "5 · Augsta līmeņa arhitektūra"
        ],
        "text": [
          "Client → Load Balancer → API → atomic rate check in shared store → business handler. The API returns 429 without invoking expensive work when denied. A single-instance service can start with an in-process limiter; add shared state when global correctness across instances is required.",
          "Client → Load Balancer → API → атомарная проверка в общем store → handler. При отказе API возвращает 429 без дорогой работы. Одно приложение может начать с локального limiter; общий state нужен при глобальной корректности на нескольких экземплярах.",
          "Client → Load Balancer → API → atomāra pārbaude kopīgā store → handler. Noraidot, API atgriež 429 bez dārga darba. Viena instance var sākt ar lokālu limiter; kopīgs state vajadzīgs globālai korektībai vairākās instancēs."
        ]
      },
      {
        "title": [
          "6 · Deep Dive",
          "6 · Детальная проработка",
          "6 · Padziļināta analīze"
        ],
        "text": [
          "Read, decide and increment as one atomic operation. A separate GET then INCR permits races. Assign TTL to window keys, bound cardinality and choose an algorithm by burst semantics. The lab compares local versus global counting within one window.",
          "Чтение, решение и инкремент — одна атомарная операция. Раздельные GET и INCR допускают гонку. Назначай TTL окон, ограничивай cardinality и выбирай алгоритм по правилам всплесков. Лаборатория сравнивает локальный и общий счётчики одного окна.",
          "Lasīšana, lēmums un palielināšana ir viena atomāra darbība. Atsevišķi GET un INCR pieļauj sacensību. Piešķir logiem TTL, ierobežo cardinality un izvēlies algoritmu pēc viļņu semantikas. Laboratorija salīdzina lokālu un kopīgu skaitītāju vienā logā."
        ]
      },
      {
        "title": [
          "7 · Bottlenecks & Scaling",
          "7 · Узкие места и масштабирование",
          "7 · Ierobežojumi un mērogošana"
        ],
        "text": [
          "Measure check latency, rejected traffic, store saturation and hot tenant keys. Partition by scope when necessary; one hot key still has a serialization point. Multi-region strict limits require coordination or preallocated regional budgets with different guarantees.",
          "Измеряй задержку проверки, отказы, насыщение store и горячие ключи Tenant. При необходимости partition по scope; один горячий ключ остаётся точкой сериализации. Строгие межрегиональные лимиты требуют координации либо заранее выделенных региональных бюджетов с иными гарантиями.",
          "Mēri pārbaudes aizkavi, noraidīto slodzi, store piesātinājumu un karstas Tenant atslēgas. Ja nepieciešams, partition pēc scope; viena karsta atslēga paliek serializācijas punkts. Stingri starpreģionu limiti prasa koordināciju vai iepriekš sadalītus reģionu budžetus ar citām garantijām."
        ]
      }
    ],
    "quizzes": [
      {
        "question": [
          "Four independent nodes each allow ten requests for the same user. Can forty be accepted in one window?",
          "Четыре независимых узла допускают по десять запросов одного пользователя. Могут пройти сорок за окно?",
          "Četri neatkarīgi mezgli atļauj katrs desmit viena lietotāja pieprasījumus. Vai vienā logā var pieņemt četrdesmit?"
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
          "The local quotas add together.",
          "Локальные квоты суммируются.",
          "Lokālās kvotas summējas."
        ]
      },
      {
        "question": [
          "How should check and increment be performed?",
          "Как выполнять проверку и инкремент?",
          "Kā veikt pārbaudi un palielināšanu?"
        ],
        "options": [
          [
            "As one atomic operation",
            "Одной атомарной операцией",
            "Vienā atomārā darbībā"
          ],
          [
            "As unrelated requests",
            "Несвязанными запросами",
            "Nesaistītos pieprasījumos"
          ]
        ],
        "correct": 0,
        "explanation": [
          "Atomicity prevents concurrent requests from spending the same allowance.",
          "Атомарность не позволяет запросам потратить одну квоту дважды.",
          "Atomiskums neļauj pieprasījumiem divreiz iztērēt vienu kvotu."
        ]
      }
    ],
    "refs": [
      {
        "title": "Redis — Rate limiter",
        "url": "https://redis.io/docs/latest/develop/use-cases/rate-limiter/"
      },
      {
        "title": "RFC 6585 — 429 Too Many Requests",
        "url": "https://www.rfc-editor.org/rfc/rfc6585.html#section-4"
      }
    ]
  },
  "notification-service": {
    "title": "Notification Service",
    "subtitle": [
      "Deliver notifications while tolerating duplicate work.",
      "Доставляй уведомления при повторной обработке.",
      "Piegādā paziņojumus, pieļaujot atkārtotu apstrādi."
    ],
    "intro": [
      "A provider successfully sends a notification but its acknowledgement is lost. Retry delivery and compare the user-visible result with and without deduplication.",
      "Провайдер успешно отправляет уведомление, но ACK теряется. Повтори доставку и сравни результат для пользователя с дедупликацией и без неё.",
      "Pakalpojums veiksmīgi nosūta paziņojumu, bet ACK pazūd. Atkārto piegādi un salīdzini lietotājam redzamo rezultātu ar deduplikāciju un bez tās."
    ],
    "sections": [
      {
        "title": [
          "1 · Functional Requirements",
          "1 · Функциональные требования",
          "1 · Funkcionālās prasības"
        ],
        "text": [
          "Accept notification requests, deliver through email or push, respect channel preferences and expose delivery status. Keep marketing campaigns and analytics outside the first version.",
          "Принимать запросы уведомлений, доставлять через email или push, учитывать настройки канала и показывать статус. Маркетинговые кампании и аналитику оставить за рамками первой версии.",
          "Pieņemt paziņojumu pieprasījumus, piegādāt ar email vai push, ievērot kanālu preferences un rādīt statusu. Mārketinga kampaņas un analītiku atstāt ārpus pirmās versijas."
        ]
      },
      {
        "title": [
          "2 · Non-Functional Requirements",
          "2 · Нефункциональные требования",
          "2 · Nefunkcionālās prasības"
        ],
        "text": [
          "Durably accept jobs before acknowledging them. Define delivery deadline, retry budget and acceptable duplicate behavior per channel. A provider accepting a send is not proof the recipient read it. Protect contact data and avoid sending after opt-out.",
          "Надёжно сохраняй задачи до подтверждения. Определи срок доставки, бюджет повторов и допустимость дубликатов по каналам. Принятие провайдером не доказывает прочтение. Защищай контакты и учитывай отказ от рассылки.",
          "Noturīgi saglabā uzdevumus pirms apstiprināšanas. Nosaki piegādes termiņu, atkārtojumu budžetu un pieļaujamos dublikātus katram kanālam. Pakalpojuma pieņemšana nepierāda izlasīšanu. Aizsargā kontaktus un ievēro atteikšanos."
        ]
      },
      {
        "title": [
          "3 · Capacity Estimation",
          "3 · Оценка нагрузки",
          "3 · Slodzes novērtēšana"
        ],
        "text": [
          "One million notifications/day averages about 11.6/s; a 20× peak is about 232/s. If providers support 100 sends/s combined, peak work accumulates in a queue. Model retry amplification, provider quotas and message age separately.",
          "Миллион уведомлений в день — около 11,6/с в среднем; пик 20× — около 232/с. При суммарной квоте провайдеров 100/с пик накапливается в очереди. Отдельно оцени усиление повторов, квоты и возраст сообщений.",
          "Miljons paziņojumu dienā vidēji ap 11,6/s; 20× maksimums ap 232/s. Ja pakalpojumi kopā atbalsta 100/s, maksimuma darbs uzkrājas rindā. Atsevišķi novērtē atkārtojumu pastiprinājumu, kvotas un ziņojuma vecumu."
        ]
      },
      {
        "title": [
          "4 · API & Data Model",
          "4 · API и модель данных",
          "4 · API un datu modelis"
        ],
        "text": [
          "POST /notifications accepts a caller-scoped idempotency key, user ID, template and channel. Store Notification(id, user, channel, template, status) and Attempt(notification_id, attempt, provider_reference, result). GET /notifications/{id} returns a scoped status.",
          "POST /notifications принимает ключ идемпотентности в scope клиента, user ID, шаблон и канал. Храни Notification(id, user, channel, template, status) и Attempt(notification_id, attempt, provider_reference, result). GET /notifications/{id} отдаёт статус с авторизацией.",
          "POST /notifications pieņem klienta scope idempotences atslēgu, user ID, veidni un kanālu. Glabā Notification(id, user, channel, template, status) un Attempt(notification_id, attempt, provider_reference, result). GET /notifications/{id} atgriež autorizētu statusu."
        ]
      },
      {
        "title": [
          "5 · High-Level Design",
          "5 · Высокоуровневая архитектура",
          "5 · Augsta līmeņa arhitektūra"
        ],
        "text": [
          "Persist the job, then publish through an outbox to a durable queue. Channel workers check preferences and call providers, update attempt state, and ACK. Separate queues or scheduling budgets prevent one slow channel from blocking all channels.",
          "Сохрани задачу, опубликуй через Outbox в durable queue. Worker канала проверяет preferences, вызывает провайдера, обновляет попытку и отправляет ACK. Раздельные очереди или бюджеты планирования не дают медленному каналу заблокировать все.",
          "Saglabā uzdevumu, publicē caur Outbox noturīgā rindā. Kanāla Worker pārbauda preferences, izsauc pakalpojumu, atjaunina mēģinājumu un sūta ACK. Atsevišķas rindas vai plānošanas budžeti neļauj lēnam kanālam bloķēt visus."
        ]
      },
      {
        "title": [
          "6 · Deep Dive",
          "6 · Детальная проработка",
          "6 · Padziļināta analīze"
        ],
        "text": [
          "Provider timeout is ambiguous. A local sent flag cannot atomically cover an external side effect. Use provider-supported idempotency or reconcile provider references where available; otherwise document duplicate risk. Retry temporary failures with backoff and route permanent failures to a reviewable dead-letter state.",
          "Timeout провайдера неоднозначен. Локальный sent flag не может атомарно охватить внешний эффект. Используй идемпотентность провайдера или reconciliation его references, если доступны; иначе учитывай риск дубликата. Повторяй временные ошибки с Backoff, постоянные отправляй в проверяемый Dead-letter.",
          "Pakalpojuma Timeout ir neskaidrs. Lokāls sent flag nevar atomāri aptvert ārēju efektu. Lieto pakalpojuma idempotenci vai references reconciliation, ja pieejams; citādi ņem vērā dublikāta risku. Īslaicīgas kļūdas atkārto ar Backoff, pastāvīgas virzi pārbaudāmā Dead-letter."
        ]
      },
      {
        "title": [
          "7 · Bottlenecks & Scaling",
          "7 · Узкие места и масштабирование",
          "7 · Ierobežojumi un mērogošana"
        ],
        "text": [
          "Monitor oldest job age, backlog, delivery success, duplicate rate and provider quotas. Scale consumers only within provider capacity; partition by channel or tenant for fairness. Keep a retention policy for attempt records, suppress duplicate callbacks and test recovery after provider outages.",
          "Следи за возрастом старейшей задачи, backlog, успехом доставки, дубликатами и квотами. Масштабируй Consumer в пределах квот; разделяй по каналу/tenant для справедливости. Задай retention попыток, подавляй повторные callback и проверяй восстановление после отказа провайдера.",
          "Uzraugi vecākā uzdevuma vecumu, backlog, piegādes panākumus, dublikātus un kvotas. Mērogo Consumer kvotu robežās; sadali pēc kanāla/tenant taisnīgumam. Nosaki mēģinājumu retention, novērs atkārtotus callback un pārbaudi atkopšanu pēc pakalpojuma atteices."
        ]
      }
    ],
    "quizzes": [
      {
        "question": [
          "Does a lost provider ACK prove no notification was sent?",
          "Доказывает ли потерянный ACK провайдера, что уведомление не отправлено?",
          "Vai pazudis pakalpojuma ACK pierāda, ka paziņojums netika sūtīts?"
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
          "The side effect may already have occurred.",
          "Эффект мог уже произойти.",
          "Efekts var būt jau noticis."
        ]
      },
      {
        "question": [
          "If provider quota is saturated, will unlimited extra workers fix delivery throughput?",
          "Если квота провайдера исчерпана, исправят ли бесконечные Worker пропускную способность?",
          "Ja pakalpojuma kvota izsmelta, vai neierobežoti Worker novērsīs caurlaidspējas problēmu?"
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
          "Provider capacity remains the constraint.",
          "Ёмкость провайдера остаётся ограничением.",
          "Pakalpojuma caurlaidspēja paliek ierobežojums."
        ]
      }
    ],
    "refs": [
      {
        "title": "RabbitMQ — Reliability guide",
        "url": "https://www.rabbitmq.com/docs/reliability"
      },
      {
        "title": "AWS — Timeouts, retries and backoff with jitter",
        "url": "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/"
      }
    ]
  },
  "file-storage": {
    "title": "File Storage",
    "subtitle": [
      "Upload and retrieve large files without wasting bandwidth.",
      "Загружай и получай большие файлы без лишнего трафика.",
      "Augšupielādē un saņem lielus failus bez liekas datplūsmas."
    ],
    "intro": [
      "A transfer fails near completion. Compare retransmitting the whole file with retrying a failed multipart chunk.",
      "Передача обрывается почти в конце. Сравни повтор всего файла с повтором отдельной части Multipart.",
      "Pārsūtīšana pārtrūkst tuvu beigām. Salīdzini visa faila atkārtošanu ar atsevišķas Multipart daļas atkārtojumu."
    ],
    "sections": [
      {
        "title": [
          "1 · Functional Requirements",
          "1 · Функциональные требования",
          "1 · Funkcionālās prasības"
        ],
        "text": [
          "Users upload, list and download private files; delete owned files and resume interrupted uploads. File sharing and version history are outside MVP. Restrict size and supported content according to product needs.",
          "Пользователи загружают, просматривают список, скачивают приватные файлы, удаляют свои и возобновляют загрузки. Шеринг и история версий вне MVP. Ограничивай размер и содержимое по требованиям.",
          "Lietotāji augšupielādē, uzskaita, lejupielādē privātus failus, dzēš savējos un atsāk pārtrauktu augšupielādi. Koplietošana un versiju vēsture ārpus MVP. Ierobežo izmēru un saturu pēc prasībām."
        ]
      },
      {
        "title": [
          "2 · Non-Functional Requirements",
          "2 · Нефункциональные требования",
          "2 · Nefunkcionālās prasības"
        ],
        "text": [
          "Specify durability, access isolation, upload completion time and recovery behavior. Never expose a private object by a guessed key. Distinguish an accepted upload session from a complete, verified file.",
          "Определи durability, изоляцию доступа, время загрузки и восстановление. Не выдавай приватный объект по угаданному ключу. Различай созданную upload session и завершённый проверенный файл.",
          "Nosaki durability, piekļuves izolāciju, augšupielādes pabeigšanas laiku un atkopšanu. Neizsniedz privātu objektu pēc uzminētas atslēgas. Nošķir izveidotu upload session no pabeigta pārbaudīta faila."
        ]
      },
      {
        "title": [
          "3 · Capacity Estimation",
          "3 · Оценка нагрузки",
          "3 · Slodzes novērtēšana"
        ],
        "text": [
          "100,000 uploads/day at 5 MB average add 500 GB/day, about 15 TB over 30 days before deletion, versions or redundancy. Average upload throughput is about 46 Mbit/s; a 10× peak needs roughly 463 Mbit/s before overhead. Downloads are a separate workload.",
          "100 000 загрузок/день по 5 МБ дают 500 ГБ/день, около 15 ТБ за 30 дней до удалений, версий и избыточности. Средний вход около 46 Мбит/с; пик 10× — около 463 Мбит/с без overhead. Скачивания оценивай отдельно.",
          "100 000 augšupielāžu dienā pa 5 MB dod 500 GB dienā, ap 15 TB 30 dienās pirms dzēšanas, versijām un redundances. Vidējā ieeja ap 46 Mbit/s; 10× maksimums ap 463 Mbit/s bez overhead. Lejupielādes vērtē atsevišķi."
        ]
      },
      {
        "title": [
          "4 · API & Data Model",
          "4 · API и модель данных",
          "4 · API un datu modelis"
        ],
        "text": [
          "POST /uploads creates a session and object key; upload parts via scoped URLs; POST /uploads/{id}/complete verifies parts and finalizes metadata. GET /files/{id} checks access before returning a download URL. File metadata holds owner, key, size, checksum and lifecycle state.",
          "POST /uploads создаёт session и object key; части загружаются по ограниченным URL; POST /uploads/{id}/complete проверяет части и завершает метаданные. GET /files/{id} проверяет доступ перед download URL. Метаданные: owner, key, size, checksum, state.",
          "POST /uploads izveido session un object key; daļas augšupielādē ar ierobežotām URL; POST /uploads/{id}/complete pārbauda daļas un pabeidz metadatus. GET /files/{id} pārbauda piekļuvi pirms download URL. Metadati: owner, key, size, checksum, state."
        ]
      },
      {
        "title": [
          "5 · High-Level Design",
          "5 · Высокоуровневая архитектура",
          "5 · Augsta līmeņa arhitektūra"
        ],
        "text": [
          "The API authenticates, stores metadata and issues short-lived upload credentials. Clients transfer bytes directly to object storage to avoid proxying every byte through the application. An optional asynchronous worker scans or transforms completed uploads before marking them available.",
          "API аутентифицирует, хранит метаданные и выдаёт короткоживущие upload credentials. Клиент передаёт байты прямо в Object Storage вместо проксирования через приложение. При необходимости асинхронный Worker проверяет или преобразует завершённые загрузки перед выдачей.",
          "API autentificē, glabā metadatus un izdod īslaicīgus upload credentials. Klients pārsūta baitus tieši Object Storage, ne caur lietotni. Vajadzības gadījumā asinhrons Worker pārbauda vai pārveido pabeigtu augšupielādi pirms pieejamības."
        ]
      },
      {
        "title": [
          "6 · Deep Dive",
          "6 · Детальная проработка",
          "6 · Padziļināta analīze"
        ],
        "text": [
          "Multipart Upload retries failed parts and completes with an ordered manifest. Track session ownership and completed part IDs. Verify the provider's checksum semantics; an ETag is not universally a content MD5. Handle duplicate complete calls, abandoned sessions and storage/metadata reconciliation.",
          "Multipart Upload повторяет неудачные части и завершается упорядоченным manifest. Храни владельца session и ID частей. Проверяй семантику checksum провайдера: ETag не всегда MD5 содержимого. Обрабатывай повтор complete, брошенные сессии и reconciliation storage/metadata.",
          "Multipart Upload atkārto neveiksmīgās daļas un pabeidz ar sakārtotu manifest. Glabā session īpašnieku un daļu ID. Pārbaudi checksum semantiku: ETag ne vienmēr ir satura MD5. Apstrādā atkārtotu complete, pamestas sesijas un storage/metadata reconciliation."
        ]
      },
      {
        "title": [
          "7 · Bottlenecks & Scaling",
          "7 · Узкие места и масштабирование",
          "7 · Ierobežojumi un mērogošana"
        ],
        "text": [
          "Monitor failed parts, completion rate, orphan objects, request/byte costs and metadata query latency. Clean abandoned multipart uploads. CDN can help reusable downloads, but private files need correct authorization and cache policy. Do not equate replication with deletion recovery.",
          "Следи за failed parts, completion rate, orphan objects, ценой запросов/байтов и задержкой метаданных. Очищай брошенные Multipart Upload. CDN помогает повторным скачиваниям, но приватные файлы требуют корректной авторизации и cache policy. Репликация не равна восстановлению удаления.",
          "Uzraugi failed parts, completion rate, orphan objects, pieprasījumu/baitu izmaksas un metadatu aizkavi. Tīri pamestas Multipart Upload. CDN palīdz atkārtotām lejupielādēm, bet privātiem failiem vajag pareizu autorizāciju un cache policy. Replikācija nav dzēšanas atkopšana."
        ]
      }
    ],
    "quizzes": [
      {
        "question": [
          "What does retrying just a failed part reduce?",
          "Что уменьшает повтор только неудачной части?",
          "Ko samazina tikai neveiksmīgās daļas atkārtošana?"
        ],
        "options": [
          [
            "Retransferred bytes",
            "Повторно передаваемые байты",
            "Atkārtoti pārsūtītie baiti"
          ],
          [
            "Required authorization",
            "Необходимую авторизацию",
            "Nepieciešamo autorizāciju"
          ]
        ],
        "correct": 0,
        "explanation": [
          "Successful parts can be reused.",
          "Успешные части можно использовать повторно.",
          "Veiksmīgās daļas var izmantot atkārtoti."
        ]
      },
      {
        "question": [
          "Can a guessed object key substitute for an access check?",
          "Заменяет ли угаданный ключ объекта проверку доступа?",
          "Vai uzminēta objekta atslēga aizstāj piekļuves pārbaudi?"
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
          "Access is a separate security decision.",
          "Доступ — отдельное решение безопасности.",
          "Piekļuve ir atsevišķs drošības lēmums."
        ]
      }
    ],
    "refs": [
      {
        "title": "Amazon S3 — Multipart upload overview",
        "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html"
      },
      {
        "title": "OWASP — Authorization",
        "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
      }
    ]
  },
  "messenger": {
    "title": "Messenger",
    "subtitle": [
      "Preserve conversation order across reconnects and duplicates.",
      "Сохраняй порядок переписки при reconnect и дубликатах.",
      "Saglabā sarunas secību pie reconnect un dublikātiem."
    ],
    "intro": [
      "Messages 1…4 arrive out of order or more than once. Compare a naive client with one that buffers missing sequence positions and deduplicates IDs.",
      "Сообщения 1…4 приходят не по порядку или повторно. Сравни наивный клиент с клиентом, буферизующим пропуски sequence и дедуплицирующим ID.",
      "Ziņojumi 1…4 pienāk ārpus secības vai atkārtoti. Salīdzini vienkāršu klientu ar klientu, kas buferē sequence iztrūkumus un deduplicē ID."
    ],
    "sections": [
      {
        "title": [
          "1 · Functional Requirements",
          "1 · Функциональные требования",
          "1 · Funkcionālās prasības"
        ],
        "text": [
          "Send text in a conversation, show recent history, deliver to online devices and synchronize after offline periods. Limit first release to direct and small-group messages; media, calls and encryption design need separate requirements.",
          "Отправлять текст в беседе, показывать историю, доставлять online и синхронизировать после offline. Первая версия — личные и малые группы; медиа, звонки и проектирование шифрования требуют отдельных требований.",
          "Sūtīt tekstu sarunā, rādīt vēsturi, piegādāt online un sinhronizēt pēc offline. Pirmais laidiens — tiešās un mazās grupu ziņas; mediji, zvani un šifrēšanas dizains prasa atsevišķas prasības."
        ]
      },
      {
        "title": [
          "2 · Non-Functional Requirements",
          "2 · Нефункциональные требования",
          "2 · Nefunkcionālās prasības"
        ],
        "text": [
          "Define message acceptance durability, per-conversation ordering, delivery/read receipt semantics, and target latency for connected devices. Distinguish server acceptance from recipient delivery. Enforce conversation membership on send and history.",
          "Определи durability принятого сообщения, порядок в пределах беседы, семантику delivery/read receipts и целевую задержку online. Разделяй принятие сервером и доставку получателю. Проверяй членство при отправке и чтении.",
          "Nosaki pieņemta ziņojuma durability, secību sarunā, delivery/read receipts semantiku un mērķa online aizkavi. Nošķir servera pieņemšanu no saņēmēja piegādes. Pārbaudi dalību sūtot un lasot."
        ]
      },
      {
        "title": [
          "3 · Capacity Estimation",
          "3 · Оценка нагрузки",
          "3 · Slodzes novērtēšana"
        ],
        "text": [
          "100,000 users × 40 messages/day = 4 million messages/day, about 46 writes/s average. At a 10× peak, 463 writes/s; delivery fan-out adds per-recipient work. At 1 kB logical record each, about 4 GB/day before copies and indexes. Concurrent sockets are a separate sizing input.",
          "100 000 пользователей × 40 сообщений/день = 4 млн, около 46 записей/с в среднем. Пик 10× — 463 записи/с; Fan-out добавляет работу по получателям. При 1 кБ на запись около 4 ГБ/день без копий и индексов. Сокеты оценивай отдельно.",
          "100 000 lietotāju × 40 ziņojumi dienā = 4 miljoni, ap 46 rakstīšanas/s vidēji. 10× maksimums — 463/s; Fan-out pievieno darbu uz saņēmēju. Pie 1 kB ieraksta ap 4 GB dienā bez kopijām un indeksiem. Savienojumus vērtē atsevišķi."
        ]
      },
      {
        "title": [
          "4 · API & Data Model",
          "4 · API и модель данных",
          "4 · API un datu modelis"
        ],
        "text": [
          "POST /conversations/{id}/messages accepts client_message_id and text; GET /conversations/{id}/messages?after=sequence supports resume. Store Message(conversation_id, sequence, sender, client_message_id, body, created_at), with uniqueness for per-conversation sequence and caller-scoped retry ID.",
          "POST /conversations/{id}/messages принимает client_message_id и текст; GET /conversations/{id}/messages?after=sequence — resume. Message(conversation_id, sequence, sender, client_message_id, body, created_at), уникальность sequence беседы и retry ID отправителя.",
          "POST /conversations/{id}/messages pieņem client_message_id un tekstu; GET /conversations/{id}/messages?after=sequence nodrošina resume. Message(conversation_id, sequence, sender, client_message_id, body, created_at), sarunas sequence un sūtītāja retry ID unikalitāte."
        ]
      },
      {
        "title": [
          "5 · High-Level Design",
          "5 · Высокоуровневая архитектура",
          "5 · Augsta līmeņa arhitektūra"
        ],
        "text": [
          "A message service commits the message and outbox event. Connection gateways deliver to connected members using WebSocket; offline devices use push as a hint and fetch missing durable messages on reconnect. Keep history independent of gateway memory.",
          "Message Service фиксирует сообщение и Outbox Event. Connection Gateway доставляет online участникам через WebSocket; offline получает push как сигнал и при reconnect читает недостающие сообщения из durable storage. История не зависит от памяти Gateway.",
          "Message Service fiksē ziņojumu un Outbox Event. Connection Gateway piegādā online dalībniekiem caur WebSocket; offline ierīce saņem push kā signālu un reconnect nolasa trūkstošos ziņojumus no noturīgas glabātuves. Vēsture nav atkarīga no Gateway atmiņas."
        ]
      },
      {
        "title": [
          "6 · Deep Dive",
          "6 · Детальная проработка",
          "6 · Padziļināta analīze"
        ],
        "text": [
          "Allocate order at a defined serialization point per conversation, not from independent client clocks. Duplicate delivery is normal; deduplicate stable message IDs. A client detecting sequence gaps can fetch missing messages and hold later messages if ordering is required. Handle missing/deleted sequence positions explicitly.",
          "Назначай порядок в определённой точке сериализации беседы, не по часам клиентов. Повторная доставка нормальна; дедуплицируй стабильные ID. При пропуске sequence клиент может запросить недостающие и удержать поздние, если нужен порядок. Явно обрабатывай удалённые/отсутствующие позиции.",
          "Piešķir secību noteiktā sarunas serializācijas punktā, ne pēc neatkarīgiem klienta pulksteņiem. Atkārtota piegāde ir normāla; deduplicē stabilus ID. Konstatējot sequence iztrūkumu, klients var pieprasīt trūkstošos un aizturēt vēlākos, ja vajag secību. Skaidri apstrādā dzēstas/trūkstošas pozīcijas."
        ]
      },
      {
        "title": [
          "7 · Bottlenecks & Scaling",
          "7 · Узкие места и масштабирование",
          "7 · Ierobežojumi un mērogošana"
        ],
        "text": [
          "Partition message storage by conversation if needed; a huge group may remain a hot partition. Scale gateways by connection memory and bandwidth, monitor reconnects, oldest undelivered message and history latency. Handle a gateway crash without losing committed messages.",
          "При необходимости partition хранения по conversation; огромная группа может стать горячим partition. Масштабируй Gateway по памяти соединений и трафику, следи за reconnect, возрастом недоставленного сообщения и задержкой истории. Отказ Gateway не должен терять committed messages.",
          "Ja vajag, partition glabātuvi pēc conversation; milzīga grupa var būt karsts partition. Mērogo Gateway pēc savienojumu atmiņas un datplūsmas, uzraugi reconnect, vecākā nepiegādātā ziņojuma vecumu un vēstures aizkavi. Gateway atteice nedrīkst zaudēt committed messages."
        ]
      }
    ],
    "quizzes": [
      {
        "question": [
          "Are recipient delivery and durable server acceptance identical?",
          "Одинаковы ли доставка получателю и durable принятие сервером?",
          "Vai saņēmēja piegāde un noturīga servera pieņemšana ir viens un tas pats?"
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
          "A message can be stored while the recipient is offline.",
          "Сообщение может храниться, пока получатель offline.",
          "Ziņojums var būt saglabāts, kamēr saņēmējs offline."
        ]
      },
      {
        "question": [
          "What helps resume after reconnect?",
          "Что помогает восстановиться после reconnect?",
          "Kas palīdz atsākt darbu pēc reconnect?"
        ],
        "options": [
          [
            "Durable sequence cursor and history",
            "Durable sequence cursor и история",
            "Noturīgs sequence cursor un vēsture"
          ],
          [
            "Only the lost socket",
            "Только потерянный сокет",
            "Tikai zaudētais socket"
          ]
        ],
        "correct": 0,
        "explanation": [
          "The client can fetch messages newer than its position.",
          "Клиент получает сообщения после своей позиции.",
          "Klients var saņemt ziņojumus pēc savas pozīcijas."
        ]
      }
    ],
    "refs": [
      {
        "title": "RFC 6455 — WebSocket",
        "url": "https://www.rfc-editor.org/rfc/rfc6455.html"
      },
      {
        "title": "RabbitMQ — Reliability",
        "url": "https://www.rabbitmq.com/docs/reliability"
      }
    ]
  },
  "news-feed": {
    "title": "News Feed",
    "subtitle": [
      "Compare precomputed feeds with fan-out on read.",
      "Сравни предварительно собранные ленты и Fan-out on Read.",
      "Salīdzini iepriekš izveidotas plūsmas un Fan-out on Read."
    ],
    "intro": [
      "One author gains more followers. Observe the daily reference writes for push-based feed construction versus author fetches at read time.",
      "У автора растёт число подписчиков. Наблюдай число записей ссылок в push-ленты и чтений автора при запросе ленты.",
      "Vienam autoram aug sekotāju skaits. Vēro atsauču ierakstus push plūsmās un autora lasījumus plūsmas pieprasījumā."
    ],
    "sections": [
      {
        "title": [
          "1 · Functional Requirements",
          "1 · Функциональные требования",
          "1 · Funkcionālās prasības"
        ],
        "text": [
          "Publish posts, follow authors and read a paginated home feed. Show recently relevant posts; define deletion and privacy behavior. Start with reverse chronological order rather than a learned ranking system.",
          "Публиковать посты, подписываться на авторов, читать paginated home feed. Показывать свежие релевантные записи; определить удаление и приватность. Начать с обратной хронологии, не ML-ranking.",
          "Publicēt ierakstus, sekot autoriem un lasīt paginated home feed. Rādīt nesenus atbilstošus ierakstus; nosaki dzēšanas un privātuma uzvedību. Sāc ar apgrieztu hronoloģiju, ne ML-ranking."
        ]
      },
      {
        "title": [
          "2 · Non-Functional Requirements",
          "2 · Нефункциональные требования",
          "2 · Nefunkcionālās prasības"
        ],
        "text": [
          "Choose latency and freshness targets; eventual feed inclusion may be acceptable, but blocked/private/deleted posts must not leak. Define ordering and pagination stability. Hot authors should not prevent ordinary users from receiving posts.",
          "Задай цели задержки и свежести; eventual включение допустимо, но заблокированные, приватные и удалённые записи не должны утекать. Определи порядок и стабильность пагинации. Горячий автор не должен блокировать обычных.",
          "Nosaki aizkaves un svaiguma mērķus; eventual iekļaušana var būt pieņemama, bet bloķēti, privāti un dzēsti ieraksti nedrīkst noplūst. Nosaki secību un lapošanas stabilitāti. Karsts autors nedrīkst bloķēt parastos."
        ]
      },
      {
        "title": [
          "3 · Capacity Estimation",
          "3 · Оценка нагрузки",
          "3 · Slodzes novērtēšana"
        ],
        "text": [
          "100,000 DAU × 10 feed loads/day = 1 million feed requests/day, about 11.6/s average. 10,000 daily posts × 200 followers = 2 million potential fan-out inserts/day; a single million-follower post can dominate peaks. Model skew, not only average followers.",
          "100 000 DAU × 10 загрузок ленты = 1 млн/день, около 11,6/с. 10 000 постов/день × 200 подписчиков = 2 млн потенциальных Fan-out вставок/день; один пост миллионника определяет пик. Учитывай skew, не только среднее.",
          "100 000 DAU × 10 plūsmas ielādes = 1 miljons dienā, ap 11,6/s. 10 000 ierakstu dienā × 200 sekotāji = 2 miljoni iespējamu Fan-out ievietojumu; viens miljona sekotāju ieraksts var dominēt maksimumā. Ņem vērā skew, ne tikai vidējo."
        ]
      },
      {
        "title": [
          "4 · API & Data Model",
          "4 · API и модель данных",
          "4 · API un datu modelis"
        ],
        "text": [
          "POST /posts creates a post. PUT /following/{author_id} follows an author. GET /feed?cursor=... returns stable ordered items. Store Post(id, author_id, created_at, visibility), Follow(follower_id, author_id) and optional FeedEntry(user_id, sort_key, post_id).",
          "POST /posts создаёт пост. PUT /following/{author_id} — подписка. GET /feed?cursor=... возвращает стабильно упорядоченные элементы. Post(id, author_id, created_at, visibility), Follow(follower_id, author_id), опциональный FeedEntry(user_id, sort_key, post_id).",
          "POST /posts izveido ierakstu. PUT /following/{author_id} — sekošana. GET /feed?cursor=... atgriež stabili sakārtotus elementus. Post(id, author_id, created_at, visibility), Follow(follower_id, author_id), izvēles FeedEntry(user_id, sort_key, post_id)."
        ]
      },
      {
        "title": [
          "5 · High-Level Design",
          "5 · Высокоуровневая архитектура",
          "5 · Augsta līmeņa arhitektūra"
        ],
        "text": [
          "Start by querying followed authors' recent posts and merging by timestamp plus ID. If this becomes expensive, asynchronously insert post references into follower feeds. Fetch post content from its source; use cache/CDN for appropriate public media.",
          "Начни с запроса свежих постов подписок и merge по времени + ID. Если дорого, асинхронно вставляй ссылки в ленты подписчиков. Контент поста загружай из источника; подходящие публичные медиа через cache/CDN.",
          "Sāc ar sekoto autoru neseno ierakstu vaicājumu un merge pēc laika + ID. Ja dārgi, asinhroni ievieto atsauces sekotāju plūsmās. Ieraksta saturu ielādē no avota; piemērotus publiskus medijus caur cache/CDN."
        ]
      },
      {
        "title": [
          "6 · Deep Dive",
          "6 · Детальная проработка",
          "6 · Padziļināta analīze"
        ],
        "text": [
          "Fan-out on Write moves work to publication; Fan-out on Read moves it to feed retrieval. For a celebrity, pushing a million references may be wasteful if few followers open the feed. A hybrid can pull high-fan-out authors and merge with precomputed entries. Recheck visibility at read time; use bounded cursors and deduplicated IDs.",
          "Fan-out on Write переносит работу на публикацию, Fan-out on Read — на чтение. Для знаменитости миллион вставок может быть расточительным, если мало активных читателей. Hybrid подтягивает high-fan-out авторов и объединяет с предварительными entries. Повторно проверяй visibility при чтении, ограничивай cursor и дедуплицируй ID.",
          "Fan-out on Write pārceļ darbu uz publicēšanu, Fan-out on Read — uz lasīšanu. Slavenībai miljons atsauču var būt izšķērdība, ja maz aktīvu lasītāju. Hybrid ielādē high-fan-out autorus un apvieno ar iepriekšējiem entries. Lasot pārbaudi visibility, ierobežo cursor un deduplicē ID."
        ]
      },
      {
        "title": [
          "7 · Bottlenecks & Scaling",
          "7 · Узкие места и масштабирование",
          "7 · Ierobežojumi un mērogošana"
        ],
        "text": [
          "Measure feed latency, fan-out lag, hot users, storage growth and cache misses. Limit materialized feed length and rebuild from source when required. Partition feed entries by recipient; isolate heavy authors and prioritize bounded background work.",
          "Измеряй задержку ленты, Fan-out Lag, горячих пользователей, рост хранения и промахи. Ограничивай длину materialized feed и восстанавливай из источника при необходимости. Partition по получателю, изолируй тяжёлых авторов и ограничивай фоновую работу.",
          "Mēri plūsmas aizkavi, Fan-out Lag, karstus lietotājus, glabāšanas pieaugumu un cache miss. Ierobežo materialized feed garumu un pēc vajadzības atjauno no avota. Partition pēc saņēmēja, izolē smagus autorus un ierobežo fona darbu."
        ]
      }
    ],
    "quizzes": [
      {
        "question": [
          "Which strategy creates follower feed references when an author publishes?",
          "Какая стратегия создаёт ссылки в лентах подписчиков при публикации?",
          "Kura stratēģija izveido atsauces sekotāju plūsmās publicēšanas laikā?"
        ],
        "options": [
          [
            "Fan-out on Write",
            "Fan-out on Write",
            "Fan-out on Write"
          ],
          [
            "Fan-out on Read",
            "Fan-out on Read",
            "Fan-out on Read"
          ]
        ],
        "correct": 0,
        "explanation": [
          "Write-side materialization moves work to publication.",
          "Материализация на записи переносит работу на публикацию.",
          "Write-side materializācija pārceļ darbu uz publicēšanu."
        ]
      },
      {
        "question": [
          "Does a cached feed reference grant permanent permission to view a private post?",
          "Даёт ли сохранённая ссылка в ленте вечное разрешение читать приватный пост?",
          "Vai saglabāta plūsmas atsauce piešķir pastāvīgu atļauju lasīt privātu ierakstu?"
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
          "Authorization must respect current visibility.",
          "Авторизация учитывает текущую видимость.",
          "Autorizācijai jāievēro pašreizējā redzamība."
        ]
      }
    ],
    "refs": [
      {
        "title": "Redis — Sorted sets",
        "url": "https://redis.io/docs/latest/develop/data-types/sorted-sets/"
      },
      {
        "title": "OWASP — Authorization",
        "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
      }
    ]
  },
  "ride-hailing": {
    "title": "Ride-hailing Service",
    "subtitle": [
      "Find nearby drivers and prevent double assignment.",
      "Находи ближайших водителей и предотвращай двойное назначение.",
      "Atrodi tuvākos vadītājus un novērs dubultu piešķiršanu."
    ],
    "intro": [
      "Two riders simultaneously request a car from the same nearby pool. Compare independent candidate reads with atomic reservation on a synthetic map.",
      "Два пассажира одновременно запрашивают машину из одного пула ближайших водителей. Сравни независимый поиск и атомарную резервацию на условной карте.",
      "Divi pasažieri vienlaikus pieprasa auto no viena tuvāko vadītāju kopuma. Salīdzini neatkarīgu meklēšanu un atomāru rezervēšanu sintētiskā kartē."
    ],
    "sections": [
      {
        "title": [
          "1 · Functional Requirements",
          "1 · Функциональные требования",
          "1 · Funkcionālās prasības"
        ],
        "text": [
          "Drivers update location and availability. Riders request a trip; the system proposes a nearby available driver and tracks acceptance or cancellation. Routing, pricing and payment may be separate services; focus here on matching.",
          "Водитель обновляет координаты и доступность. Пассажир заказывает поездку; система предлагает ближайшего свободного водителя и отслеживает принятие или отмену. Routing, pricing и payment могут быть отдельными; здесь фокус на matching.",
          "Vadītāji atjaunina atrašanās vietu un pieejamību. Pasažieris pieprasa braucienu; sistēma piedāvā tuvāko brīvo vadītāju un seko pieņemšanai vai atcelšanai. Routing, pricing un payment var būt atsevišķi; šeit fokuss uz matching."
        ]
      },
      {
        "title": [
          "2 · Non-Functional Requirements",
          "2 · Нефункциональные требования",
          "2 · Nefunkcionālās prasības"
        ],
        "text": [
          "Location can be slightly stale, but an active driver cannot be assigned to two incompatible trips. Define location age, matching latency and reservation timeout. Authorize location access and minimize sensitive location retention.",
          "Координаты могут немного устаревать, но активного водителя нельзя назначить двум несовместимым поездкам. Определи возраст координат, задержку matching и таймаут резервации. Авторизуй доступ к местоположению и минимизируй retention.",
          "Atrašanās vieta var būt nedaudz novecojusi, bet aktīvu vadītāju nedrīkst piešķirt diviem nesaderīgiem braucieniem. Nosaki koordinātu vecumu, matching aizkavi un rezervēšanas taimautu. Autorizē atrašanās vietas piekļuvi un minimizē retention."
        ]
      },
      {
        "title": [
          "3 · Capacity Estimation",
          "3 · Оценка нагрузки",
          "3 · Slodzes novērtēšana"
        ],
        "text": [
          "50,000 online drivers updating every 5 s generate 10,000 location writes/s before retries. 100,000 ride requests/day average 1.16/s, but local peaks dominate. Each match may inspect multiple candidates and retry on reservation conflicts.",
          "50 000 online водителей с обновлением каждые 5 с — 10 000 записей координат/с без повторов. 100 000 заказов/день — 1,16/с в среднем, но важны локальные пики. Каждый match проверяет несколько кандидатов и повторяется при конфликте.",
          "50 000 online vadītāju ar atjauninājumu ik 5 s — 10 000 koordinātu ierakstu/s bez atkārtojumiem. 100 000 braucienu dienā vidēji 1,16/s, bet dominē lokāli maksimumi. Katrs match pārbauda vairākus kandidātus un atkārto konfliktā."
        ]
      },
      {
        "title": [
          "4 · API & Data Model",
          "4 · API и модель данных",
          "4 · API un datu modelis"
        ],
        "text": [
          "PUT /drivers/me/location accepts timestamp and coordinates; POST /rides creates a caller-scoped ride request; POST /rides/{id}/accept validates reservation. Store DriverState(driver_id, location, updated_at, availability, version) and Ride(id, rider_id, driver_id, state).",
          "PUT /drivers/me/location принимает timestamp и координаты; POST /rides создаёт заказ с idempotency scope клиента; POST /rides/{id}/accept проверяет резервацию. DriverState(driver_id, location, updated_at, availability, version) и Ride(id, rider_id, driver_id, state).",
          "PUT /drivers/me/location pieņem timestamp un koordinātas; POST /rides izveido pasūtījumu klienta idempotency scope; POST /rides/{id}/accept pārbauda rezervāciju. DriverState(driver_id, location, updated_at, availability, version) un Ride(id, rider_id, driver_id, state)."
        ]
      },
      {
        "title": [
          "5 · High-Level Design",
          "5 · Высокоуровневая архитектура",
          "5 · Augsta līmeņa arhitektūra"
        ],
        "text": [
          "Location service updates a geospatial index. Matching queries available nearby candidates, checks recent state, and attempts reservation against the authoritative store. Notifications reach the driver; expiry releases a still-pending reservation using its identity/version.",
          "Location Service обновляет геоиндекс. Matching ищет доступных рядом, проверяет свежесть и пытается резервировать в авторитетном store. Уведомления доставляют предложение; expiry освобождает всё ещё pending-резервацию по её ID/version.",
          "Location Service atjaunina ģeotelpisku indeksu. Matching meklē tuvus pieejamus kandidātus, pārbauda svaigumu un mēģina rezervēt autoritatīvā store. Paziņojumi piegādā piedāvājumu; expiry atbrīvo vēl pending rezervāciju pēc ID/version."
        ]
      },
      {
        "title": [
          "6 · Deep Dive",
          "6 · Детальная проработка",
          "6 · Padziļināta analīze"
        ],
        "text": [
          "A candidate search is not an assignment. Use a transaction or compare-and-set on availability/version to ensure one winner, then try another candidate after conflict. Geohash/H3 can narrow search but nearby points may cross cell boundaries; include adjacent cells and calculate actual distance or travel time.",
          "Поиск кандидата — не назначение. Используй транзакцию или Compare-and-set по availability/version для одного победителя, после конфликта пробуй другого. Geohash/H3 сужают поиск, но близкие точки могут лежать в соседних ячейках; включай их и считай расстояние или время поездки.",
          "Kandidāta meklēšana nav piešķiršana. Lieto transakciju vai Compare-and-set pēc availability/version vienam uzvarētājam; konfliktā mēģini citu. Geohash/H3 sašaurina meklēšanu, bet tuvi punkti var būt blakus šūnās; iekļauj tās un aprēķini attālumu vai braukšanas laiku."
        ]
      },
      {
        "title": [
          "7 · Bottlenecks & Scaling",
          "7 · Узкие места и масштабирование",
          "7 · Ierobežojumi un mērogošana"
        ],
        "text": [
          "Partition location updates geographically if necessary; handle boundary moves and hot downtown cells. Measure stale positions, contention, unmatched requests and matching latency. Expiring locks without fencing can allow stale actors to act; validate state transitions at the source.",
          "При необходимости partition обновления по географии; учитывай пересечение границ и горячие городские ячейки. Измеряй устаревшие координаты, contention, неназначенные заказы и задержку. Expiring Lock без fencing может пропустить устаревшего исполнителя; проверяй переходы state у источника.",
          "Ja vajag, partition atjauninājumus pēc ģeogrāfijas; ņem vērā robežu šķērsošanu un karstas pilsētas šūnas. Mēri novecojušas koordinātas, contention, nepiešķirtus pieprasījumus un aizkavi. Expiring Lock bez fencing var ļaut novecojušam izpildītājam rīkoties; pārbaudi state pārejas avotā."
        ]
      }
    ],
    "quizzes": [
      {
        "question": [
          "Does finding a free driver guarantee that the driver is still free at assignment time?",
          "Гарантирует ли поиск свободного водителя, что он свободен в момент назначения?",
          "Vai brīva vadītāja atrašana garantē, ka tas vēl ir brīvs piešķiršanas brīdī?"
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
          "Another request may reserve the same driver first.",
          "Другой запрос может резервировать водителя раньше.",
          "Cits pieprasījums var rezervēt vadītāju agrāk."
        ]
      },
      {
        "question": [
          "What ensures one winner for a contested driver?",
          "Что обеспечивает одного победителя при конфликте за водителя?",
          "Kas nodrošina vienu uzvarētāju konfliktā par vadītāju?"
        ],
        "options": [
          [
            "Atomic state transition",
            "Атомарный переход состояния",
            "Atomāra stāvokļa pāreja"
          ],
          [
            "A longer search radius only",
            "Только больший радиус",
            "Tikai lielāks rādiuss"
          ]
        ],
        "correct": 0,
        "explanation": [
          "Candidate discovery and reservation are separate.",
          "Поиск кандидата и резервация различаются.",
          "Kandidāta meklēšana un rezervēšana atšķiras."
        ]
      }
    ],
    "refs": [
      {
        "title": "Redis — Geospatial data type",
        "url": "https://redis.io/docs/latest/develop/data-types/geospatial/"
      },
      {
        "title": "PostgreSQL — Transaction isolation",
        "url": "https://www.postgresql.org/docs/current/transaction-iso.html"
      }
    ]
  },
  "payment-system": {
    "title": "Payment System",
    "subtitle": [
      "Maintain financial invariants across retries.",
      "Сохраняй финансовые инварианты при повторах.",
      "Saglabā finanšu invariantus atkārtojumu laikā."
    ],
    "intro": [
      "The same internal transfer is submitted repeatedly after responses are lost. Inspect payer and recipient balances and the ledger changes; compare atomic idempotency with repeated application.",
      "Один внутренний перевод приходит повторно после потери ответов. Проверь остатки плательщика и получателя, изменения ledger; сравни атомарную идемпотентность с повторным применением.",
      "Viens iekšējs pārskaitījums pienāk atkārtoti pēc pazudušām atbildēm. Pārbaudi maksātāja un saņēmēja atlikumus un ledger izmaiņas; salīdzini atomāru idempotenci ar atkārtotu piemērošanu."
    ],
    "sections": [
      {
        "title": [
          "1 · Functional Requirements",
          "1 · Функциональные требования",
          "1 · Funkcionālās prasības"
        ],
        "text": [
          "Create an internal transfer, check its status, prevent overspending and expose transaction history. The teaching case covers one currency and internal ledger only; card authorization, clearing, settlement and chargebacks are separate workflows.",
          "Создать внутренний перевод, проверить статус, предотвратить превышение остатка, показать историю. Учебный кейс — одна валюта и внутренний ledger; карточная авторизация, clearing, settlement и chargebacks отдельны.",
          "Izveidot iekšēju pārskaitījumu, pārbaudīt statusu, novērst atlikuma pārtēriņu un rādīt vēsturi. Mācību piemērs — viena valūta un iekšējs ledger; karšu autorizācija, clearing, settlement un chargebacks ir atsevišķi."
        ]
      },
      {
        "title": [
          "2 · Non-Functional Requirements",
          "2 · Нефункциональные требования",
          "2 · Nefunkcionālās prasības"
        ],
        "text": [
          "Never create or lose funds through a transfer; preserve balanced entries and prevent unauthorized spending. Prioritize correctness of committed money movement over accepting uncertain writes. Define durability, audit retention, recovery and reconciliation requirements.",
          "Не создавать и не терять средства при переводе; сохранять сбалансированные проводки и предотвращать неавторизованные списания. Корректность committed movement важнее принятия неопределённых записей. Определи durability, retention аудита, recovery и reconciliation.",
          "Pārskaitījumā neradīt un nezaudēt līdzekļus; saglabāt sabalansētus ierakstus un novērst neatļautus maksājumus. Committed movement korektība svarīgāka par nenoteiktu ierakstu pieņemšanu. Nosaki durability, audita retention, recovery un reconciliation."
        ]
      },
      {
        "title": [
          "3 · Capacity Estimation",
          "3 · Оценка нагрузки",
          "3 · Slodzes novērtēšana"
        ],
        "text": [
          "One million transfers/day average 11.6/s, at 20× peak about 232/s. Two ledger entries per successful transfer yield two million entries/day. At 300 bytes/entry about 600 MB/day raw, before indexes, metadata, copies and audit. Contention on popular accounts can dominate throughput.",
          "Миллион переводов/день — 11,6/с в среднем, пик 20× около 232/с. Две проводки успешного перевода — 2 млн записей/день. При 300 байтах около 600 МБ/день без индексов, метаданных, копий и аудита. Contention популярных счетов определяет пропускную способность.",
          "Miljons pārskaitījumu dienā vidēji 11,6/s, 20× maksimums ap 232/s. Divi veiksmīga pārskaitījuma ieraksti dod divus miljonus dienā. Pie 300 baitiem ap 600 MB dienā bez indeksiem, metadatiem, kopijām un audita. Populāru kontu contention var dominēt."
        ]
      },
      {
        "title": [
          "4 · API & Data Model",
          "4 · API и модель данных",
          "4 · API un datu modelis"
        ],
        "text": [
          "POST /transfers accepts scoped idempotency key, payer, recipient, currency and integer minor-unit amount. GET /transfers/{id} returns status. Store Transfer(id, key, request_hash, state), Account(id, currency), LedgerEntry(transfer_id, account_id, signed_amount, currency), with audited state transitions.",
          "POST /transfers принимает scoped idempotency key, payer, recipient, currency и целую сумму в minor units. GET /transfers/{id} — статус. Transfer(id, key, request_hash, state), Account(id, currency), LedgerEntry(transfer_id, account_id, signed_amount, currency), аудит переходов.",
          "POST /transfers pieņem scoped idempotency key, payer, recipient, currency un veselu minor-unit summu. GET /transfers/{id} — statuss. Transfer(id, key, request_hash, state), Account(id, currency), LedgerEntry(transfer_id, account_id, signed_amount, currency), pāreju audits."
        ]
      },
      {
        "title": [
          "5 · High-Level Design",
          "5 · Высокоуровневая архитектура",
          "5 · Augsta līmeņa arhitektūra"
        ],
        "text": [
          "Start with a service and transactional relational database. In one transaction check the caller and balance, reserve the unique request key, append equal and opposite entries, update any materialized balance and commit result. Publish notifications through an outbox after commit.",
          "Начни с сервиса и транзакционной SQL БД. Одной транзакцией проверь вызывающего и остаток, зарезервируй уникальный ключ запроса, добавь равные противоположные проводки, обнови materialized balance и зафиксируй результат. Уведомления публикуй через Outbox после commit.",
          "Sāc ar servisu un transakcionālu SQL DB. Vienā transakcijā pārbaudi izsaucēju un atlikumu, rezervē unikālo pieprasījuma atslēgu, pievieno vienādus pretējus ierakstus, atjaunina materialized balance un fiksē rezultātu. Paziņojumus publicē caur Outbox pēc commit."
        ]
      },
      {
        "title": [
          "6 · Deep Dive",
          "6 · Детальная проработка",
          "6 · Padziļināta analīze"
        ],
        "text": [
          "For concurrent spending, use appropriate locking, conditional updates or serializable transactions with safe retries. A reused key with changed payload must not silently apply a different transfer. For an internal transfer the signed changes sum to zero. Corrections use compensating entries, not destructive ledger edits.",
          "При конкурентных списаниях используй подходящие locks, conditional updates или Serializable с безопасным retry. Повтор ключа с изменённым payload не должен незаметно проводить другой перевод. Для внутреннего перевода сумма signed changes равна нулю. Исправления — компенсирующие проводки, не разрушительное изменение ledger.",
          "Vienlaicīgai tērēšanai lieto piemērotus locks, conditional updates vai Serializable ar drošu retry. Atkārtota atslēga ar mainītu payload nedrīkst klusi piemērot citu pārskaitījumu. Iekšēja pārskaitījuma signed changes summa ir nulle. Labojumi ar kompensējošiem ierakstiem, ne destruktīvu ledger rediģēšanu."
        ]
      },
      {
        "title": [
          "7 · Bottlenecks & Scaling",
          "7 · Узкие места и масштабирование",
          "7 · Ierobežojumi un mērogošana"
        ],
        "text": [
          "Measure lock waits, deadlocks, duplicate keys and reconciliation discrepancies. Preserve read-after-write for status and balances; asynchronous replicas may be stale. Do not shard money movement until cross-account invariants and recovery are addressed. External processors need independent idempotency and reconciliation; local atomicity does not span remote systems.",
          "Измеряй ожидания locks, deadlock, duplicate keys и расхождения reconciliation. Сохраняй Read-after-write для статуса и баланса; async replica может отставать. Не шардируй движение денег без решения cross-account инвариантов и recovery. Внешним процессорам нужны собственная идемпотентность и reconciliation; локальная атомарность не охватывает удалённые системы.",
          "Mēri locks gaidīšanu, deadlock, duplicate keys un reconciliation neatbilstības. Saglabā Read-after-write statusam un atlikumam; async replica var atpalikt. Nesadala naudas kustību shardos pirms cross-account invariantu un recovery risināšanas. Ārējiem procesoriem vajag savu idempotenci un reconciliation; lokāla atomiskuma robeža neaptver attālas sistēmas."
        ]
      }
    ],
    "quizzes": [
      {
        "question": [
          "The transfer response is lost after commit. What should the same idempotency key return?",
          "Ответ перевода потерян после commit. Что должен вернуть тот же idempotency key?",
          "Pārskaitījuma atbilde pazūd pēc commit. Ko jāatgriež tai pašai idempotency key?"
        ],
        "options": [
          [
            "The recorded result",
            "Сохранённый результат",
            "Saglabātais rezultāts"
          ],
          [
            "A second debit automatically",
            "Автоматическое второе списание",
            "Automātisks otrs debets"
          ]
        ],
        "correct": 0,
        "explanation": [
          "Retries represent the same logical operation.",
          "Повторы представляют одну логическую операцию.",
          "Atkārtojumi pārstāv vienu loģisku darbību."
        ]
      },
      {
        "question": [
          "For this internal transfer with no fee, what is the sum of signed ledger changes?",
          "Какова сумма signed ledger changes для внутреннего перевода без комиссии?",
          "Kāda ir signed ledger changes summa iekšējam pārskaitījumam bez komisijas?"
        ],
        "options": [
          [
            "Zero",
            "Ноль",
            "Nulle"
          ],
          [
            "The transfer amount",
            "Сумма перевода",
            "Pārskaitījuma summa"
          ]
        ],
        "correct": 0,
        "explanation": [
          "Equal debit and credit changes conserve funds.",
          "Равные списание и зачисление сохраняют средства.",
          "Vienādas debeta un kredīta izmaiņas saglabā līdzekļus."
        ]
      }
    ],
    "refs": [
      {
        "title": "Stripe — Idempotent requests",
        "url": "https://docs.stripe.com/api/idempotent_requests"
      },
      {
        "title": "PostgreSQL — Transaction isolation",
        "url": "https://www.postgresql.org/docs/current/transaction-iso.html"
      }
    ]
  }
}
