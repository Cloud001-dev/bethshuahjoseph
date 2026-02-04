@echo off
REM Make sure the folder is named "portfolio"
REM and is in the same directory as this script

SET ZIP_NAME=portfolio.zip
SET FOLDER_NAME=portfolio

echo Creating zip file %ZIP_NAME% from folder %FOLDER_NAME%...
powershell -Command "Compress-Archive -Path '%FOLDER_NAME%\*' -DestinationPath '%ZIP_NAME%' -Force"
echo Zip created successfully!
pause
