param(
  [Parameter(Mandatory=$true)][string]$Name,
  [Parameter(Mandatory=$true)][string]$PromptFile,
  [string]$Model = "sonnet",
  [string]$Effort = "high"
)
$root = "C:\Users\Ahmed Adar\Desktop\ai\dm-platform"
Set-Location $root
$logDir = Join-Path $root ".agents\logs"
New-Item -ItemType Directory -Force -Path $logDir | Out-Null
$out = Join-Path $logDir "$Name.json"
$prompt = Get-Content -Raw -Encoding UTF8 (Join-Path $root $PromptFile)
$prompt | claude -p --model $Model --effort $Effort -n "dm-platform-$Name" --permission-mode bypassPermissions --add-dir "C:\Users\Ahmed Adar\Desktop\ai\dm-platform-bilgi-tabani" --add-dir "C:\Users\Ahmed Adar\.gemini\config\skills\ui-craft" --output-format json | Out-File -Encoding utf8 $out
Write-Output "DONE $Name exit=$LASTEXITCODE"
try { $j = Get-Content -Raw $out | ConvertFrom-Json; Write-Output ("session_id=" + $j.session_id); Write-Output ("cost=" + $j.total_cost_usd + " turns=" + $j.num_turns + " is_error=" + $j.is_error); Write-Output ($j.result) } catch { Get-Content $out -Tail 40 }
