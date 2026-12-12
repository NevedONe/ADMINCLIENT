package de.adminclient.client.gui;

import de.adminclient.AdminClient;
import net.fabricmc.fabric.api.client.rendering.v1.HudRenderCallback;
import net.minecraft.client.Minecraft;
import net.minecraft.client.gui.Font;
import net.minecraft.client.gui.GuiGraphics;
import net.minecraft.client.player.LocalPlayer;
import net.minecraft.network.chat.Component;

public final class HudOverlay {
    private static final int RED = 0xFFe50924;
    private static final int WHITE = 0xFFF2F2F2;

    private HudOverlay() {
    }

    public static void register() {
        HudRenderCallback.EVENT.register((context, tickCounter) -> {
            Minecraft client = Minecraft.getInstance();
            LocalPlayer player = client.player;
            if (player == null || client.screen != null) {
                return;
            }

            Font font = client.font;
            int y = 6;

            if (AdminClient.CONFIG.fpsCounter) {
                int fps = client.getFps();
                context.drawString(font, Component.literal("ADMINCLIENT"), 6, y, RED, true);
                context.drawString(font, Component.literal(fps + " FPS"), 6 + font.width("ADMINCLIENT") + 6, y, WHITE, true);
                y += 12;
            }

            if (AdminClient.CONFIG.coordinates) {
                String coords = "XYZ " + player.blockPosition().getX() + " / " + player.blockPosition().getY() + " / " + player.blockPosition().getZ();
                context.drawString(font, Component.literal(coords), 6, y, WHITE, true);
            }
        });
    }
}
