param(
  [Parameter(Mandatory=$true)][string]$Name,
  [Parameter(Mandatory=$true)][string]$PromptFile,
  [string]$Model = "sonnet",
  [string]$Effort = "high"
)

[Console]::InputEncoding = [System.Text.UTF8Encoding]::new($false)
[Console]::OutputEncoding = [System.Text.UTF8Encoding]::new($false)
$OutputEncoding = [System.Text.UTF8Encoding]::new($false)

$root = "C:\Users\Ahmed Adar\Desktop\ai\dm-platform"
Set-Location $root
$logDir = Join-Path $root ".agents\logs"
New-Item -ItemType Directory -Force -Path $logDir | Out-Null
$out = Join-Path $logDir "$Name.json"

$utf8NoBom = [System.Text.UTF8Encoding]::new($false)
$prompt = [System.IO.File]::ReadAllText((Join-Path $root $PromptFile), $utf8NoBom)

$rawJson = $prompt | claude -p --model $Model --effort $Effort -n "dm-platform-$Name" --permission-mode bypassPermissions --add-dir "C:\Users\Ahmed Adar\Desktop\ai\dm-platform-bilgi-tabani" --add-dir "C:\Users\Ahmed Adar\.gemini\config\skills\ui-craft" --output-format json
$exitCode = $LASTEXITCODE
$joined = ($rawJson -join "`n")
[System.IO.File]::WriteAllText($out, $joined, $utf8NoBom)

Write-Output "DONE $Name exit=$exitCode"
try {
  $j = [System.IO.File]::ReadAllText($out, $utf8NoBom) | ConvertFrom-Json
  Write-Output ("session_id=" + $j.session_id)
  Write-Output ("cost=" + $j.total_cost_usd + " turns=" + $j.num_turns + " is_error=" + $j.is_error)
  Write-Output ($j.result)
} catch {
  Get-Content $out -Encoding UTF8 -Tail 40
}
