package de.adminclient.client.gui;

import de.adminclient.AdminClient;
import net.minecraft.client.input.MouseButtonEvent;
import net.minecraft.client.gui.GuiGraphicsExtractor;
import net.minecraft.client.gui.screens.Screen;
import net.minecraft.network.chat.Component;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

public class CosmeticShopScreen extends Screen {
    private static final int RED = 0xFFe50924;
    private static final int DARK_RED = 0xFF790014;
    private static final int PANEL = 0xF50a0a0a;
    private static final int PANEL_EDGE = 0xCC14060a;
    private static final int CARD = 0xFF141216;
    private static final int HOVER = 0x30e50924;
    private static final int MUTED = 0xFF9a9a9a;
    private static final int WHITE = 0xFFF2f2f2;
    private static final int COIN = 0xFFe50924;

    private static final int PANEL_W = 400;
    private static final int HEADER_H = 44;
    private static final int TABS_H = 26;
    private static final int CARD_W = 120;
    private static final int CARD_H = 48;
    private static final int GAP = 8;
    private static final int STATUS_H = 20;
    private static final int BAR_H = 46;
    private static final int PANEL_H = HEADER_H + TABS_H + 2 * (CARD_H + GAP) + STATUS_H + BAR_H;

    private static final String[] CATS = {"Capes", "Wings", "Auren", "Partikel", "Emotes", "Titel"};
    private static final String[] RARITY = {"Gew\u00f6hnlich", "Selten", "Episch", "Legend\u00e4r"};
    private static final int[] RARITY_COLOR = {0xFF9a9a9a, 0xFFF2F2F2, 0xFFFF5a6e, 0xFFe50924};

    public record Item(String id, String name, int cat, int rarity, int price) {}

    private static final List<Item> ALL = List.of(
            new Item("cape-admin-red", "ADMIN RED Cape", 0, 3, 1500),
            new Item("cape-void", "Void Cape", 0, 2, 1200),
            new Item("cape-blood", "Blood Moon Cape", 0, 1, 900),
            new Item("cape-royal", "Royal Cape", 0, 3, 1500),
            new Item("wings-shadow", "Shadow Wings", 1, 2, 1100),
            new Item("wings-inferno", "Inferno Wings", 1, 3, 1600),
            new Item("aura-rot", "Rote Aura", 2, 1, 700),
            new Item("aura-void", "Void Aura", 2, 2, 1000),
            new Item("partikel-ember", "Ember Partikel", 3, 1, 600),
            new Item("partikel-schatten", "Schatten Partikel", 3, 2, 800),
            new Item("emote-winken", "Winken-Emote", 4, 1, 500),
            new Item("emote-sieg", "Sieges-Emote", 4, 2, 800),
            new Item("titel-play-different", "PLAY DIFFERENT.", 5, 1, 650),
            new Item("titel-admin", "ADMIN", 5, 3, 1200)
    );

    private int cat = 0;
    private String status = "";
    private int top;
    private int left;
    private final List<int[]> tabRects = new ArrayList<>();
    private final List<int[]> cardRects = new ArrayList<>();
    private final List<Item> cardItems = new ArrayList<>();
    private int[] backRect;
    private int[] closeRect;

    public CosmeticShopScreen() {
        super(Component.literal("ADMINCLIENT Store"));
    }

    @Override
    protected void init() {
        tabRects.clear();
        cardRects.clear();
        cardItems.clear();
        left = this.width / 2 - PANEL_W / 2;
        top = Math.max(16, this.height / 2 - PANEL_H / 2);

        String today = LocalDate.now().toString();
        if (!today.equals(AdminClient.CONFIG.lastBonus)) {
            AdminClient.CONFIG.coins += 250;
            AdminClient.CONFIG.lastBonus = today;
            AdminClient.CONFIG.save();
            status = "Tagesbonus: +250 Coins!";
        }

        for (int i = 0; i < CATS.length; i++) {
            int tabW = (PANEL_W - 24 - 5 * 6) / CATS.length;
            int tx = left + 12 + i * (tabW + 6);
            tabRects.add(new int[]{tx, top + HEADER_H, tx + tabW, top + HEADER_H + TABS_H - 4});
        }

        List<Item> items = new ArrayList<>();
        for (Item it : ALL) {
            if (it.cat() == cat) {
                items.add(it);
            }
        }
        int cardTop = top + HEADER_H + TABS_H + 4;
        for (int i = 0; i < items.size(); i++) {
            int col = i % 3;
            int row = i / 3;
            int cx = left + 12 + col * (CARD_W + GAP);
            int cy = cardTop + row * (CARD_H + GAP);
            cardRects.add(new int[]{cx, cy, cx + CARD_W, cy + CARD_H});
            cardItems.add(items.get(i));
        }

        int barTop = top + PANEL_H - BAR_H;
        int btnW = 110;
        backRect = new int[]{left + 16, barTop + 10, left + 16 + btnW, barTop + 32};
        closeRect = new int[]{left + PANEL_W - 16 - btnW, barTop + 10, left + PANEL_W - 16, barTop + 32};
    }

    private String stateOf(Item it) {
        if (AdminClient.CONFIG.equipped.contains(it.id())) {
            return "AKTIV";
        }
        if (AdminClient.CONFIG.owned.contains(it.id())) {
            return "GEKAUFT";
        }
        return it.price() + " Coins";
    }

