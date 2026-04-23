# Load Balancing Demo

В этой папке реализована тестовая система балансировки нагрузки для веб-приложения.

## Что есть

- два backend-сервера на Node.js:
  - `http://localhost:3001` — backend-1
  - `http://localhost:3002` — backend-2
- Nginx балансировщик на `http://localhost:8080`
- HAProxy балансировщик на `http://localhost:8081`

## Запуск

1. Установить зависимости:

```bash
cd lb-demo
npm install
```

2. Запустить оба backend-сервера:

```bash
npm run start:server1
# в другом терминале
npm run start:server2
```

3. Открыть тестовый запрос к backend напрямую:

```bash
curl http://127.0.0.1:3001/
curl http://127.0.0.1:3002/
```

## Nginx

Файл конфигурации: `nginx.conf`.

Запуск Nginx с этим конфигом (если установлен):

```bash
nginx -c $(pwd)/nginx.conf
```

Проверка через балансировщик:

```bash
curl http://127.0.0.1:8080/
```

### Настройки отказоустойчивости

В `nginx.conf` настроено:

- `max_fails=3`
- `fail_timeout=10s`

Это значит, что сервер будет считаться временно недоступным после трёх неудачных попыток в течение 10 секунд.

## HAProxy

Файл конфигурации: `haproxy.cfg`.

Запуск HAProxy (если установлен):

```bash
haproxy -f $(pwd)/haproxy.cfg
```

Проверка через HAProxy:

```bash
curl http://127.0.0.1:8081/
```

### Настройки отказоустойчивости

В `haproxy.cfg` настроено:

- `check` для health check
- `fall 3` — сервер считается упавшим после 3 неудачных проверок
- `rise 2` — сервер считается восстановленным после 2 удачных проверок

## Тестирование распределения запросов

Запустить несколько запросов к балансировщику:

```bash
for i in {1..10}; do curl -s http://127.0.0.1:8080/ | jq .; done
```

или для HAProxy:

```bash
for i in {1..10}; do curl -s http://127.0.0.1:8081/ | jq .; done
```

Ответы будут идти попеременно от backend-1 и backend-2.
