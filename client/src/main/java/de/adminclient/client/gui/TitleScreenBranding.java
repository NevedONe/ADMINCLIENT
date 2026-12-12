package de.adminclient.client.gui;

import net.fabricmc.fabric.api.client.screen.v1.ScreenEvents;
import net.fabricmc.loader.api.FabricLoader;
import net.minecraft.client.Minecraft;
import net.minecraft.client.gui.Font;
import net.minecraft.client.gui.screens.Screen;
import net.minecraft.client.gui.screens.TitleScreen;

public final class TitleScreenBranding {
    private static final int RED = 0xFFE50924;
    private static final int WHITE = 0xFFF2F2F2;
    private static final int GRAY = 0xFFA0A0A0;
    private static final int PANEL = 0x94080808;
    private static final int ACCENT = 0xFFE50924;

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

        int wName = font.width("ADMINCLIENT");
        int wTag = font.width(tagline);
        int wVer = font.width(version);
        int panelW = Math.max(wName, Math.max(wTag, wVer)) + 18;
        int panelH = 42;

        g.fill(0, 0, panelW, panelH, PANEL);
        g.fill(0, 0, 2, panelH, ACCENT);
        g.text(font, "ADMINCLIENT", 10, 8, RED, true);
        g.text(font, tagline, 10, 20, WHITE, true);
        g.text(font, version, 10, 31, GRAY, true);

        g.text(font, hint, screen.width - font.width(hint) - 6, 6, GRAY, true);
    }

    private static String modVersion() {
        return FabricLoader.getInstance().getModContainer("adminclient")
                .map(c -> c.getMetadata().getVersion().getFriendlyString())
                .orElse("1.0");
    }
}
