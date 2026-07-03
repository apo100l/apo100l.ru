# Локальное окружение под TimeWeb: Apache + PHP 7.3.
FROM php:7.3-apache

# Модули, которые использует .htaccess (заголовки, кэш) и типовой роутинг.
RUN a2enmod headers expires rewrite

# Web root проекта — public_html (как на хостинге).
ENV APACHE_DOCUMENT_ROOT=/var/www/html/public_html

COPY docker/apache/vhost.conf /etc/apache2/sites-available/000-default.conf

WORKDIR /var/www/html

# Код монтируется томами из docker-compose для live-редактирования,
# но COPY оставляет рабочий образ самодостаточным.
COPY . /var/www/html
