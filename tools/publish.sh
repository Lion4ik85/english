#!/bin/sh
# Публікує збережену версію сайту (HEAD) у публічний репозиторій GitHub Pages.
# Туди йдуть лише файли: без історії приватного репозиторію й без пошти автора.
# Запуск з папки сайту в Git Bash: sh tools/publish.sh
set -e
sh tools/version.sh
git diff --quiet HEAD -- '*.html' || { echo 'Номер версії змінився: спершу збережіть HTML-файли (git commit).'; exit 1; }
url=https://github.com/Lion4ik85/english.git
export GIT_AUTHOR_NAME=Lion4ik85 GIT_COMMITTER_NAME=Lion4ik85
export GIT_AUTHOR_EMAIL=100720873+Lion4ik85@users.noreply.github.com GIT_COMMITTER_EMAIL=100720873+Lion4ik85@users.noreply.github.com
last=$(git ls-remote "$url" refs/heads/main | cut -f1)
if [ -n "$last" ]; then
  git fetch -q "$url" main
  if [ "$(git rev-parse "$last^{tree}")" = "$(git rev-parse 'HEAD^{tree}')" ]; then echo "Уже опубліковано."; exit 0; fi
  new=$(git commit-tree 'HEAD^{tree}' -p "$last" -m "Оновлення сайту")
else
  new=$(git commit-tree 'HEAD^{tree}' -m "Сайт «Англійська на канікулах»")
fi
git push -q "$url" "$new:refs/heads/main"
echo "Опубліковано: https://lion4ik85.github.io/english/"
