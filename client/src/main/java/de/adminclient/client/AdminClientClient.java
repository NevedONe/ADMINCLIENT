package de.adminclient.client;

import com.mojang.blaze3d.platform.InputConstants;
import de.adminclient.AdminClient;
import de.adminclient.client.gui.AdminScreen;
import de.adminclient.client.gui.HudOverlay;
import net.fabricmc.api.ClientModInitializer;
import net.fabricmc.fabric.api.client.event.lifecycle.v1.ClientTickEvents;
import net.fabricmc.fabric.api.client.keybinding.v1.KeyBindingHelper;
import net.minecraft.client.KeyMapping;
import org.lwjgl.glfw.GLFW;

public class AdminClientClient implements ClientModInitializer {
    public static KeyMapping openMenu;

    @Override
    public void onInitializeClient() {
        openMenu = KeyBindingHelper.registerKeyBinding(new KeyMapping(
                "key.adminclient.menu",
                InputConstants.Type.KEYSYM,
                GLFW.GLFW_KEY_O,
                "category.adminclient"
        ));

        ClientTickEvents.END_CLIENT_TICK.register((client) -> {
            while (openMenu.consumeClick()) {
                client.setScreen(new AdminScreen());
            }
        });

        HudOverlay.register();

        AdminClient.LOGGER.info("Client-Module bereit: HUD, Mods-GUI, Config");
    }
}
