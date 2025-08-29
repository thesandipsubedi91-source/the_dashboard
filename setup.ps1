Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "    Dashboard Setup Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "Checking MongoDB connection..." -ForegroundColor Yellow
node quick-mongodb-setup.js

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

if ($LASTEXITCODE -eq 0) {
    Write-Host "MongoDB is connected! Setting up dummy data..." -ForegroundColor Green
    Write-Host ""
    node setup-with-dummy-data.js
    
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Cyan
    Write-Host ""
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "Starting development server..." -ForegroundColor Green
        Write-Host ""
        npm run dev
    } else {
        Write-Host "Failed to setup dummy data. Check the error above." -ForegroundColor Red
        Read-Host "Press Enter to continue"
    }
} else {
    Write-Host "MongoDB connection failed. Please fix the connection issue first." -ForegroundColor Red
    Write-Host ""
    Write-Host "See MONGODB_SETUP.md for detailed instructions." -ForegroundColor Yellow
    Write-Host ""
    Read-Host "Press Enter to continue"
}
