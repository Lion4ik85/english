# Перевіряє data/*.json і збирає з них data/bundle.js.
# Копія потрібна лише тоді, коли сайт відкривають подвійним кліком, без сервера.
# Запуск: powershell -ExecutionPolicy Bypass -File tools\build-data.ps1
$ErrorActionPreference = 'Stop'
$dir = Join-Path (Split-Path -Parent $PSScriptRoot) 'data'
$utf8 = New-Object System.Text.UTF8Encoding($false)
$data = @{}
$parts = foreach ($name in 'lessons', 'words', 'grammar', 'plan', 'links', 'tables', 'sentences') {
  $text = [IO.File]::ReadAllText((Join-Path $dir "$name.json"), $utf8).Trim()
  try { $data[$name] = $text | ConvertFrom-Json } catch { throw "Помилка в $name.json: $($_.Exception.Message)" }
  '"{0}": {1}' -f $name, $text
}

# Посилання плану й граматики мають вести на те, що існує
$units = @($data.lessons | ForEach-Object { $_.unit })
$sets = @('all') + @($units | ForEach-Object { "u$_" }) + @($data.words | ForEach-Object { $_.id })
$bad = @()
foreach ($g in $data.grammar) {
  $u, $n = $g.rule -split '-'
  $lesson = $data.lessons | Where-Object { $_.unit -eq [int]$u }
  if (-not $lesson -or [int]$n -lt 1 -or [int]$n -gt @($lesson.rules).Count) { $bad += "grammar.json: немає правила $($g.rule) – $($g.question)" }
}
foreach ($r in $data.sentences.PSObject.Properties) {
  $u, $n = $r.Name -split '-'
  $lesson = $data.lessons | Where-Object { $_.unit -eq [int]$u }
  if (-not $lesson -or [int]$n -lt 1 -or [int]$n -gt @($lesson.rules).Count) { $bad += "sentences.json: немає правила $($r.Name)" }
  foreach ($e in $r.Value) { if (@($e).Count -ne 2 -or $e[0] -notmatch '^[A-Z][^.?!]*[.?!]$' -or @($e[0] -split ' ').Count -lt 4) { $bad += "sentences.json: $($r.Name) – потрібне одне речення щонайменше з 4 слів і переклад: $($e[0])" } }
}
foreach ($t in $data.words) { if ($units -notcontains $t.unit) { $bad += "words.json: тема $($t.id) – немає Unit $($t.unit)" } }
foreach ($d in $data.plan) {
  if ($d.words) { foreach ($s in $d.words -split ',') { if ($sets -notcontains $s) { $bad += "plan.json: $($d.date) – немає набору $s" } } }
  if ($d.film -and $d.film -ne 'choice') {
    $l = $data.links | Where-Object { $_.unit -eq $d.film.unit }
    if (-not $l -or $d.film.n -lt 1 -or $d.film.n -gt @($l.films).Count) { $bad += "plan.json: $($d.date) – немає такого відео" }
  }
}
foreach ($d in $data.plan) { foreach ($t in @($d.grammar) + @($d.tasks) + @($d.check) | Where-Object { $_ }) {
  if ($t.href -match 'set=([^&#]+)') { foreach ($s in $Matches[1] -split ',') { if ($sets -notcontains $s) { $bad += "plan.json: $($d.date) – немає набору $s" } } }
  if (@($d.sticker).Count -ne 5) { $bad += "plan.json: $($d.date) – потрібна наліпка з п’яти полів" }
  elseif (-not (Test-Path (Join-Path $dir "..\img\stickers\$($d.sticker[4]).webp"))) { $bad += "plan.json: $($d.date) – немає малюнка img/stickers/$($d.sticker[4]).webp" }
  if ($t.href -match 'rule=([^&#]+)') { foreach ($r in $Matches[1] -split ',') { if (@($data.grammar | ForEach-Object { $_.rule }) -notcontains $r) { $bad += "plan.json: $($d.date) – немає завдань до правила $r" } } }
  if ($t.href -match '\?u=(\d+)' -and $units -notcontains [int]$Matches[1]) { $bad += "plan.json: $($d.date) – немає Unit $($Matches[1])" }
} }
$acts = @($data.plan | ForEach-Object { $_.sticker[3] })
if (@($acts | Select-Object -Unique).Count -ne $acts.Count) { $bad += 'plan.json: у двох наліпок однакова дія' }
if ($bad) { throw ($bad -join "`n") }

[IO.File]::WriteAllText((Join-Path $dir 'bundle.js'), "// Створено tools/build-data.ps1 з data/*.json. Не редагуйте вручну.`nwindow.SITE_DATA = {`n" + ($parts -join ",`n") + "`n};`n", $utf8)
Write-Host 'Готово: data\bundle.js оновлено.'
