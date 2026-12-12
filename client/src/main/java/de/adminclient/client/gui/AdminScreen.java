package de.adminclient.client.gui;

import de.adminclient.AdminClient;
import net.minecraft.client.MinecraftClient;
import net.minecraft.client.gui.DrawContext;
import net.minecraft.client.gui.screen.Screen;
import net.minecraft.client.gui.widget.ButtonWidget;
import net.minecraft.text.Text;

public class AdminScreen extends Screen {
    private static final int RED = 0xFFe50924;
    private static final int DARK_RED = 0xFF790014;
    private static final int PANEL = 0xF50a0a0a;
    private static final int LINE = 0x66e50924;
    private static final int MUTED = 0xFF9a9a9a;

    private ButtonWidget fpsButton;
    private ButtonWidget coordsButton;
    private ButtonWidget fullbrightButton;

    private int top;
    private int panelLeft;
    private int panelRight;

    public AdminScreen() {
        super(Text.literal("ADMINCLIENT"));
    }

    private int centerX() {
        return this.width / 2;
    }

    @Override
    protected void init() {
        int cx = centerX();
        top = Math.max(40, this.height / 2 - 100);
        panelLeft = cx - 170;
        panelRight = cx + 170;

        fpsButton = addToggle(AdminClient.CONFIG.fpsCounter, "FPS-Anzeige", top + 34, () -> {
            AdminClient.CONFIG.fpsCounter = !AdminClient.CONFIG.fpsCounter;
            return AdminClient.CONFIG.fpsCounter;
        });
        coordsButton = addToggle(AdminClient.CONFIG.coordinates, "Koordinaten", top + 60, () -> {
            AdminClient.CONFIG.coordinates = !AdminClient.CONFIG.coordinates;
            return AdminClient.CONFIG.coordinates;
        });
        fullbrightButton = addToggle(AdminClient.CONFIG.fullbright, "Fullbright", top + 86, () -> {
            AdminClient.CONFIG.fullbright = !AdminClient.CONFIG.fullbright;
            applyFullbright(this.client, AdminClient.CONFIG.fullbright);
            return AdminClient.CONFIG.fullbright;
        });

        ButtonWidget cosmeticsButton = ButtonWidget.builder(Text.literal("Cosmetics - kommen mit dem naechsten Update"),
                        (b) -> {
                        })
                .dimensions(cx - 150, top + 120, 300, 20)
                .build();
        cosmeticsButton.active = false;
        addDrawableChild(cosmeticsButton);

        addDrawableChild(ButtonWidget.builder(Text.literal("Fertig"), (b) -> close())
                .dimensions(cx - 150, top + 172, 300, 20)
                .build());
    }

    private ButtonWidget addToggle(boolean initial, String name, int y, java.util.function.BooleanSupplier flip) {
        ButtonWidget button = ButtonWidget.builder(toggleLabel(name, initial), (b) -> {
            boolean now = flip.getAsBoolean();
            b.setMessage(toggleLabel(name, now));
            AdminClient.CONFIG.save();
        }).dimensions(centerX() - 150, y, 300, 20).build();
        addDrawableChild(button);
        return button;
    }

    private static Text toggleLabel(String name, boolean on) {
        return Text.literal(name + ": " + (on ? "AN" : "AUS"));
    }

    static void applyFullbright(MinecraftClient client, boolean on) {
        if (client == null || client.options == null) {
            return;
        }
        client.options.getGamma().setValue(on ? 16.0 : 1.0);
    }

    @Override
    public void close() {
        AdminClient.CONFIG.save();
        super.close();
    }

    @Override
    public boolean shouldPause() {
        return false;
    }

    @Override
    public void renderBackground(DrawContext context, int mouseX, int mouseY, float delta) {
        super.renderBackground(context, mouseX, mouseY, delta);
        int cx = centerX();

        context.fill(panelLeft, top, panelRight, top + 204, PANEL);
        context.fill(panelLeft, top, panelRight, top + 2, RED);
        context.fill(panelLeft, top + 2, panelLeft + 1, top + 204, LINE);
        context.fill(panelRight - 1, top + 2, panelRight, top + 204, LINE);
        context.fill(panelLeft, top + 203, panelRight, top + 204, DARK_RED);

        context.drawCenteredTextWithShadow(this.textRenderer, this.title, cx, top + 12, RED);
        context.drawCenteredTextWithShadow(this.textRenderer, Text.literal("PLAY DIFFERENT."), cx, top + 24, MUTED);
    }
}
