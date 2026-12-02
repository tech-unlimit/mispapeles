@echo off
rem Builds the signed bundle for Google Play: release\MisPapeles-<version>.aab
rem and copies it to ..\..\MisPapeles-PlayStore\1-AAB\
rem Before each new upload, raise versionCode (and versionName) in app\build.gradle.
setlocal
cd /d "%~dp0"
set "JAVA_HOME=%ProgramFiles%\Android\Android Studio\jbr"
set "PATH=%JAVA_HOME%\bin;%PATH%"

if not exist keystore.properties (
  echo No signing key yet. Run make-key.bat first.
  exit /b 1
)
if not exist app\google-services.json (
  echo app\google-services.json is missing: notifications would not work.
  exit /b 1
)

call "%~dp0gradlew.bat" --no-daemon clean bundleRelease || exit /b 1
if not exist release mkdir release
for /f "tokens=2 delims='" %%v in ('findstr /c:"versionName" app\build.gradle') do set VER=%%v
copy /y app\build\outputs\bundle\release\app-release.aab "release\MisPapeles-%VER%.aab" >nul
"%JAVA_HOME%\bin\jarsigner.exe" -verify "release\MisPapeles-%VER%.aab" | findstr /c:"jar verified" || (echo Bundle is not signed & exit /b 1)

set "STORE=%~dp0..\..\MisPapeles-PlayStore\1-AAB"
if not exist "%STORE%" mkdir "%STORE%"
copy /y "release\MisPapeles-%VER%.aab" "%STORE%\" >nul
echo.
echo Done: release\MisPapeles-%VER%.aab (also copied to MisPapeles-PlayStore\1-AAB)
