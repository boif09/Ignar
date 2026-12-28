package com.ignar.game;
import android.app.Activity;
import android.os.Bundle;
import android.view.View;
import android.content.SharedPreferences;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;

public class MainActivity extends Activity {
    private WebView web;
    /** Guardado inmediato en disco. Solo se cargan páginas propias de la app. */
    static class Disk {
        private final SharedPreferences p; Disk(SharedPreferences p) { this.p = p; }
        @JavascriptInterface public String get(String k) { return p.getString(k, ""); }
        @JavascriptInterface public void set(String k, String v) { p.edit().putString(k, v).commit(); }
    }
    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        web = new WebView(this);
        web.setBackgroundColor(0xFF0B0D16);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(true);
        s.setTextZoom(100);
        s.setMediaPlaybackRequiresUserGesture(false);
        web.addJavascriptInterface(new Disk(getSharedPreferences("ignar", MODE_PRIVATE)), "Disk");
        getWindow().addFlags(android.view.WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        if (android.os.Build.VERSION.SDK_INT >= 28) { android.view.WindowManager.LayoutParams a = getWindow().getAttributes(); a.layoutInDisplayCutoutMode = 1; getWindow().setAttributes(a); }
        setContentView(web); full();
        web.loadUrl("file:///android_asset/www/index.html");
    }
    @Override protected void onPause() { web.evaluateJavascript("window.onPauseApp&&onPauseApp()", null); super.onPause(); web.onPause(); }
    @Override protected void onResume() { super.onResume(); web.onResume(); web.evaluateJavascript("window.onResumeApp&&onResumeApp()", null); full(); }
    @Override public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) full(); else web.evaluateJavascript("window.pauseGame&&pauseGame()", null); }
    /** Pantalla completa: las barras del sistema solo salen al deslizar desde el borde. */
    @SuppressWarnings("deprecation") private void full() { web.setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION); }
    @Override public void onBackPressed() {
        web.evaluateJavascript("window.onBack?onBack():false", v -> { if (!"true".equals(v)) moveTaskToBack(true); });
    }
    @Override protected void onDestroy() { web.destroy(); super.onDestroy(); }
}
