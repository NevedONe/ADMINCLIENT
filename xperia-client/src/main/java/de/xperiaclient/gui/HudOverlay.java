package de.xperiaclient.gui;

import de.xperiaclient.XperiaClient;
import de.xperiaclient.compat.PlatformCompat;
import net.fabricmc.fabric.api.client.rendering.v1.hud.HudElementRegistry;
import net.fabricmc.fabric.api.client.rendering.v1.hud.VanillaHudElements;
import net.minecraft.client.DeltaTracker;
import net.minecraft.client.Minecraft;
import net.minecraft.client.gui.Font;
import net.minecraft.client.gui.GuiGraphicsExtractor;
import net.minecraft.client.multiplayer.ServerData;
import net.minecraft.client.player.LocalPlayer;
import net.minecraft.core.BlockPos;
import net.minecraft.network.chat.Component;
import net.minecraft.resources.Identifier;

import java.util.ArrayList;
import java.util.List;

public final class HudOverlay {
    private static final Identifier HUD_ID = Identifier.fromNamespaceAndPath("xperia", "hud");
    private static final long SESSION_START = System.currentTimeMillis();

    private HudOverlay() {
    }

    public static void register() {
        HudElementRegistry.attachElementBefore(VanillaHudElements.CHAT, HUD_ID, HudOverlay::extract);
    }

    private static String serverLine(Minecraft client) {
        if (client.hasSingleplayerServer()) return "Singleplayer";
        ServerData data = client.getCurrentServer();
        if (data != null && data.ip != null && !data.ip.isBlank()) return data.ip;
        return "Offline";
    }

    private static String sessionTime() {
        long seconds = (System.currentTimeMillis() - SESSION_START) / 1000L;
        long hours = seconds / 3600L;
        long minutes = (seconds % 3600L) / 60L;
        long secs = seconds % 60L;
        if (hours > 0) return String.format("%dh %02dm", hours, minutes);
        return String.format("%d:%02d", minutes, secs);
    }

    private static void extract(GuiGraphicsExtractor graphics, DeltaTracker tickCounter) {
        if (!XperiaClient.CONFIG.hudEnabled) return;
        Minecraft client = Minecraft.getInstance();
        LocalPlayer player = client.player;
        if (player == null || PlatformCompat.currentScreen(client) != null) return;
        List<String> lines = new ArrayList<>();
        if (XperiaClient.CONFIG.fpsCounter) lines.add("FPS: " + client.getFps());
        if (XperiaClient.CONFIG.coordinates) {
            BlockPos pos = player.blockPosition();
            lines.add("XYZ: " + pos.getX() + " / " + pos.getY() + " / " + pos.getZ());
        }
        if (XperiaClient.CONFIG.serverInfo) lines.add("Server: " + serverLine(client));
        if (XperiaClient.CONFIG.sessionTime) lines.add("Session: " + sessionTime());
        if (lines.isEmpty()) return;
        Font font = client.font;
        int y = 6;
        graphics.text(font, Component.literal("XPERIA"), 6, y, 0xFF42F58B, true);
        y += 12;
        for (String line : lines) {
            graphics.text(font, Component.literal(line), 6, y, 0xFFF4F8F5, true);
            y += 12;
        }
    }
}
