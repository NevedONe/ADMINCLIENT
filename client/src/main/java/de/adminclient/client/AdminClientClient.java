package de.adminclient.client;

import com.mojang.blaze3d.platform.InputConstants;
import de.adminclient.AdminClient;
import de.adminclient.client.gui.AdminScreen;
import de.adminclient.client.gui.HudOverlay;
import de.adminclient.client.gui.TitleScreenBranding;
import net.fabricmc.api.ClientModInitializer;
import net.fabricmc.fabric.api.client.event.lifecycle.v1.ClientTickEvents;
import net.fabricmc.fabric.api.client.keymapping.v1.KeyMappingHelper;
import net.minecraft.client.KeyMapping;
import net.minecraft.resources.Identifier;
import org.lwjgl.glfw.GLFW;

public class AdminClientClient implements ClientModInitializer {
    public static KeyMapping openMenu;

    @Override
    public void onInitializeClient() {
        KeyMapping.Category category = KeyMapping.Category.register(
                Identifier.fromNamespaceAndPath("adminclient", "main"));

        openMenu = KeyMappingHelper.registerKeyMapping(new KeyMapping(
                "key.adminclient.menu",
                InputConstants.Type.KEYSYM,
                GLFW.GLFW_KEY_RIGHT_SHIFT,
                category
        ));

        ClientTickEvents.END_CLIENT_TICK.register((client) -> {
            while (openMenu.consumeClick()) {
                client.gui.setScreen(new AdminScreen());
            }
        });

        HudOverlay.register();
        TitleScreenBranding.register();

        AdminClient.LOGGER.info("Client-Module bereit: HUD, Mods-GUI, Config");
    }
}
