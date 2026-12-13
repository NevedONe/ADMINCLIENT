package de.adminclient.client.gui;

import de.adminclient.AdminClient;
import de.adminclient.client.compat.PlatformCompat;
import net.minecraft.client.Minecraft;
import net.minecraft.client.input.MouseButtonEvent;
import net.minecraft.client.gui.GuiGraphicsExtractor;
import net.minecraft.client.gui.components.Button;
import net.minecraft.client.gui.screens.Screen;
import net.minecraft.network.chat.Component;

import java.util.ArrayList;
import java.util.List;
import java.util.function.BooleanSupplier;

public class AdminScreen extends Screen {
    private static final int RED = 0xFFe50924;
    private static final int DARK_RED = 0xFF790014;
    private static final int PANEL = 0xF50a0a0a;
    private static final int PANEL_EDGE = 0xCC14060a;
    private static final int HOVER = 0x40e50924;
    private static final int MUTED = 0xFF9a9a9a;
    private static final int WHITE = 0xFFF2f2f2;
    private static final int ICON = 0xFFd8d8d8;

    private static final String STORE_URL = "https://nevedone.github.io/zwischen-schule-liebe-gaming/adminclient/store.html";

    private static final int PANEL_W = 340;
    private static final int HEADER_H = 42;
    private static final int CONTENT_H = 138;
    private static final int BAR_H = 64;
    private static final int PANEL_H = HEADER_H + CONTENT_H + BAR_H;

    private static final int ICON_SIZE = 38;

    private enum IconId { MODS, OPTIONEN, STORE, SCHLIESSEN }

    private record IconBtn(IconId id, int x, int y, String label) {}

    private final List<IconBtn> iconButtons = new ArrayList<>();
    private IconId hoverIcon = null;

    private int top;
    private int left;

    public AdminScreen() {
        super(Component.literal("ADMINCLIENT"));
    }

    @Override
    protected void init() {
        iconButtons.clear();
        left = this.width / 2 - PANEL_W / 2;
        top = Math.max(30, this.height / 2 - PANEL_H / 2);

        int contentTop = top + HEADER_H;
        int cx = this.width / 2;
        int colL = cx - 163;
        int colR = cx + 7;
        int rowH = 30;

        addToggle("FPS", colL, contentTop + 14, () -> AdminClient.CONFIG.fpsCounter, v -> AdminClient.CONFIG.fpsCounter = v);
        addToggle("Koordinaten", colR, contentTop + 14, () -> AdminClient.CONFIG.coordinates, v -> AdminClient.CONFIG.coordinates = v);
        addToggle("Blickrichtung", colL, contentTop + 14 + rowH, () -> AdminClient.CONFIG.direction, v -> AdminClient.CONFIG.direction = v);
        addToggle("Biom", colR, contentTop + 14 + rowH, () -> AdminClient.CONFIG.biome, v -> AdminClient.CONFIG.biome = v);
        addToggle("Server-Info", colL, contentTop + 14 + 2 * rowH, () -> AdminClient.CONFIG.serverInfo, v -> AdminClient.CONFIG.serverInfo = v);
        addToggle("Session-Zeit", colR, contentTop + 14 + 2 * rowH, () -> AdminClient.CONFIG.sessionTime, v -> AdminClient.CONFIG.sessionTime = v);
        addToggle("Fullbright", colL, contentTop + 14 + 3 * rowH, () -> AdminClient.CONFIG.fullbright, v -> {
            AdminClient.CONFIG.fullbright = v;
            applyFullbright(this.minecraft, v);
        });

        int barTop = contentTop + CONTENT_H;
        int gap = 18;
        int rowW = 4 * ICON_SIZE + 3 * gap;
        int ix = this.width / 2 - rowW / 2;
        String[] labels = {"MODS", "OPTIONEN", "STORE", "SCHLIESSEN"};
        IconId[] ids = {IconId.MODS, IconId.OPTIONEN, IconId.STORE, IconId.SCHLIESSEN};
        for (int i = 0; i < 4; i++) {
            iconButtons.add(new IconBtn(ids[i], ix + i * (ICON_SIZE + gap), barTop + 8, labels[i]));
        }
    }

    private void addToggle(String name, int x, int y, BooleanSupplier get, java.util.function.Consumer<Boolean> set) {
        Button button = Button.builder(toggleLabel(name, get.getAsBoolean()), (b) -> {
            boolean now = !get.getAsBoolean();
            set.accept(now);
            AdminClient.CONFIG.save();
            b.setMessage(toggleLabel(name, now));
        }).bounds(x, y, 156, 20).build();
        addRenderableWidget(button);
    }

    private static Component toggleLabel(String name, boolean on) {
        return Component.literal(name + ": " + (on ? "AN" : "AUS"));
    }

    static void applyFullbright(Minecraft client, boolean on) {
        if (client == null || client.options == null) {
            return;
        }
        client.options.gamma().set(on ? 16.0 : 1.0);
    }

