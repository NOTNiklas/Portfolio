package de.daruma.express;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import org.json.JSONArray;
import org.json.JSONObject;

/** Was das Widget gerade zeigen soll. Rechnet aus dem letzten Stand der App und der Uhr, auch wenn die App Tage lang zu war. */
final class Mood {
  static final String[] DAYS = {"Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"};
  String img = "e0", bg = "morgen", msg = "", color = "red", word = "桜", kana = "さくら", de = "Kirschblüte";
  int streak, due, xp, goal = 50;
  boolean done, dark, lost, saved, started;
  final int[] week = new int[7];
  final String[] letters = new String[7];

  static Mood of(String json, LocalDateTime now) {
    Mood m = new Mood();
    LocalDate today = now.toLocalDate();
    int h = now.getHour(), n = (int) (today.toEpochDay() % 1000);
    for (int i = 0; i < 7; i++) m.letters[i] = DAYS[today.minusDays(6 - i).getDayOfWeek().getValue() - 1];
    JSONObject d = null;
    try { if (json != null) d = new JSONObject(json); } catch (Exception ignored) { }
    if (d == null) { m.msg = "Steig ein, der Zug wartet."; return m; }
    m.started = true;
    LocalDate day = date(d.optString("day"), today);
    int shift = (int) Math.max(0, ChronoUnit.DAYS.between(day, today));
    m.color = d.optString("color", "red"); m.goal = d.optInt("goal", 50); m.due = d.optInt("due"); m.streak = d.optInt("streak");
    m.done = shift == 0 && d.optBoolean("done"); m.xp = shift == 0 ? d.optInt("xp") : 0;
    JSONArray w = d.optJSONArray("week");
    for (int i = 0; i < 7; i++) m.week[i] = w != null && i + shift < 7 ? w.optInt(i + shift) : 0;
    JSONArray ws = d.optJSONArray("words"), x = ws == null || ws.length() == 0 ? null : ws.optJSONArray(shift % ws.length());
    if (x != null) { m.word = x.optString(0); m.kana = x.optString(1); m.de = x.optString(2); }
    // Verpasste Tage: Omamori fangen sie ab, sonst ist die Serie weg
    int was = m.streak;
    if (!d.isNull("last") && m.streak > 0 && !m.done) {
      LocalDate last = date(d.optString("last"), today);
      int gap = (int) ChronoUnit.DAYS.between(last, today) - 1;
      if (gap > d.optInt("freeze")) { m.lost = true; m.streak = 0; }
      else for (int i = 1; i <= gap; i++) { m.saved = true; if (6 - i >= 0) m.week[6 - i] = 2; }
    }
    if (m.done && m.xp >= m.goal) {
      boolean late = h >= 21 || h < 5;
      m.img = late ? "sleep" : "e2"; m.bg = late ? "nacht" : "gold".equals(m.color) ? "ziel2" : "ziel";
      m.msg = late ? "おやすみ! Gute Nacht." : pick(n, "Tagesziel geschafft!", "Beide Augen offen. すごい!", "Heute hast du geliefert.");
    } else if (m.done) {
      int left = m.goal - m.xp; m.img = "e1"; m.bg = "blue".equals(m.color) ? "morgen" : "auge";
      m.msg = "Noch " + left + (left == 1 ? " Punkt" : " Punkte") + " fürs zweite Auge";
    } else if (m.lost) {
      m.img = "fallen"; m.bg = "grau"; m.msg = pick(n, "Umgefallen. Hilfst du mir hoch?", "Hinfallen, aufstehen, weiter.", was + " Tage waren stark. Neuer Anlauf?");
    } else if (h >= 18 && m.streak > 0) {
      m.img = "worry"; m.bg = "abend"; int left = 24 - h;
      m.msg = h >= 21 ? "Nur noch " + left + (left == 1 ? " Stunde!" : " Stunden!") : pick(n, "Der letzte Zug fährt bald!", "Du kommst doch noch, oder?", "Drei Minuten für deine Serie?");
    } else {
      m.msg = m.saved ? "Dein Omamori hat die Serie gerettet." : m.streak == 0 ? pick(n, "Heute ist ein guter Tag 1.", "Ich hätte gern ein Auge.") : pick(n, "Mal mir das erste Auge!", "Einsteigen, bitte!", "おはよう! Kurz üben?".replace("おはよう!", h < 11 ? "おはよう!" : "こんにちは!"), "Ich sehe noch nichts …");
    }
    m.dark = m.bg.equals("abend") || m.bg.equals("nacht");
    return m;
  }

  String tage() { return streak == 1 ? "Tag" : "Tage"; }
  String days() { return streak == 1 ? "Tag in Folge" : "Tage in Folge"; }

  private static String pick(int n, String... s) { return s[n % s.length]; }
  private static LocalDate date(String s, LocalDate or) { try { return LocalDate.parse(s); } catch (Exception e) { return or; } }
}
