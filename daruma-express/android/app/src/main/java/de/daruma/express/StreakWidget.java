package de.daruma.express;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import android.os.Bundle;
import android.util.SizeF;
import android.view.View;
import android.widget.RemoteViews;
import java.time.LocalDateTime;
import java.util.LinkedHashMap;
import java.util.Map;

public class StreakWidget extends AppWidgetProvider {
  private static final int[] DOT = {R.id.d0, R.id.d1, R.id.d2, R.id.d3, R.id.d4, R.id.d5, R.id.d6};
  private static final int[] LET = {R.id.l0, R.id.l1, R.id.l2, R.id.l3, R.id.l4, R.id.l5, R.id.l6};

  @Override public void onUpdate(Context c, AppWidgetManager m, int[] ids) { for (int id : ids) draw(c, m, id); Clock.plan(c); }
  @Override public void onAppWidgetOptionsChanged(Context c, AppWidgetManager m, int id, Bundle o) { draw(c, m, id); }

  static void refresh(Context c) {
    AppWidgetManager m = AppWidgetManager.getInstance(c); if (m == null) return;
    for (int id : m.getAppWidgetIds(new ComponentName(c, StreakWidget.class))) draw(c, m, id);
    WordWidget.refresh(c, m);
  }

  private static void draw(Context c, AppWidgetManager m, int id) {
    Mood s = Mood.of(Store.read(c, Store.WIDGET), LocalDateTime.now());
    if (Build.VERSION.SDK_INT >= 31) {
      Map<SizeF, RemoteViews> v = new LinkedHashMap<>();
      v.put(new SizeF(100, 90), views(c, s, R.layout.w_small)); v.put(new SizeF(235, 100), flat(views(c, s, R.layout.w_medium), s)); v.put(new SizeF(300, 140), views(c, s, R.layout.w_medium)); v.put(new SizeF(235, 255), views(c, s, R.layout.w_large));
      m.updateAppWidget(id, new RemoteViews(v)); return;
    }
    Bundle o = m.getAppWidgetOptions(id); int w = o.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, 250), h = o.getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT, 110);
    RemoteViews v = views(c, s, w < 235 ? R.layout.w_small : h < 255 ? R.layout.w_medium : R.layout.w_large);
    m.updateAppWidget(id, w >= 235 && h < 255 && (w < 300 || h < 140) ? flat(v, s) : v);
  }

  /** Flache Fassung ohne Wochenreihe */
  static RemoteViews flat(RemoteViews v, Mood s) { v.setViewVisibility(R.id.week, View.GONE); v.setTextViewText(R.id.days, s.tage()); return v; }
  static RemoteViews views(Context c, Mood s, int layout) {
    RemoteViews v = new RemoteViews(c.getPackageName(), layout);
    int ink = s.dark ? 0xFFFFFFFF : 0xFF1B1F3B;
    v.setInt(android.R.id.background, "setBackgroundResource", res(c, "bg_" + s.bg));
    v.setImageViewResource(R.id.daruma, res(c, "d_" + s.color + "_" + s.img));
    v.setTextViewText(R.id.count, String.valueOf(s.streak)); v.setTextColor(R.id.count, ink);
    v.setTextViewText(R.id.days, layout == R.layout.w_small ? s.tage() : s.days()); v.setTextColor(R.id.days, ink);
    v.setContentDescription(android.R.id.background, s.streak + " " + s.days() + ". " + s.msg);
    if (layout != R.layout.w_large) v.setImageViewResource(R.id.rail, s.dark ? R.color.icon : R.color.bar_fix);
    if (layout != R.layout.w_small) {
      v.setTextViewText(R.id.msg, s.msg); v.setTextColor(R.id.msg, ink);
      for (int i = 0; i < 7; i++) {
        v.setImageViewResource(DOT[i], new int[]{s.dark ? R.drawable.day_0n : R.drawable.day_0, R.drawable.day_1, R.drawable.day_2, R.drawable.day_3}[s.week[i] & 3]);
        v.setTextViewText(LET[i], s.letters[i]); v.setTextColor(LET[i], ink);
      }
    }
    if (layout == R.layout.w_large) {
      int card = s.dark ? R.drawable.karte : R.drawable.karte_hell;
      v.setInt(R.id.card, "setBackgroundResource", card); v.setInt(R.id.due, "setBackgroundResource", card);
      v.setTextViewText(R.id.word, s.word); v.setTextViewText(R.id.kana, s.kana); v.setTextViewText(R.id.de, s.de);
      v.setTextColor(R.id.word, ink); v.setTextColor(R.id.kana, ink); v.setTextColor(R.id.de, ink); v.setTextColor(R.id.due, ink);
      v.setTextViewText(R.id.due, s.due + " wiederholen"); v.setViewVisibility(R.id.due, s.due > 0 ? View.VISIBLE : View.GONE);
      v.setViewVisibility(R.id.kana, s.kana.equals(s.word) ? View.GONE : View.VISIBLE);
      v.setTextViewText(R.id.go, s.started ? "Weiterfahren" : "Einsteigen");
      v.setOnClickPendingIntent(R.id.go, open(c, "lesson")); v.setOnClickPendingIntent(R.id.due, open(c, "review"));
    }
    v.setOnClickPendingIntent(android.R.id.background, open(c, s.done && layout == R.layout.w_large ? "app" : "lesson"));
    return v;
  }

  static int res(Context c, String name) { int r = c.getResources().getIdentifier(name, "drawable", c.getPackageName()); return r != 0 ? r : R.drawable.d_red_e0; }
  static PendingIntent open(Context c, String what) {
    return PendingIntent.getActivity(c, 0, new Intent(c, MainActivity.class).setAction(what).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
  }
}