    @Override
    public boolean mouseClicked(MouseButtonEvent event, boolean doubled) {
        double mouseX = event.x();
        double mouseY = event.y();
        for (IconBtn ib : iconButtons) {
            if (mouseX >= ib.x() && mouseX < ib.x() + ICON_SIZE && mouseY >= ib.y() && mouseY < ib.y() + ICON_SIZE) {
                onIconClick(ib.id());
                return true;
            }
        }
        return super.mouseClicked(event, doubled);
    }

    private void onIconClick(IconId id) {
        switch (id) {
            case MODS -> {
                AdminClient.LOGGER.info("Mod-Menue bereits geoeffnet");
            }
            case OPTIONEN -> {
                if (this.minecraft != null) {
                    this.minecraft.setScreenAndShow(PlatformCompat.optionsScreen(this, this.minecraft));
                }
            }
            case STORE -> PlatformCompat.openUri(STORE_URL);
            case SCHLIESSEN -> onClose();
        }
    }

    @Override
    public void onClose() {
        AdminClient.CONFIG.save();
        super.onClose();
    }

    @Override
    public void extractRenderState(GuiGraphicsExtractor g, int mouseX, int mouseY, float delta) {
        super.extractRenderState(g, mouseX, mouseY, delta);
        int right = left + PANEL_W;
        int bottom = top + PANEL_H;
        int cx = this.width / 2;

        g.fill(left - 1, top - 1, right + 1, bottom + 1, PANEL_EDGE);
        g.fill(left, top, right, bottom, PANEL);
        g.fill(left, top, right, top + 2, RED);
        g.fill(left, bottom - 2, right, bottom, DARK_RED);

        g.centeredText(this.font, "ADMINCLIENT", cx, top + 8, RED);
        g.centeredText(this.font, "MOD-MEN\u00dc \u2014 PLAY DIFFERENT.", cx, top + 22, MUTED);

        hoverIcon = null;
        for (IconBtn ib : iconButtons) {
            boolean hover = mouseX >= ib.x() && mouseX < ib.x() + ICON_SIZE
                    && mouseY >= ib.y() && mouseY < ib.y() + ICON_SIZE;
            if (hover) {
                hoverIcon = ib.id();
            }
            g.fill(ib.x(), ib.y(), ib.x() + ICON_SIZE, ib.y() + ICON_SIZE, hover ? HOVER : 0xFF111114);
            g.fill(ib.x(), ib.y(), ib.x() + ICON_SIZE, ib.y() + 1, hover ? RED : 0xFF2a2a2e);
            g.fill(ib.x(), ib.y() + ICON_SIZE - 1, ib.x() + ICON_SIZE, ib.y() + ICON_SIZE, hover ? RED : 0xFF2a2a2e);
            g.fill(ib.x(), ib.y(), ib.x() + 1, ib.y() + ICON_SIZE, hover ? RED : 0xFF2a2a2e);
            g.fill(ib.x() + ICON_SIZE - 1, ib.y(), ib.x() + ICON_SIZE, ib.y() + ICON_SIZE, hover ? RED : 0xFF2a2a2e);
            drawIcon(g, ib.id(), ib.x() + (ICON_SIZE - 18) / 2, ib.y() + (ICON_SIZE - 18) / 2 - 2, hover ? RED : ICON);
            g.centeredText(this.font, ib.label(), ib.x() + ICON_SIZE / 2, ib.y() + ICON_SIZE - 2, hover ? WHITE : MUTED);
        }
    }

    private void drawIcon(GuiGraphicsExtractor g, IconId id, int x, int y, int color) {
        switch (id) {
            case MODS -> {
                g.fill(x + 3, y + 3, x + 15, y + 15, color);
                g.fill(x + 6, y + 6, x + 12, y + 12, PANEL);
                g.fill(x + 8, y + 8, x + 10, y + 10, color);
                g.fill(x + 1, y + 7, x + 3, y + 11, color);
                g.fill(x + 15, y + 7, x + 17, y + 11, color);
                g.fill(x + 7, y + 1, x + 11, y + 3, color);
                g.fill(x + 7, y + 15, x + 11, y + 17, color);
            }
            case OPTIONEN -> {
                for (int i = 0; i < 3; i++) {
                    int ly = y + 3 + i * 5;
                    g.fill(x + 1, ly, x + 17, ly + 2, 0xFF3a3a40);
                    int knob = (i == 0) ? 3 : (i == 1) ? 9 : 12;
                    g.fill(x + knob, ly - 2, x + knob + 4, ly + 4, color);
                }
            }
            case STORE -> {
                g.fill(x + 1, y + 1, x + 17, y + 15, color);
                g.fill(x + 3, y + 3, x + 15, y + 13, PANEL);
                g.fill(x + 1, y + 1, x + 17, y + 5, color);
                g.fill(x + 9, y + 3, x + 10, y + 13, PANEL);
                g.fill(x + 3, y + 8, x + 15, y + 9, color);
            }
            case SCHLIESSEN -> {
                for (int i = 0; i < 4; i++) {
                    g.fill(x + i * 4, y + i * 4, x + i * 4 + 3, y + i * 4 + 3, color);
                    g.fill(x + 14 - i * 4, y + i * 4, x + 17 - i * 4, y + i * 4 + 3, color);
                }
            }
        }
    }
}
