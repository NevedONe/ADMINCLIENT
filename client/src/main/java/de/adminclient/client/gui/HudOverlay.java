package de.adminclient.client.gui;

import de.adminclient.AdminClient;
import de.adminclient.client.compat.PlatformCompat;
import net.fabricmc.fabric.api.client.rendering.v1.hud.HudElementRegistry;
import net.fabricmc.fabric.api.client.rendering.v1.hud.VanillaHudElements;
import net.minecraft.client.DeltaTracker;
import net.minecraft.client.Minecraft;
import net.minecraft.client.gui.Font;
import net.minecraft.client.gui.GuiGraphicsExtractor;
import net.minecraft.client.multiplayer.ServerData;
import net.minecraft.client.player.LocalPlayer;
import net.minecraft.core.BlockPos;
import net.minecraft.resources.Identifier;

public final class HudOverlay {
    private static final int RED = 0xFFe50924;
    private static final int WHITE = 0xFFF2F2F2;
    private static final int PANEL_BG = 0x900A0A0C;
    private static final int PANEL_LINE = 0x50e50924;
    private static final Identifier HUD_ID = Identifier.fromNamespaceAndPath("adminclient", "hud");

    private static final long SESSION_START = System.currentTimeMillis();

    private HudOverlay() {
    }

    public static void register() {
        HudElementRegistry.attachElementBefore(VanillaHudElements.CHAT, HUD_ID, HudOverlay::extract);
    }

    private static String direction(LocalPlayer player) {
        float yaw = player.getYRot() % 360.0f;
        if (yaw < 0) yaw += 360.0f;
        if (yaw >= 315 || yaw < 45) return "Süden";
        if (yaw < 135) return "Westen";
        if (yaw < 225) return "Norden";
        return "Osten";
    }

    private static String serverLine(Minecraft client) {
        if (client.hasSingleplayerServer()) {
            return "Einzelspieler";
        }
        ServerData data = client.getCurrentServer();
        if (data != null && data.ip != null && !data.ip.isBlank()) {
            return data.ip;
        }
        return "Nicht verbunden";
    }

    private static String sessionTime() {
        long s = (System.currentTimeMillis() - SESSION_START) / 1000L;
        long h = s / 3600L;
        long m = (s % 3600L) / 60L;
        long sec = s % 60L;
        if (h > 0) {
            return String.format("%dh %02dm", h, m);
        }
        return String.format("%d:%02d:%02d", m, sec);
    }

    private static void extract(GuiGraphicsExtractor graphics, DeltaTracker tickCounter) {
        Minecraft client = Minecraft.getInstance();
        LocalPlayer player = client.player;
        if (player == null || PlatformCompat.currentScreen(client) != null) {
            return;
        }

        Font font = client.font;

        java.util.List<String> lines = new java.util.ArrayList<>();
        if (AdminClient.CONFIG.fpsCounter) {
            lines.add("\u00a7cADMINCLIENT \u00a7f\u00bb \u00a7c" + client.getFps() + " FPS");
        }
        if (AdminClient.CONFIG.coordinates) {
            BlockPos pos = player.blockPosition();
            lines.add("\u00a7fXYZ \u00a77" + pos.getX() + " \u00a7f/ \u00a77" + pos.getY() + " \u00a7f/ \u00a77" + pos.getZ());
        }
        if (AdminClient.CONFIG.direction) {
            lines.add("\u00a7fBlick \u00a77" + direction(player));
        }
        if (AdminClient.CONFIG.biome) {
            String biome = client.level != null
                    ? client.level.getBiome(player.blockPosition()).unwrapKey()
                        .map((k) -> k.identifier().getPath())
                        .orElse("unbekannt")
                    : "unbekannt";
            lines.add("\u00a7fBiom \u00a77" + biome);
        }
        if (AdminClient.CONFIG.serverInfo) {
            lines.add("\u00a7fServer \u00a77" + serverLine(client));
        }
        if (AdminClient.CONFIG.sessionTime) {
            lines.add("\u00a7fSession \u00a77" + sessionTime());
        }

        if (lines.isEmpty()) {
            return;
        }

        int textW = 0;
        for (String line : lines) {
            textW = Math.max(textW, font.width(line));
        }
        int padX = 8;
        int padY = 6;
        int lineH = 12;
        int w = textW + padX * 2 + 3;
        int h = lines.size() * lineH + padY * 2 - 3;

        graphics.fill(0, 0, w, h, PANEL_BG);
        graphics.fill(0, 0, 2, h, RED);
        graphics.fill(2, 0, w, 1, PANEL_LINE);
        graphics.fill(2, h - 1, w, h, PANEL_LINE);

        int y = padY + 1;
        for (String line : lines) {
            graphics.text(font, line, padX + 3, y, WHITE, true);
            y += lineH;
        }
    }
}
