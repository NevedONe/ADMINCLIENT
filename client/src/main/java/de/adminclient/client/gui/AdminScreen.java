package de.adminclient.client.gui;

import de.adminclient.AdminClient;
import de.adminclient.client.compat.PlatformCompat;
import net.minecraft.client.Minecraft;
import net.minecraft.client.input.MouseButtonEvent;
import net.minecraft.client.gui.GuiGraphicsExtractor;
import net.minecraft.client.gui.screens.Screen;
import net.minecraft.network.chat.Component;

import java.util.ArrayList;
import java.util.List;

public class AdminScreen extends Screen {
    private static final int RED = 0xFFe50924;
    private static final int DARK_RED = 0xFF790014;
    private static final int TINT = 0x60080808;
    private static final int TILE = 0x90101010;
    private static final int HOVER = 0x50e50924;
    private static final int MUTED = 0xFFc9c9c9;
    private static final int WHITE = 0xFFF2f2f2;
    private static final int ICON = 0xFFd8d8d8;

    private static final int ICON_SIZE = 40;

    private enum IconId { MODS, OPTIONEN, STORE, SCHLIESSEN }

    private record IconBtn(IconId id, int x, int y, String label) {}

    private final List<IconBtn> iconButtons = new ArrayList<>();

    public AdminScreen() {
        super(Component.literal("ADMINCLIENT"));
    }

    @Override
    protected void init() {
        iconButtons.clear();
        int gap = 22;
        int rowW = 4 * ICON_SIZE + 3 * gap;
        int ix = this.width / 2 - rowW / 2;
        int iy = this.height / 2 + 8;
        String[] labels = {"MODS", "OPTIONEN", "STORE", "SCHLIESSEN"};
        IconId[] ids = {IconId.MODS, IconId.OPTIONEN, IconId.STORE, IconId.SCHLIESSEN};
        for (int i = 0; i < 4; i++) {
            iconButtons.add(new IconBtn(ids[i], ix + i * (ICON_SIZE + gap), iy, labels[i]));
        }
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
                if (this.minecraft != null) {
                    this.minecraft.setScreenAndShow(new ModsListScreen());
                }
            }
            case OPTIONEN -> {
                if (this.minecraft != null) {
                    this.minecraft.setScreenAndShow(PlatformCompat.optionsScreen(this, this.minecraft));
                }
            }
            case STORE -> {
                if (this.minecraft != null) {
                    this.minecraft.setScreenAndShow(new CosmeticShopScreen());
                }
            }
            case SCHLIESSEN -> onClose();
        }
    }

    static void applyFullbright(Minecraft client, boolean on) {
        if (client == null || client.options == null) {
            return;
        }
        client.options.gamma().set(on ? 16.0 : 1.0);
    }

    @Override
    public void onClose() {
        AdminClient.CONFIG.save();
        super.onClose();
    }

    @Override
    public void extractRenderState(GuiGraphicsExtractor g, int mouseX, int mouseY, float delta) {
        super.extractRenderState(g, mouseX, mouseY, delta);
        int cx = this.width / 2;

        g.fill(0, 0, this.width, this.height, TINT);

        g.centeredText(this.font, "ADMINCLIENT", cx, this.height / 2 - 58, RED);
        int chipW = this.font.width("MOD-MEN\u00dc") + 16;
        g.fill(cx - chipW / 2, this.height / 2 - 38, cx + chipW / 2, this.height / 2 - 22, TILE);
        g.centeredText(this.font, "MOD-MEN\u00dc", cx, this.height / 2 - 34, WHITE);

        for (IconBtn ib : iconButtons) {
            boolean hover = mouseX >= ib.x() && mouseX < ib.x() + ICON_SIZE
                    && mouseY >= ib.y() && mouseY < ib.y() + ICON_SIZE;
            g.fill(ib.x(), ib.y(), ib.x() + ICON_SIZE, ib.y() + ICON_SIZE, hover ? HOVER : TILE);
            g.fill(ib.x(), ib.y(), ib.x() + ICON_SIZE, ib.y() + 1, hover ? RED : 0x60ffffff);
            g.fill(ib.x(), ib.y() + ICON_SIZE - 1, ib.x() + ICON_SIZE, ib.y() + ICON_SIZE, hover ? RED : 0x60ffffff);
            drawIcon(g, ib.id(), ib.x() + (ICON_SIZE - 18) / 2, ib.y() + (ICON_SIZE - 18) / 2 - 3, hover ? RED : ICON);
            g.centeredText(this.font, ib.label(), ib.x() + ICON_SIZE / 2, ib.y() + ICON_SIZE + 3, hover ? WHITE : MUTED);
        }
    }

    private void drawIcon(GuiGraphicsExtractor g, IconId id, int x, int y, int color) {
        switch (id) {
            case MODS -> {
                g.fill(x + 3, y + 3, x + 15, y + 15, color);
                g.fill(x + 6, y + 6, x + 12, y + 12, 0xFF0a0a0a);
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
                g.fill(x + 3, y + 3, x + 15, y + 13, 0xFF0a0a0a);
                g.fill(x + 1, y + 1, x + 17, y + 5, color);
                g.fill(x + 9, y + 3, x + 10, y + 13, 0xFF0a0a0a);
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
