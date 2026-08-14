#!/bin/sh

# Jalankan migrasi database SQLite & seed akun demo saat container start
php artisan migrate --force --seed

# Mulai web server Apache bawaan
exec apache2-foreground
