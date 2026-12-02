package com.mispapeles.app;

import android.Manifest;
import android.app.Activity;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.WindowInsets;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

import com.google.firebase.messaging.FirebaseMessaging;

import java.io.IOException;
import java.io.InputStream;

/**
 * Shows the bundled web app (works offline) and connects it to Firebase news notifications.
 * The page calls window.Android.setPush(lang, province) so the phone follows the right FCM topics.
 */
public class MainActivity extends Activity {
    static final String CHANNEL_NEWS = "news";
    static final String EXTRA_OPEN_NEWS = "open_news";
    private static final String HOST = "appassets.androidplatform.net";
    private static final String START = "https://" + HOST + "/www/index.html";
    private static final int REQ_NOTIF = 51;

    private WebView web;
    private SharedPreferences prefs;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        prefs = getSharedPreferences("app", MODE_PRIVATE);
        createNewsChannel();

        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(Color.WHITE);
        web = new WebView(this);
        root.addView(web, new FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        setContentView(root);

        // Keep content clear of the status and navigation bars (edge-to-edge on Android 15+).
        root.setOnApplyWindowInsetsListener((v, insets) -> {
            int l, t, r, b;
            if (Build.VERSION.SDK_INT >= 30) {
                android.graphics.Insets i = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                l = i.left; t = i.top; r = i.right; b = i.bottom;
            } else {
                l = insets.getSystemWindowInsetLeft(); t = insets.getSystemWindowInsetTop();
                r = insets.getSystemWindowInsetRight(); b = insets.getSystemWindowInsetBottom();
            }
            v.setPadding(l, t, r, b);
            return insets;
        });

        setupWebView();
        if (state != null) web.restoreState(state);
        else web.loadUrl(opensNews(getIntent()) ? START + "#/noticias" : START);

        setupBack();
        askNotificationPermissionOnce();
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        if (opensNews(intent)) web.evaluateJavascript("location.hash='#/noticias'", null);
    }

    /** A tap on a news notification: ours (EXTRA_OPEN_NEWS) or Firebase's (carries the "url" data key). */
    private static boolean opensNews(Intent i) {
        return i != null && (i.getBooleanExtra(EXTRA_OPEN_NEWS, false) || i.hasExtra("url"));
    }

    // ---------------- WebView ----------------

    private void setupWebView() {
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        web.setWebChromeClient(new WebChromeClient());
        web.addJavascriptInterface(new Bridge(), "Android");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest req) {
                if (!HOST.equals(req.getUrl().getHost())) return null;
                String path = req.getUrl().getPath();
                if (path == null || path.equals("/") || path.endsWith("/")) path = "/www/index.html";
                try {
                    InputStream in = getAssets().open(path.substring(1));
                    return new WebResourceResponse(mime(path), "utf-8", in);
                } catch (IOException e) {
                    return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", null, null);
                }
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
                if (HOST.equals(req.getUrl().getHost())) return false;
                openExternal(req.getUrl().toString());
                return true;
            }
        });
    }

    private static String mime(String p) {
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".js")) return "text/javascript";
        if (p.endsWith(".css")) return "text/css";
        if (p.endsWith(".json") || p.endsWith(".webmanifest")) return "application/json";
        if (p.endsWith(".svg")) return "image/svg+xml";
        if (p.endsWith(".png")) return "image/png";
        return "application/octet-stream";
    }

    private void openExternal(String url) {
        if (url == null || !(url.startsWith("https://") || url.startsWith("http://"))) return;
        try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))); } catch (Exception ignored) { }
    }

    /** Methods the web app can call as window.Android.* */
    private class Bridge {
        @JavascriptInterface public String newsUrl() { return BuildConfig.NEWS_URL; }
        @JavascriptInterface public void openUrl(String url) { runOnUiThread(() -> openExternal(url)); }
        @JavascriptInterface public boolean pushReady() { return BuildConfig.HAS_FIREBASE; }
        @JavascriptInterface public void setPush(String lang, String province) { updateTopics(lang, province); }
    }

    // ---------------- Notifications ----------------

    private void createNewsChannel() {
        NotificationChannel ch = new NotificationChannel(CHANNEL_NEWS, getString(R.string.channel_news), NotificationManager.IMPORTANCE_DEFAULT);
        ch.setDescription(getString(R.string.channel_news_desc));
        getSystemService(NotificationManager.class).createNotificationChannel(ch);
    }

    private void askNotificationPermissionOnce() {
        if (Build.VERSION.SDK_INT < 33 || prefs.getBoolean("askedNotif", false)) return;
        if (checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED) return;
        prefs.edit().putBoolean("askedNotif", true).apply();
        requestPermissions(new String[] { Manifest.permission.POST_NOTIFICATIONS }, REQ_NOTIF);
    }

    /** Follow news_<lang> and prov_<province>; leave the topics chosen before. */
    private void updateTopics(String lang, String province) {
        if (!BuildConfig.HAS_FIREBASE) return;
        String newLang = "es".equals(lang) ? "news_es" : "news_ar";
        String newProv = province == null || province.isEmpty() ? "" : "prov_" + province.replaceAll("[^a-z0-9_]", "");
        String oldLang = prefs.getString("topicLang", "");
        String oldProv = prefs.getString("topicProv", "");
        try {
            FirebaseMessaging fm = FirebaseMessaging.getInstance();
            if (!newLang.equals(oldLang)) {
                if (!oldLang.isEmpty()) fm.unsubscribeFromTopic(oldLang);
                fm.subscribeToTopic(newLang);
            }
            if (!newProv.equals(oldProv)) {
                if (!oldProv.isEmpty()) fm.unsubscribeFromTopic(oldProv);
                if (!newProv.isEmpty()) fm.subscribeToTopic(newProv);
            }
            prefs.edit().putString("topicLang", newLang).putString("topicProv", newProv).apply();
        } catch (Exception ignored) {
            // Firebase not set up yet: the app keeps working without push.
        }
    }

    // ---------------- Back button & state ----------------

    private void setupBack() {
        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                android.window.OnBackInvokedDispatcher.PRIORITY_DEFAULT,
                () -> { if (web.canGoBack()) web.goBack(); else finish(); });
        }
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        if (web.canGoBack()) web.goBack();
        else super.onBackPressed();
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        web.saveState(out);
    }
}
