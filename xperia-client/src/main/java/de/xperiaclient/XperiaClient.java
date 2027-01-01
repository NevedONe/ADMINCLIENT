package de.xperiaclient;

import net.fabricmc.api.ModInitializer;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class XperiaClient implements ModInitializer {
    public static final Logger LOGGER = LoggerFactory.getLogger("Xperia Client");
    public static final XperiaConfig CONFIG = new XperiaConfig();

    @Override
    public void onInitialize() {
        CONFIG.load();
        LOGGER.info("Xperia Client initialized");
    }
}
