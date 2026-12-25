package de.daruma.express;

import android.Manifest;
import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.BitmapFactory;
import android.os.Build;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.ZoneId;
import org.json.JSONObject;

/** Weckt die Widgets, wenn sich ihre Stimmung ändert (Mitternacht, morgens, abends), und erinnert einmal am Tag. */
public class Clock extends BroadcastReceiver {
  static final String TICK = "tick", REMIND = "remind", CHANNEL = "serie";

  @Override public void onReceive(Context c, Intent i) {
    if (REMIND.equals(i.getAction())) remind(c);
    StreakWidget.refresh(c); plan(c);
  }

  static void plan(Context c) {
    LocalDateTime now = LocalDateTime.now();
    set(c, TICK, next(now, LocalTime.of(0, 0, 30), LocalTime.of(5, 0, 30), LocalTime.of(11, 0, 30), LocalTime.of(18, 0, 30), LocalTime.of(21, 0, 30), LocalTime.of(22, 0, 30), LocalTime.of(23, 0, 30)));
    set(c, REMIND, next(now, remindAt(c)));
  }
  static LocalDateTime next(LocalDateTime now, LocalTime... ts) {
    LocalDateTime best = null;
    for (LocalTime t : ts) { LocalDateTime x = now.toLocalDate().atTime(t); if (!x.isAfter(now)) x = x.plusDays(1); if (best == null || x.isBefore(best)) best = x; }
    return best;
  }
  private static LocalTime remindAt(Context c) {
    try { return LocalTime.parse(new JSONObject(Store.read(c, Store.WIDGET)).getString("remind")); } catch (Exception e) { return LocalTime.of(19, 0); }
  }
  private static void set(Context c, String action, LocalDateTime at) {
    AlarmManager a = c.getSystemService(AlarmManager.class);
    a.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at.atZone(ZoneId.systemDefault()).toInstant().toEpochMilli(),
        PendingIntent.getBroadcast(c, 0, new Intent(c, Clock.class).setAction(action), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE));
  }

  static void remind(Context c) {
    Mood m = Mood.of(Store.read(c, Store.WIDGET), LocalDateTime.now());
    if (!m.started || m.done) return;
    if (Build.VERSION.SDK_INT >= 33 && c.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) return;
    NotificationManager n = c.getSystemService(NotificationManager.class);
    n.createNotificationChannel(new NotificationChannel(CHANNEL, c.getString(R.string.ch_name), NotificationManager.IMPORTANCE_DEFAULT));
    String t = m.streak > 1 ? m.streak + " Tage stehen auf dem Spiel" : m.lost ? "Dein Daruma ist umgefallen" : "Dein Daruma wartet";
    n.notify(1, new Notification.Builder(c, CHANNEL).setSmallIcon(R.drawable.ic_note).setColor(0xFFD02338).setContentTitle(t).setContentText(m.msg)
        .setLargeIcon(BitmapFactory.decodeResource(c.getResources(), StreakWidget.res(c, "d_" + m.color + "_" + m.img))).setAutoCancel(true).setContentIntent(StreakWidget.open(c, "lesson")).build());
  }
  static void clear(Context c) { c.getSystemService(NotificationManager.class).cancel(1); }
}
