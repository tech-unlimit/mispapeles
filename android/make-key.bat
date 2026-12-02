@echo off
rem Creates your upload key for Google Play (run once). Keep the .jks file and password safe:
rem without them you cannot publish updates.
setlocal
cd /d "%~dp0"
set "JAVA_HOME=%ProgramFiles%\Android\Android Studio\jbr"

if exist upload-key.jks (
  echo upload-key.jks already exists. Delete it only if you are sure you never uploaded with it.
  exit /b 1
)

set /p PASS=Choose a password for the key (at least 6 characters):
set /p NAME=Your name or company name:

"%JAVA_HOME%\bin\keytool.exe" -genkeypair -v -keystore upload-key.jks -alias upload -keyalg RSA -keysize 2048 -validity 10000 -storepass "%PASS%" -keypass "%PASS%" -dname "CN=%NAME%, C=MA" || exit /b 1

(
  echo storeFile=upload-key.jks
  echo storePassword=%PASS%
  echo keyAlias=upload
  echo keyPassword=%PASS%
) > keystore.properties

echo.
echo Done. Back up upload-key.jks and your password somewhere safe (USB drive, password manager).
