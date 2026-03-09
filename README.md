# Laravel React Video Share Demo

Aplikasi untuk manajemen video dan customer untuk dapat melihat video melakukan request akses video yang diberikan.

## Quick Demo

![](quick_demo.gif?raw=true)

## Requirements

- PHP 8.4 or latest
- Node 22+ or latest

## How to run

prepare env

```bash
cp .env.example .env # configure app for laravel
touch database/database.sqlite # if you use .env.example with default sqlite database
composer install
npm install
```

use php server

```bash
php artisan migrate --seed # create table for db and seed data
php artisan key:gen
php artisan ser #keep run to dev
```

compile asset

```bash
npm run dev # compiling asset for development # keep run for dev
```

```bash
npm run build # compiling asset for prod / no changes
```

<hr/>

easy way

```bash
docker compose up -d
```

## Deploy ( go to production )

### method 1 - compile assets

```bash
npm run build
```

after build the assets you can manually compress you application to deploy on web hosting / vps
