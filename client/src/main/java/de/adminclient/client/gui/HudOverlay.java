package de.adminclient.client.gui;

import de.adminclient.AdminClient;
import net.fabricmc.fabric.api.client.rendering.v1.HudRenderCallback;
import net.minecraft.client.MinecraftClient;
import net.minecraft.client.font.TextRenderer;
import net.minecraft.client.gui.DrawContext;
import net.minecraft.client.network.ClientPlayerEntity;
import net.minecraft.text.Text;

public final class HudOverlay {
    private static final int RED = 0xFFe50924;
    private static final int WHITE = 0xFFF2F2F2;

    private HudOverlay() {
    }

    public static void register() {
        HudRenderCallback.EVENT.register((context, tickCounter) -> {
            MinecraftClient client = MinecraftClient.getInstance();
            ClientPlayerEntity player = client.player;
            if (player == null || client.currentScreen != null) {
                return;
            }

            TextRenderer tr = client.textRenderer;
            int y = 6;

            if (AdminClient.CONFIG.fpsCounter) {
                int fps = client.getCurrentFps();
                context.drawTextWithShadow(tr, Text.literal("ADMINCLIENT"), 6, y, RED);
                context.drawTextWithShadow(tr, Text.literal(fps + " FPS"), 6 + tr.getWidth("ADMINCLIENT") + 6, y, WHITE);
                y += 12;
            }

            if (AdminClient.CONFIG.coordinates) {
                String coords = "XYZ " + player.getBlockX() + " / " + player.getBlockY() + " / " + player.getBlockZ();
                context.drawTextWithShadow(tr, Text.literal(coords), 6, y, WHITE);
            }
        });
    }
}
