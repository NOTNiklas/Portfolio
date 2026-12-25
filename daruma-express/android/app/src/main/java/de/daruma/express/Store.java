package de.daruma.express;

import android.content.Context;
import android.util.AtomicFile;
import java.io.File;
import java.io.FileOutputStream;
import java.nio.charset.StandardCharsets;

/** Zwei kleine Dateien: der ganze Spielstand und der Auszug für die Widgets. */
final class Store {
  static final String STATE = "stand.json", WIDGET = "widget.json";
  static synchronized String read(Context c, String name) {
    try { return new String(new AtomicFile(new File(c.getFilesDir(), name)).readFully(), StandardCharsets.UTF_8); } catch (Exception e) { return null; }
  }
  static synchronized void write(Context c, String name, String text) {
    AtomicFile f = new AtomicFile(new File(c.getFilesDir(), name)); FileOutputStream o = null;
    try { o = f.startWrite(); o.write(text.getBytes(StandardCharsets.UTF_8)); f.finishWrite(o); } catch (Exception e) { if (o != null) f.failWrite(o); }
  }
}
