FROM php:8.2-apache

# 1. Install system dependencies & PHP extensions (SQLite, Zip, GD, etc.)
RUN apt-get update && apt-get install -y \
    git \
    unzip \
    libzip-dev \
    libpng-dev \
    libsqlite3-dev \
    && docker-php-ext-install pdo_mysql zip gd \
    && a2enmod rewrite

# 2. Set Apache Document Root to Laravel's public folder
ENV APACHE_DOCUMENT_ROOT /var/www/html/public
RUN sed -ri -e 's!/var/www/html!${APACHE_DOCUMENT_ROOT}!g' /etc/apache2/sites-available/*.conf
RUN sed -ri -e 's!/var/www/!${APACHE_DOCUMENT_ROOT}!g' /etc/apache2/apache2.conf /etc/apache2/conf-available/*.conf

# 3. Install Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# 4. Copy project files
WORKDIR /var/www/html
COPY . .

# 5. Run Composer Install
RUN composer install --no-dev --optimize-autoloader

# 6. Initialize SQLite database & Set folder permissions
RUN mkdir -p database \
    && touch database/database.sqlite \
    && chown -R www-data:www-data /var/www/html/storage /var/www/html/bootstrap/cache /var/www/html/database

# 7. Expose Port 80
EXPOSE 80

# Make startup script executable
RUN chmod +x /var/www/html/start.sh

# 8. Start via start.sh script
CMD ["/var/www/html/start.sh"]
