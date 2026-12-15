THE LAST SIGNAL — MOBILE APP STARTER
=====================================

This is a starter project, not yet a finished APK. It creates a Capacitor app
shell and includes a GitHub Actions workflow that can build an Android test APK
in the cloud. You do not need a computer for the cloud build, but uploading and
editing a project from a phone is more fiddly.

STEP 1 — Put the actual game in the project
-------------------------------------------
1. Open www/ in this project.
2. Replace www/index.html with your latest complete game HTML.
3. If the game uses separate files (GLB, audio, textures, JS, CSS), put them in
   www/ using the same folder structure and relative paths used by the game.
4. Do not use the small placeholder index.html as the game itself.

IMPORTANT ABOUT YOUR CURRENT GAME FILES
---------------------------------------
Your v10 standalone HTML was reported to be about 255 MB. GitHub does not accept
individual ordinary Git files over 100 MB. Do not try to upload that huge HTML
as a normal repository file. Use Git LFS or host the game package separately
and download it during the cloud build. Your spaceship GLB was also over 100 MB,
so it has the same issue if using separate models. Git LFS may have storage and
bandwidth limits depending on the account.

STEP 2 — Create a GitHub repository using your phone
----------------------------------------------------
1. In your phone browser, open https://github.com and sign in/create an account.
2. Create a NEW repository named the-last-signal-app.
3. Upload the starter project files from this ZIP (including the hidden
   .github/workflows folder). GitHub's mobile website may make folder uploads
   awkward; if so, use github.dev from the repository (press the period key
   while viewing the repo) or GitHub's browser editor.
4. Add the real game files to www/ after resolving the large-file hosting
   method. Keep the file paths intact.

STEP 3 — Build Android APK in the cloud
---------------------------------------
1. Open the repository on GitHub.
2. Tap Actions.
3. Select "Build Android APK".
4. Tap "Run workflow" (or push a commit to main to trigger it).
5. Wait for the workflow to finish successfully.
6. Open the completed workflow run and download the artifact named
   THE-LAST-SIGNAL-Android-APK.
7. Extract the artifact ZIP and install app-debug.apk on your Android phone.
   Android may ask you to allow installation from that browser/file manager.

This is a DEBUG/test APK. It is suitable for testing, not Play Store publishing.

STEP 4 — iPhone and store publishing
------------------------------------
iOS apps must be built on macOS with Xcode. The project includes Capacitor iOS
support, but this starter workflow only builds Android. A cloud macOS build can
be added after the game is working on Android. Installing on iPhone and
publishing to the App Store requires Apple signing credentials and normally an
Apple Developer Program membership.

For Google Play, create a signed Android App Bundle (.aab), complete the Play
Console listing, privacy/data safety forms, age rating, content declarations,
and testing requirements. The debug APK from this starter is NOT the Play Store
upload.

RECOMMENDED ORDER
-----------------
A. Get the real game files into www/.
B. Build and test Android APK.
C. Fix mobile performance, touch, audio, and screen rotation issues.
D. Add signed Android AAB + Play Store release.
E. Add iOS/macOS build and App Store signing.

APP IDENTIFIER
--------------
com.lastsignal.game

Do not share keystore files, signing passwords, Apple certificates, or API
tokens in chat or commit them to the repository.
