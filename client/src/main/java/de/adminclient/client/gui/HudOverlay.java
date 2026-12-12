package de.adminclient.client.gui;

import de.adminclient.AdminClient;
import net.fabricmc.fabric.api.client.rendering.v1.hud.HudElementRegistry;
import net.fabricmc.fabric.api.client.rendering.v1.hud.VanillaHudElements;
import net.minecraft.client.DeltaTracker;
import net.minecraft.client.Minecraft;
import net.minecraft.client.gui.Font;
import net.minecraft.client.gui.GuiGraphicsExtractor;
import net.minecraft.client.player.LocalPlayer;
import net.minecraft.resources.Identifier;

public final class HudOverlay {
    private static final int RED = 0xFFe50924;
    private static final int WHITE = 0xFFF2F2F2;
    private static final Identifier HUD_ID = Identifier.fromNamespaceAndPath("adminclient", "hud");

    private HudOverlay() {
    }

    public static void register() {
        HudElementRegistry.attachElementBefore(VanillaHudElements.CHAT, HUD_ID, HudOverlay::extract);
    }

    private static void extract(GuiGraphicsExtractor graphics, DeltaTracker tickCounter) {
        Minecraft client = Minecraft.getInstance();
        LocalPlayer player = client.player;
        if (player == null || client.gui.screen() != null) {
            return;
        }

        Font font = client.font;
        int y = 6;

        if (AdminClient.CONFIG.fpsCounter) {
            int fps = client.getFps();
            graphics.text(font, "ADMINCLIENT", 6, y, RED, true);
            graphics.text(font, fps + " FPS", 6 + font.width("ADMINCLIENT") + 6, y, WHITE, true);
            y += 12;
        }

        if (AdminClient.CONFIG.coordinates) {
            String coords = "XYZ " + player.blockPosition().getX() + " / " + player.blockPosition().getY() + " / " + player.blockPosition().getZ();
            graphics.text(font, coords, 6, y, WHITE, true);
        }
    }
}
