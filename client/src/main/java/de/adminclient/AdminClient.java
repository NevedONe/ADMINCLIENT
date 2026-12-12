package de.adminclient;

import net.fabricmc.api.ModInitializer;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class AdminClient implements ModInitializer {
    public static final String MOD_ID = "adminclient";
    public static final Logger LOGGER = LoggerFactory.getLogger("ADMINCLIENT");
    public static final Config CONFIG = new Config();

    @Override
    public void onInitialize() {
        CONFIG.load();
        LOGGER.info("ADMINCLIENT v1.0.0 geladen - PLAY DIFFERENT.");
    }
}
