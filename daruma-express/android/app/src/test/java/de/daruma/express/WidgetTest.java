package de.daruma.express;

import static org.junit.Assert.*;

import android.content.Context;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.view.View;
import android.view.ViewGroup;
import android.widget.FrameLayout;
import android.widget.RemoteViews;
import android.widget.TextView;
import java.io.File;
import java.io.FileOutputStream;
import java.time.LocalDateTime;
import java.time.LocalTime;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.robolectric.RobolectricTestRunner;
import org.robolectric.RuntimeEnvironment;
import org.robolectric.annotation.Config;
import org.robolectric.annotation.GraphicsMode;

@RunWith(RobolectricTestRunner.class) @Config(sdk = 34, qualifiers = "de-w411dp-h891dp-420dpi") @GraphicsMode(GraphicsMode.Mode.NATIVE)
public class WidgetTest {
  static String data(String last, int streak, int freeze, boolean done, int xp, String color) {
    return "{\"day\":\"2026-03-10\",\"streak\":" + streak + ",\"last\":" + (last == null ? "null" : "\"" + last + "\"") + ",\"freeze\":" + freeze + ",\"done\":" + done + ",\"xp\":" + xp + ",\"goal\":50,\"due\":8,\"color\":\"" + color + "\",\"week\":[3,1,3,3,2,1," + (done ? xp >= 50 ? 3 : 1 : 0) + "],\"words\":[[\"桜\",\"さくら\",\"Kirschblüte\"],[\"新幹線\",\"しんかんせん\",\"Shinkansen, Schnellzug\"]],\"remind\":\"19:00\"}";
  }
  static final String OPEN = data("2026-03-09", 12, 1, false, 0, "red");
  static Mood at(String j, String t) { return Mood.of(j, LocalDateTime.parse(t)); }

  @Test public void stimmungen() {
    assertEquals("e0", at(OPEN, "2026-03-10T09:00").img); assertEquals("worry", at(OPEN, "2026-03-10T19:00").img); assertEquals("Nur noch 1 Stunde!", at(OPEN, "2026-03-10T23:10").msg);
    String one = data("2026-03-10", 13, 1, true, 20, "red"), two = data("2026-03-10", 13, 1, true, 60, "red");
    assertEquals("e1", at(one, "2026-03-10T09:00").img); assertEquals("Noch 30 Punkte fürs zweite Auge", at(one, "2026-03-10T09:00").msg);
    assertEquals("e2", at(two, "2026-03-10T09:00").img); assertEquals("sleep", at(two, "2026-03-10T22:00").img);
    Mood next = at(two, "2026-03-11T08:00"); assertEquals("e0", next.img); assertEquals(13, next.streak); assertFalse(next.done); assertEquals("新幹線", next.word); assertArrayEquals(new int[]{1, 3, 3, 2, 1, 3, 0}, next.week); assertEquals("Mi", next.letters[6]);
    Mood frozen = at(two, "2026-03-12T08:00"); assertTrue(frozen.saved); assertEquals(13, frozen.streak); assertEquals(2, frozen.week[5]);
    Mood lost = at(two, "2026-03-13T08:00"); assertTrue(lost.lost); assertEquals(0, lost.streak); assertEquals("fallen", lost.img);
    assertEquals(0, at(null, "2026-03-13T08:00").streak); assertEquals(0, at("{kaputt", "2026-03-13T08:00").streak); assertFalse(at(data(null, 0, 1, false, 0, "red"), "2026-03-20T20:00").lost);
  }
  @Test public void wecker() {
    LocalDateTime n = LocalDateTime.parse("2026-12-31T23:30");
    assertEquals(LocalDateTime.parse("2027-01-01T00:00:30"), Clock.next(n, LocalTime.of(0, 0, 30), LocalTime.of(18, 0))); assertEquals(LocalDateTime.parse("2027-01-01T19:00"), Clock.next(n, LocalTime.of(19, 0)));
  }
  @Test public void bilder() throws Exception {
    File dir = new File("build/widget"); dir.mkdirs(); Context c = RuntimeEnvironment.getApplication();
    String[][] s = {{"offen", OPEN, "2026-03-10T09:00"}, {"abend", OPEN, "2026-03-10T22:00"}, {"auge", data("2026-03-10", 13, 1, true, 20, "green"), "2026-03-10T10:00"}, {"ziel", data("2026-03-10", 113, 1, true, 60, "red"), "2026-03-10T10:00"}, {"nacht", data("2026-03-10", 13, 1, true, 60, "gold"), "2026-03-10T22:00"}, {"weg", OPEN, "2026-03-14T10:00"}};
    for (String[] x : s) { Mood m = at(x[1], x[2]);
      shot(c, StreakWidget.views(c, m, R.layout.w_small), 160, 150, x[0] + "_1"); shot(c, StreakWidget.flat(StreakWidget.views(c, m, R.layout.w_medium), m), 250, 110, x[0] + "_2a"); shot(c, StreakWidget.views(c, m, R.layout.w_medium), 340, 150, x[0] + "_2"); shot(c, StreakWidget.views(c, m, R.layout.w_large), 340, 290, x[0] + "_3"); shot(c, WordWidget.views(c, m), 160, 110, x[0] + "_4"); }
  }
  static void shot(Context c, RemoteViews r, int w, int h, String name) throws Exception {
    float d = c.getResources().getDisplayMetrics().density; int W = (int) (w * d), H = (int) (h * d); FrameLayout f = new FrameLayout(c); View v = r.apply(c, f); f.addView(v);
    f.measure(View.MeasureSpec.makeMeasureSpec(W, View.MeasureSpec.EXACTLY), View.MeasureSpec.makeMeasureSpec(H, View.MeasureSpec.EXACTLY)); f.layout(0, 0, W, H);
    Bitmap b = Bitmap.createBitmap(W, H, Bitmap.Config.ARGB_8888); f.draw(new Canvas(b)); try (FileOutputStream o = new FileOutputStream("build/widget/" + name + ".png")) { b.compress(Bitmap.CompressFormat.PNG, 100, o); }
    check(v, name, v instanceof ViewGroup ? H : 0, 0);
  }
  /** Kein Text darf abgeschnitten sein oder aus dem Widget ragen. */
  static void check(View v, String name, int H, int top) {
    if (v.getVisibility() != View.VISIBLE) return;
    if (v instanceof TextView) { TextView t = (TextView) v; assertTrue(name + ": „" + t.getText() + "“ ragt hinaus", top + v.getTop() >= 0 && top + v.getBottom() <= H + 1); if (t.getLayout() != null) assertTrue(name + ": „" + t.getText() + "“ Zeile fehlt", t.getLayout().getLineCount() <= t.getMaxLines() || t.getMaxLines() < 1);
      if (t.getLayout() != null) for (int i = 0; i < t.getLayout().getLineCount(); i++) assertEquals(name + ": „" + t.getText() + "“ gekürzt", 0, t.getLayout().getEllipsisCount(i)); }
    if (v instanceof ViewGroup) for (int i = 0; i < ((ViewGroup) v).getChildCount(); i++) check(((ViewGroup) v).getChildAt(i), name, H, top + v.getTop());
  }
}
