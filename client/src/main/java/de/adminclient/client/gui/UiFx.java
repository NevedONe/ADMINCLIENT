package de.adminclient.client.gui;

import net.minecraft.client.gui.GuiGraphicsExtractor;
import net.minecraft.resources.Identifier;

/**
 * Premium-Zeichenhelfer fuer die ADMINCLIENT-GUIs.
 * Nutzt ausschliesslich fill()/text() — damit identisch auf allen unterstuetzten MC-Versionen.
 */
public final class UiFx {
    private UiFx() {
    }

    /** Zwei Farben interpolieren (ARGB). t=0 -> a, t=1 -> b. */
    public static int blend(int a, int b, float t) {
        if (t <= 0f) {
            return a;
        }
        if (t >= 1f) {
            return b;
        }
        int aa = (a >>> 24) & 0xFF, ab = (a >>> 16) & 0xFF, ag = (a >>> 8) & 0xFF, ar = a & 0xFF;
        int ba = (b >>> 24) & 0xFF, bb = (b >>> 16) & 0xFF, bg = (b >>> 8) & 0xFF, br = b & 0xFF;
        int ca = Math.round(aa + (ba - aa) * t);
        int cb = Math.round(ab + (bb - ab) * t);
        int cg = Math.round(ag + (bg - ag) * t);
        int cr = Math.round(ar + (br - ar) * t);
        return (ca << 24) | (cb << 16) | (cg << 8) | cr;
    }

    /** Vertikaler Verlauf aus Streifen (API-sicher auf allen Versionen). */
    public static void vGradient(GuiGraphicsExtractor g, int x0, int y0, int x1, int y1, int top, int bottom) {
        int steps = Math.max(1, Math.min(40, (y1 - y0)));
        float stepH = (y1 - y0) / (float) steps;
        for (int i = 0; i < steps; i++) {
            float t = i / (float) (steps - 1 < 1 ? 1 : steps - 1);
            int c = blend(top, bottom, t);
            int sy = y0 + Math.round(i * stepH);
            int ey = y0 + Math.round((i + 1) * stepH);
            if (i == steps - 1) {
                ey = y1;
            }
            g.fill(x0, sy, x1, ey, c);
        }
    }

    /** Horizontaler Verlauf aus Streifen. */
    public static void hGradient(GuiGraphicsExtractor g, int x0, int y0, int x1, int y1, int left, int right) {
        int steps = Math.max(1, Math.min(40, (x1 - x0)));
        float stepW = (x1 - x0) / (float) steps;
        for (int i = 0; i < steps; i++) {
            float t = i / (float) (steps - 1 < 1 ? 1 : steps - 1);
            int c = blend(left, right, t);
            int sx = x0 + Math.round(i * stepW);
            int ex = x0 + Math.round((i + 1) * stepW);
            if (i == steps - 1) {
                ex = x1;
            }
            g.fill(sx, y0, ex, y1, c);
        }
    }

    /** Abgerundetes Rechteck (Stufen-Ecken, sieht geglaettet aus). */
    public static void rrect(GuiGraphicsExtractor g, int x0, int y0, int x1, int y1, int r, int fill) {
        if (r < 2 || x1 - x0 < r * 2 + 2 || y1 - y0 < r * 2 + 2) {
            g.fill(x0, y0, x1, y1, fill);
            return;
        }
        g.fill(x0 + r, y0, x1 - r, y1, fill);
        g.fill(x0, y0 + r, x0 + r, y1 - r, fill);
        g.fill(x1 - r, y0 + r, x1, y1 - r, fill);
        // Eck-Stufen fuer weiche Rundung
        int s = Math.max(1, r / 3);
        // oben links
        g.fill(x0 + s, y0 + s, x0 + r, y0 + r, fill);
        // oben rechts
        g.fill(x1 - r, y0 + s, x1 - s, y0 + r, fill);
        // unten links
        g.fill(x0 + s, y1 - r, x0 + r, y1 - s, fill);
        // unten rechts
        g.fill(x1 - r, y1 - r, x1 - s, y1 - s, fill);
    }

    /** Weicher Schatten unter einem Panel. */
    public static void shadow(GuiGraphicsExtractor g, int x0, int y0, int x1, int y1, int r) {
        int a = 0x66000000;
        rrect(g, x0 + 3, y0 + 4, x1 + 3, y1 + 4, r, a);
        rrect(g, x0 + 1, y0 + 2, x1 + 1, y1 + 2, r, 0x44000000);
    }

    /** Umrandung eines abgerundeten Rechtecks (1-2 px). */
    public static void rrectBorder(GuiGraphicsExtractor g, int x0, int y0, int x1, int y1, int r, int color) {
        rrectBorder(g, x0, y0, x1, y1, r, color, 1);
    }

    public static void rrectBorder(GuiGraphicsExtractor g, int x0, int y0, int x1, int y1, int r, int color, int t) {
        // oberer Rand
        g.fill(x0 + r, y0, x1 - r, y0 + t, color);
        // unterer Rand
        g.fill(x0 + r, y1 - t, x1 - r, y1, color);
        // linker Rand
        g.fill(x0, y0 + r, x0 + t, y1 - r, color);
        // rechter Rand
        g.fill(x1 - t, y0 + r, x1, y1 - r, color);
    }

    /** Gluehender roter Balken (fuer Header-Akzente). */
    public static void glowLine(GuiGraphicsExtractor g, int x0, int y0, int x1, int coreColor) {
        g.fill(x0, y0, x1, y0 + 2, coreColor);
        g.fill(x0, y0 + 2, x1, y0 + 4, blend(coreColor, 0x00000000, 0.7f));
        g.fill(x0, y0 - 1, x1, y0, blend(coreColor, 0x00000000, 0.8f));
    }

    /** easeOutCubic fuer oeffnungs-Animationen. */
    public static float easeOut(float t) {
        float c = Math.max(0f, Math.min(1f, t));
        float inv = 1f - c;
        return 1f - inv * inv * inv;
    }

    /** Echtes PNG-Icon (gebündelte Lucide-Icons) zeichnen, z. B. icon(g, "mods", x, y, 18). */
    public static void icon(GuiGraphicsExtractor g, String name, int x, int y, int size) {
        Identifier tex = Identifier.fromNamespaceAndPath("adminclient", "textures/gui/icons/" + name + ".png");
        g.blit(tex, x, y, x + size, y + size, 0f, 1f, 0f, 1f);
    }
}
