package de.xperiaclient;

import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import net.fabricmc.loader.api.FabricLoader;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class XperiaConfig {
    public boolean fpsCounter = true;
    public boolean coordinates = true;
    public boolean serverInfo = false;
    public boolean sessionTime = false;
    public boolean fullbright = false;
    public boolean hudEnabled = true;

    private static final Gson GSON = new GsonBuilder().setPrettyPrinting().create();
    private final Path file = FabricLoader.getInstance().getConfigDir().resolve("xperia-client.json");

    public void load() {
        try {
            if (!Files.exists(file)) return;
            XperiaConfig data = GSON.fromJson(Files.readString(file), XperiaConfig.class);
            if (data == null) return;
            fpsCounter = data.fpsCounter;
            coordinates = data.coordinates;
            serverInfo = data.serverInfo;
            sessionTime = data.sessionTime;
            fullbright = data.fullbright;
            hudEnabled = data.hudEnabled;
        } catch (Exception ignored) {
        }
    }

    public void save() {
        try {
            Files.createDirectories(file.getParent());
            Files.writeString(file, GSON.toJson(this));
        } catch (IOException ignored) {
        }
    }
}
