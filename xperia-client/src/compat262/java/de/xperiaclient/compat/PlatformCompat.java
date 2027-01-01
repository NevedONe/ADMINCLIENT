package de.xperiaclient.compat;

import com.mojang.blaze3d.platform.InputConstants;
import net.minecraft.client.Minecraft;
import net.minecraft.client.gui.screens.Screen;
import org.lwjgl.glfw.GLFW;

public final class PlatformCompat {
    private PlatformCompat() {
    }

    public static Screen currentScreen(Minecraft client) {
        return client.gui.screen();
    }

    public static boolean isMenuKeyDown(Minecraft client) {
        return InputConstants.isKeyDown(client.getWindow(), GLFW.GLFW_KEY_RIGHT_SHIFT);
    }
}
