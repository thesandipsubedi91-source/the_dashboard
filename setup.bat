@echo off
echo.
echo ========================================
echo    Dashboard Setup Script
echo ========================================
echo.

echo Checking MongoDB connection...
node quick-mongodb-setup.js

echo.
echo ========================================
echo.

if %ERRORLEVEL% EQU 0 (
    echo MongoDB is connected! Setting up dummy data...
    echo.
    node setup-with-dummy-data.js
    
    echo.
    echo ========================================
    echo.
    
    if %ERRORLEVEL% EQU 0 (
        echo Starting development server...
        echo.
        npm run dev
    ) else (
        echo Failed to setup dummy data. Check the error above.
        pause
    )
) else (
    echo MongoDB connection failed. Please fix the connection issue first.
    echo.
    echo See MONGODB_SETUP.md for detailed instructions.
    echo.
    pause
)