    private void clickItem(Item it) {
        var cfg = AdminClient.CONFIG;
        if (!cfg.owned.contains(it.id())) {
            if (cfg.coins >= it.price()) {
                cfg.coins -= it.price();
                cfg.owned.add(it.id());
                cfg.equipped.add(it.id());
                status = "Gekauft & aktiviert: " + it.name();
            } else {
                status = "Nicht genug Coins \u2014 " + it.price() + " n\u00f6tig. Tagesbonus abwarten!";
            }
        } else if (cfg.equipped.contains(it.id())) {
            cfg.equipped.remove(it.id());
            status = "Deaktiviert: " + it.name();
        } else {
            cfg.equipped.add(it.id());
            status = "Aktiviert: " + it.name();
        }
        cfg.save();
    }

    private boolean in(int[] r, double mx, double my) {
        return mx >= r[0] && mx < r[2] && my >= r[1] && my < r[3];
    }

    @Override
    public boolean mouseClicked(MouseButtonEvent event, boolean doubled) {
        double mx = event.x();
        double my = event.y();
        for (int i = 0; i < tabRects.size(); i++) {
            if (in(tabRects.get(i), mx, my)) {
                if (cat != i) {
                    cat = i;
                    status = "";
                    this.init(this.width, this.height);
                }
                return true;
            }
        }
        for (int i = 0; i < cardRects.size(); i++) {
            if (in(cardRects.get(i), mx, my)) {
                clickItem(cardItems.get(i));
                return true;
            }
        }
        if (in(backRect, mx, my)) {
            if (this.minecraft != null) {
                this.minecraft.setScreenAndShow(new AdminScreen());
            }
            return true;
        }
        if (in(closeRect, mx, my)) {
            onClose();
            return true;
        }
        return super.mouseClicked(event, doubled);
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

        UiFx.shadow(g, left, top, right, bottom, 12);
        UiFx.vGradient(g, left, top, right, bottom, 0xF2160e11, 0xEA0a0509);
        UiFx.rrectBorder(g, left, top, right, bottom, 12, 0x30ffffff);
        g.fill(left + 16, top, right - 16, top + 2, RED);
        g.fill(left + 26, top + 2, right - 26, top + 3, 0x60e50924);

        g.centeredText(this.font, "ADMINCLIENT", cx, top + 7, RED);
        g.centeredText(this.font, "STORE \u00b7 PLAY DIFFERENT.", cx, top + 21, MUTED);

        String coins = AdminClient.CONFIG.coins + " Coins";
        g.fill(right - 12 - this.font.width(coins) - 10, top + 7, right - 8 - this.font.width(coins), top + 11, COIN);
        g.text(this.font, coins, right - 8 - this.font.width(coins), top + 6, WHITE, true);

        for (int i = 0; i < tabRects.size(); i++) {
            int[] r = tabRects.get(i);
            boolean active = cat == i;
            boolean hover = in(r, mouseX, mouseY);
            if (active) {
                UiFx.vGradient(g, r[0], r[1], r[2], r[3], 0xFFc50b1f, 0xFF8f0517);
            } else {
                UiFx.rrect(g, r[0], r[1], r[2], r[3], 6, 0xFF191316);
                if (hover) {
                    UiFx.rrect(g, r[0], r[1], r[2], r[3], 6, 0x16ffffff);
                }
            }
            if (active) {
                g.fill(r[0], r[3] - 2, r[2], r[3], RED);
            } else if (hover) {
                g.fill(r[0], r[3] - 2, r[2], r[3], DARK_RED);
            }
            g.centeredText(this.font, CATS[i], (r[0] + r[2]) / 2, r[1] + 5, active ? WHITE : MUTED);
        }

        for (int i = 0; i < cardRects.size(); i++) {
            int[] r = cardRects.get(i);
            Item it = cardItems.get(i);
            boolean hover = in(r, mouseX, mouseY);
            String state = stateOf(it);
            boolean equipped = "AKTIV".equals(state);
            int rarity = RARITY_COLOR[it.rarity()];

            UiFx.rrect(g, r[0], r[1], r[2], r[3], 8, hover ? 0xFF1c1216 : CARD);
            g.fill(r[0], r[1] + 2, r[0] + 2, r[3] - 2, equipped ? RED : rarity);
            g.text(this.font, it.name(), r[0] + 8, r[1] + 6, WHITE, true);
            g.text(this.font, RARITY[it.rarity()], r[0] + 8, r[1] + 18, rarity, true);
            int stateColor = equipped ? RED : "GEKAUFT".equals(state) ? MUTED : WHITE;
            g.text(this.font, state, r[0] + 8, r[1] + CARD_H - 13, stateColor, true);
        }

        if (!status.isBlank()) {
            g.centeredText(this.font, status, cx, top + HEADER_H + TABS_H + 2 * (CARD_H + GAP) + 4, WHITE);
        } else {
            g.centeredText(this.font, "Klicke ein Cosmetic an, um es zu kaufen oder zu aktivieren.", cx,
                    top + HEADER_H + TABS_H + 2 * (CARD_H + GAP) + 4, MUTED);
        }

        drawTextButton(g, backRect, "ZUR\u00dcCK", in(backRect, mouseX, mouseY));
        drawTextButton(g, closeRect, "SCHLIESSEN", in(closeRect, mouseX, mouseY));
    }

    private void drawTextButton(GuiGraphicsExtractor g, int[] r, String label, boolean hover) {
        g.fill(r[0], r[1], r[2], r[3], hover ? HOVER : 0xFF111114);
        g.fill(r[0], r[1], r[2], r[1] + 1, hover ? RED : 0xFF2a2a2e);
        g.fill(r[0], r[3] - 1, r[2], r[3], hover ? RED : 0xFF2a2a2e);
        g.centeredText(this.font, label, (r[0] + r[2]) / 2, r[1] + 7, hover ? WHITE : MUTED);
    }
}
