$webDir = "c:\Users\d1c4r\Downloads\create-anything\create-anything\_\apps\web"
$maxRetries = 999
$retryCount = 0

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Smart Locker Development Server" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Directorio: $webDir" -ForegroundColor Green
Write-Host "Acceso:     http://localhost:4000/" -ForegroundColor Green
Write-Host ""

while ($retryCount -lt $maxRetries) {
    $retryCount++
    Write-Host "[$(Get-Date -Format 'HH:mm:ss')] Iniciando servidor (intento $retryCount)..." -ForegroundColor Yellow
    
    try {
        Set-Location $webDir
        node start-server.cjs
    } catch {
        Write-Host "[$(Get-Date -Format 'HH:mm:ss')] Error: $($_.Exception.Message)" -ForegroundColor Red
    }
    
    Write-Host "[$(Get-Date -Format 'HH:mm:ss')] Esperando 3 segundos..." -ForegroundColor Gray
    Start-Sleep -Seconds 3
}
