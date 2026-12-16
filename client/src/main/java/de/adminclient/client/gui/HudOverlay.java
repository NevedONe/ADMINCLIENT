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
    private static final int MUTED = 0xFFB0B0B0;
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
        if (yaw >= 315 || yaw < 45) return "S\u00fcden";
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

        java.util.List<String[]> lines = new java.util.ArrayList<>();
        if (AdminClient.CONFIG.fpsCounter) {
            lines.add(new String[]{"FPS", String.valueOf(client.getFps())});
        }
        if (AdminClient.CONFIG.coordinates) {
            BlockPos pos = player.blockPosition();
            lines.add(new String[]{"XYZ", pos.getX() + " / " + pos.getY() + " / " + pos.getZ()});
        }
        if (AdminClient.CONFIG.direction) {
            lines.add(new String[]{"Blick", direction(player)});
        }
        if (AdminClient.CONFIG.biome) {
            String biome = client.level != null
                    ? client.level.getBiome(player.blockPosition()).unwrapKey()
                        .map((k) -> k.identifier().getPath())
                        .orElse("unbekannt")
                    : "unbekannt";
            lines.add(new String[]{"Biom", biome});
        }
        if (AdminClient.CONFIG.serverInfo) {
            lines.add(new String[]{"Server", serverLine(client)});
        }
        if (AdminClient.CONFIG.sessionTime) {
            lines.add(new String[]{"Session", sessionTime()});
        }

        if (lines.isEmpty()) {
            return;
        }

        int x = 6;
        int y = 6;
        graphics.text(font, UiText.c("ADMINCLIENT"), x, y, RED, true);
        y += 12;
        for (String[] line : lines) {
            String label = line[0] + ": ";
            graphics.text(font, UiText.c(label), x, y, MUTED, true);
            graphics.text(font, UiText.c(line[1]), x + UiText.width(font, label), y, WHITE, true);
            y += 12;
        }
    }
}
