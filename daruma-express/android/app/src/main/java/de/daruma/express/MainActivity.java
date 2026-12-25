package de.daruma.express;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.speech.tts.TextToSpeech;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import java.io.ByteArrayInputStream;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Locale;
import java.util.Map;
import org.json.JSONArray;
import org.json.JSONObject;

/** Zeigt die Web-App aus den Assets und reicht ihr Stimme, Mikrofon, Speicher und Widgets durch. */
public class MainActivity extends Activity {
  private static final String HOST = "daruma.invalid", HOME = "https://" + HOST + "/index.html";
  private static final int ASK_MIC = 1, ASK_NOTE = 2;
  private WebView web;
  private TextToSpeech tts;
  private volatile boolean canSpeak;
  private SpeechRecognizer ears;
  private int waiting;
  private String open;
  private boolean loaded;

  @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    FrameLayout root = new FrameLayout(this); root.setBackgroundColor(getColor(R.color.bg));
    web = new WebView(this); web.setBackgroundColor(getColor(R.color.bg)); web.setOverScrollMode(View.OVER_SCROLL_NEVER);
    web.getSettings().setJavaScriptEnabled(true); web.getSettings().setDomStorageEnabled(true); web.getSettings().setMediaPlaybackRequiresUserGesture(false);
    web.getSettings().setAllowFileAccess(false); web.getSettings().setAllowContentAccess(false);
    web.setWebViewClient(new Client()); web.addJavascriptInterface(new Bridge(), "DarumaNative");
    root.addView(web, new FrameLayout.LayoutParams(-1, -1)); setContentView(root);
    if (Build.VERSION.SDK_INT >= 30) root.setOnApplyWindowInsetsListener((v, i) -> { android.graphics.Insets s = i.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime()); v.setPadding(s.left, s.top, s.right, s.bottom); return WindowInsets.CONSUMED; });
    tts = new TextToSpeech(this, st -> { if (st == TextToSpeech.SUCCESS && tts != null) canSpeak = tts.setLanguage(Locale.JAPAN) >= TextToSpeech.LANG_AVAILABLE; });
    if (b == null) want(getIntent());
    web.loadUrl(HOME);
  }

  @Override protected void onNewIntent(Intent i) { super.onNewIntent(i); want(i); if (loaded) go(); }
  private void want(Intent i) { String a = i.getAction(); open = "lesson".equals(a) || "review".equals(a) ? a : null; }
  private void go() { if (open != null) { js("DXnative.open(" + JSONObject.quote(open) + ")"); open = null; } }
  private void js(String s) { runOnUiThread(() -> { if (web != null) web.evaluateJavascript("window.DXnative&&" + s, null); }); }

  @Override protected void onResume() { super.onResume(); web.onResume(); Clock.clear(this); if (loaded) js("DXnative.resume()"); }
  @Override protected void onPause() { web.onPause(); if (tts != null) tts.stop(); super.onPause(); }
  @Override protected void onDestroy() { if (ears != null) ears.destroy(); if (tts != null) tts.shutdown(); tts = null; WebView w = web; web = null; w.destroy(); super.onDestroy(); }
  @SuppressWarnings("deprecation") @SuppressLint({"GestureBackNavigation", "MissingSuperCall"})
  @Override public void onBackPressed() { web.evaluateJavascript("!!(window.DXnative&&DXnative.back())", r -> { if (!"true".equals(r)) moveTaskToBack(true); }); }

  @Override public void onRequestPermissionsResult(int code, String[] p, int[] r) {
    super.onRequestPermissionsResult(code, p, r);
    if (code == ASK_MIC) { if (r.length > 0 && r[0] == PackageManager.PERMISSION_GRANTED) hear(waiting); else answer(waiting, false, "denied"); }
  }

  private void answer(int id, boolean ok, String s) { js("DXnative.speech(" + id + "," + ok + "," + JSONObject.quote(s) + ")"); }
  private void hear(int id) {
    if (ears != null) ears.destroy();
    ears = SpeechRecognizer.createSpeechRecognizer(this);
    ears.setRecognitionListener(new RecognitionListener() {
      boolean over;
      private void end(boolean ok, String s) { if (!over) { over = true; answer(id, ok, s); } }
      @Override public void onResults(Bundle b) { ArrayList<String> a = b.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION); if (a == null || a.isEmpty()) end(false, "no-speech"); else end(true, new JSONArray(a).toString()); }
      @Override public void onError(int e) { end(false, e == SpeechRecognizer.ERROR_NO_MATCH || e == SpeechRecognizer.ERROR_SPEECH_TIMEOUT || e == SpeechRecognizer.ERROR_CLIENT || e == SpeechRecognizer.ERROR_RECOGNIZER_BUSY ? "no-speech" : "network"); }
      @Override public void onReadyForSpeech(Bundle b) { }
      @Override public void onBeginningOfSpeech() { }
      @Override public void onRmsChanged(float v) { }
      @Override public void onBufferReceived(byte[] b) { }
      @Override public void onEndOfSpeech() { }
      @Override public void onPartialResults(Bundle b) { }
      @Override public void onEvent(int t, Bundle b) { }
    });
    ears.startListening(new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH).putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
        .putExtra(RecognizerIntent.EXTRA_LANGUAGE, "ja-JP").putExtra(RecognizerIntent.EXTRA_LANGUAGE_PREFERENCE, "ja-JP").putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 5));
  }

  private final class Bridge {
    @JavascriptInterface public String load() { return Store.read(MainActivity.this, Store.STATE); }
    @JavascriptInterface public void save(String j) { Store.write(MainActivity.this, Store.STATE, j); }
    @JavascriptInterface public void widget(String j) { Store.write(MainActivity.this, Store.WIDGET, j); StreakWidget.refresh(getApplicationContext()); Clock.plan(getApplicationContext()); }
    @JavascriptInterface public boolean canSpeak() { return canSpeak; }
    @JavascriptInterface public void speak(String t, double rate) { runOnUiThread(() -> { if (tts != null) { tts.setSpeechRate((float) rate); tts.speak(t, TextToSpeech.QUEUE_FLUSH, null, "a"); } }); }
    @JavascriptInterface public void stop() { runOnUiThread(() -> { if (tts != null) tts.stop(); }); }
    @JavascriptInterface public boolean canListen() { return SpeechRecognizer.isRecognitionAvailable(MainActivity.this); }
    @JavascriptInterface public void listen(int id) { runOnUiThread(() -> { if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) hear(id); else { waiting = id; requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, ASK_MIC); } }); }
    @JavascriptInterface public void stopListen() { runOnUiThread(() -> { if (ears != null) ears.stopListening(); }); }
    @JavascriptInterface public void vibrate(int ms) { Vibrator v = getSystemService(Vibrator.class); if (v != null && v.hasVibrator()) v.vibrate(VibrationEffect.createOneShot(Math.max(1, Math.min(200, ms)), VibrationEffect.DEFAULT_AMPLITUDE)); }
    @JavascriptInterface public void askNotify() { runOnUiThread(() -> { if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, ASK_NOTE); }); }
  }

  /** Beantwortet alles aus den Assets. Andere Adressen lädt die App nicht. */
  private final class Client extends WebViewClient {
    private final Map<String, String> types = Map.of("html", "text/html", "js", "text/javascript", "css", "text/css", "svg", "image/svg+xml", "png", "image/png", "woff2", "font/woff2", "webmanifest", "application/json");
    @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
      Uri u = r.getUrl(); String p = u.getPath() == null ? "" : u.getPath().replaceFirst("^/", ""), t = types.get(p.substring(p.lastIndexOf('.') + 1));
      if (HOST.equals(u.getHost()) && t != null) try { InputStream in = getAssets().open(p); return new WebResourceResponse(t, t.startsWith("text") ? "utf-8" : null, in); } catch (Exception ignored) { }
      return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", Collections.emptyMap(), new ByteArrayInputStream(new byte[0]));
    }
    @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) { return !HOST.equals(r.getUrl().getHost()); }
    @Override public void onPageFinished(WebView v, String url) { loaded = true; go(); }
    @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { recreate(); return true; }
  }
}
