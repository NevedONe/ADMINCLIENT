package de.adminclient.client.gui;

import net.fabricmc.fabric.api.client.screen.v1.ScreenEvents;
import net.fabricmc.loader.api.FabricLoader;
import net.minecraft.client.Minecraft;
import net.minecraft.client.gui.Font;
import net.minecraft.client.gui.screens.Screen;
import net.minecraft.client.gui.screens.TitleScreen;

public final class TitleScreenBranding {
    private static final int RED = 0xFFE50924;
    private static final int DARK_RED = 0xFF790014;
    private static final int WHITE = 0xFFF2F2F2;
    private static final int MUTED = 0xFFA0A0A0;
    private static final int PANEL = 0xA0080808;
    private static final int GLOW = 0x50E50924;

    private TitleScreenBranding() {
    }

    public static void register() {
        ScreenEvents.AFTER_INIT.register((client, screen, width, height) -> {
            if (!(screen instanceof TitleScreen)) {
                return;
            }
            ScreenEvents.afterExtract(screen).register((s, g, mouseX, mouseY, tickDelta) -> draw(s, g));
        });
    }

    private static void draw(Screen screen, net.minecraft.client.gui.GuiGraphicsExtractor g) {
        Minecraft mc = Minecraft.getInstance();
        Font font = mc.font;

        String tagline = "PLAY DIFFERENT.";
        String version = "v" + modVersion();
        String hint = "Men\u00fc: Rechts-Shift";

        int logoSize = 34;
        int padX = 12;
        int lineH = 11;
        int textX = padX + logoSize + 10;
        int panelW = textX + Math.max(Math.max(font.width("ADMINCLIENT"), font.width(tagline)), font.width(version)) + padX;
        int panelH = Math.max(logoSize, 3 * lineH + 8) + 12;

        int x0 = 0;
        int y0 = 0;
        int x1 = panelW;
        int y1 = panelH;

        g.fill(x0 - 1, y0 - 1, x1 + 1, y1 + 1, GLOW);
        g.fill(x0, y0, x1, y1, PANEL);
        g.fill(x0, y0, x1, y0 + 2, RED);
        g.fill(x0, y1 - 2, x1, y1, DARK_RED);
        g.fill(x1, y0, x1 + 2, y1, DARK_RED);

        drawLogo(g, padX + 2, y0 + (panelH - logoSize) / 2 + 1, logoSize);

        int ty = y0 + 7;
        g.text(font, "ADMINCLIENT", textX, ty, RED, true);
        g.text(font, tagline, textX, ty + lineH + 1, WHITE, true);
        g.text(font, version, textX, ty + 2 * lineH + 2, MUTED, true);

        g.fill(screen.width - font.width(hint) - 10, 5, screen.width, 17, PANEL);
        g.text(font, hint, screen.width - font.width(hint) - 6, 8, WHITE, true);
    }

    private static void drawLogo(net.minecraft.client.gui.GuiGraphicsExtractor g, int x, int y, int size) {
        int u = size / 17;
        int r = RED;
        int d = DARK_RED;

        g.fill(x, y, x + size, y + u, r);
        g.fill(x, y, x + u, y + size, d);
        g.fill(x + size - u, y, x + size, y + size, d);
        g.fill(x, y + size - u, x + size, y + size, r);

        int cx = x + size / 2;
        int top = y + u * 3;
        int bottom = y + size - u * 3;
        for (int i = 0; i < 5; i++) {
            int inset = i * u;
            int segTop = top + i * (bottom - top) / 5;
            int segBottom = top + (i + 1) * (bottom - top) / 5;
            g.fill(cx - inset - u, segTop, cx - inset, segBottom, r);
            g.fill(cx + inset, segTop, cx + inset + u, segBottom, r);
        }
        g.fill(cx - u * 3, bottom, cx + u * 3, bottom + u, r);
    }

    private static String modVersion() {
        return FabricLoader.getInstance().getModContainer("adminclient")
                .map(c -> c.getMetadata().getVersion().getFriendlyString())
                .orElse("1.0");
    }
}
