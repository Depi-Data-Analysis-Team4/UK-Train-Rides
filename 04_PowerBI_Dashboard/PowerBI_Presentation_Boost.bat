@echo off
title Power BI Presentation Boost — Team 4
color 0B
echo ============================================================
echo   Power BI Desktop + Quadro M2000 Presentation Boost
echo ============================================================
echo.

:: 1. Switch Windows Power Plan to High Performance
echo [1/3] Activating Windows High Performance Power Plan...
powercfg /setactive 8c5e7fda-e8bf-4a96-9a85-a6e23a8c635c >nul 2>&1
if %errorlevel%==0 (
    echo       OK - High Performance mode is active.
) else (
    powercfg /duplicatescheme 8c5e7fda-e8bf-4a96-9a85-a6e23a8c635c >nul 2>&1
    powercfg /setactive 8c5e7fda-e8bf-4a96-9a85-a6e23a8c635c >nul 2>&1
    echo       OK - Applied best available high-performance plan.
)
echo.

:: 2. Register Power BI & WebView2 for High-Performance GPU (Quadro M2000) in Windows Registry
echo [2/3] Assigning High-Performance GPU (Quadro M2000) to Power BI & WebView2...
powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$regPath = 'HKCU:\Software\Microsoft\DirectX\UserGpuPreferences';" ^
  "if (-not (Test-Path $regPath)) { New-Item -Path $regPath -Force | Out-Null };" ^
  "$procs = Get-Process -Name PBIDesktop, msedgewebview2 -ErrorAction SilentlyContinue | Select-Object -ExpandProperty Path -Unique;" ^
  "if ($procs) {" ^
  "  foreach ($p in $procs) {" ^
  "    Set-ItemProperty -Path $regPath -Name $p -Value 'GpuPreference=2;' -Type String;" ^
  "    Write-Host ('      GPU High Performance set for: ' + $p)" ^
  "  }" ^
  "} else {" ^
  "  Write-Host '      Note: Open Power BI Desktop first, then re-run to auto-detect its exact path.'" ^
  "}"
echo.

:: 3. Boost CPU Priority to High for Power BI, Analysis Engine (msmdsrv), and WebView2
echo [3/3] Setting CPU Priority to HIGH for Power BI, DAX Engine & WebView2...
powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$names = @('PBIDesktop', 'msmdsrv', 'msedgewebview2');" ^
  "$count = 0;" ^
  "foreach ($n in $names) {" ^
  "  $list = Get-Process -Name $n -ErrorAction SilentlyContinue;" ^
  "  foreach ($proc in $list) {" ^
  "    try { $proc.PriorityClass = 'High'; $count++ } catch {}" ^
  "  }" ^
  "};" ^
  "Write-Host ('      Boosted ' + $count + ' active Power BI / WebView2 processes to HIGH priority.')"
echo.
echo ============================================================
echo   DONE! Keep Power BI open (close & reopen once if you just
echo   applied GPU settings for the first time). Good luck!
echo ============================================================
pause
