package de.adminclient.client.gui;

import net.fabricmc.fabric.api.client.screen.v1.ScreenEvents;
import net.minecraft.client.Minecraft;
import net.minecraft.client.gui.Font;
import net.minecraft.client.gui.screens.Screen;
import net.minecraft.client.gui.screens.TitleScreen;

public final class TitleScreenBranding {
    private static final int RED = 0xFFE50924;
    private static final int WHITE = 0xFFF2F2F2;
    private static final int MUTED = 0xFFB0B0B0;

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

        int x = 6;
        int y = screen.height - 34;
        g.text(font, UiText.c("ADMINCLIENT"), x, y, WHITE, true);
        g.text(font, UiText.c("PLAY DIFFERENT. \u00b7 v" + modVersion()), x, y + 12, RED, true);

        String hint = "Men\u00fc: Rechts-Shift";
        g.text(font, UiText.c(hint), screen.width - UiText.width(font, hint) - 6, 6, MUTED, true);
    }

    private static String modVersion() {
        return net.fabricmc.loader.api.FabricLoader.getInstance().getModContainer("adminclient")
                .map(c -> c.getMetadata().getVersion().getFriendlyString())
                .orElse("1.0");
    }
}
