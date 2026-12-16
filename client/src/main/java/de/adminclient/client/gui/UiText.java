package de.adminclient.client.gui;

import net.minecraft.client.gui.Font;
import net.minecraft.network.chat.Component;
import net.minecraft.network.chat.FontDescription;
import net.minecraft.resources.Identifier;

/**
 * Echte Schrift fuer alle ADMINCLIENT-Oberflaechen: Der Text wird ueber einen
 * eigenen TTF-Font ("adminclient:ui", gebuendelte Inter) gerendert statt ueber
 * die Pixel-Schrift von Minecraft. Zeichnen ganz normal mit
 * g.text(font, UiText.c("..."), x, y, farbe).
 */
public final class UiText {
    public static final FontDescription UI_FONT =
            new FontDescription.Resource(Identifier.fromNamespaceAndPath("adminclient", "ui"));

    private UiText() {
    }

    /** Component mit ADMINCLIENT-Font (Farbe bleibt der color-Parameter des text()-Aufrufs). */
    public static Component c(String text) {
        return Component.literal(text).withStyle((s) -> s.withFont(UI_FONT));
    }

    /** Textbreite konsistent zur echten Schrift messen (Layout, Centering, Chips). */
    public static int width(Font font, String text) {
        return font.width(c(text));
    }
}
