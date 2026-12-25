package de.daruma.express;

import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.view.View;
import android.widget.RemoteViews;
import java.time.LocalDateTime;

public class WordWidget extends AppWidgetProvider {
  @Override public void onUpdate(Context c, AppWidgetManager m, int[] ids) { refresh(c, m); Clock.plan(c); }
  static void refresh(Context c, AppWidgetManager m) {
    int[] ids = m.getAppWidgetIds(new ComponentName(c, WordWidget.class));
    if (ids.length > 0) m.updateAppWidget(ids, views(c, Mood.of(Store.read(c, Store.WIDGET), LocalDateTime.now())));
  }
  static RemoteViews views(Context c, Mood s) {
    RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.w_word);
    v.setTextViewText(R.id.word, s.word); v.setTextViewText(R.id.kana, s.kana); v.setTextViewText(R.id.de, s.de);
    v.setViewVisibility(R.id.kana, s.kana.equals(s.word) ? View.GONE : View.VISIBLE);
    v.setTextViewTextSize(R.id.word, android.util.TypedValue.COMPLEX_UNIT_SP, s.word.length() > 6 ? 18 : s.word.length() > 4 ? 22 : 30);
    v.setContentDescription(android.R.id.background, "Wort des Tages: " + s.word + ", " + s.de);
    v.setOnClickPendingIntent(android.R.id.background, StreakWidget.open(c, "app"));
    return v;
  }
}
