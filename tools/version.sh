#!/bin/sh
# Додає до адрес js і css у HTML-файлах номер версії (?v=…), щоб браузер не брав старі файли з пам'яті.
# Номер – відбиток вмісту js, css і data. Запуск з папки сайту перед комітом: sh tools/version.sh
set -e
v=$(cat css/*.css js/*.js data/*.json | tr -d '\r' | git hash-object --stdin | cut -c1-8)
perl -i -pe 's{((?:src|href)="(?:js|css)/[\w.-]+\.(?:js|css))(?:\?v=\w+)?"}{$1?v='"$v"'"}g' *.html
echo "Версія $v"
