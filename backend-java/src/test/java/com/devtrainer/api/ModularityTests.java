package com.devtrainer.api;

import org.junit.jupiter.api.Test;
import org.springframework.modulith.core.ApplicationModules;
import org.springframework.modulith.docs.Documenter;

class ModularityTests {

    @Test
    void verifyModuleStructure() {
        ApplicationModules modules = ApplicationModules.of(DevTrainerApplication.class);
        modules.verify();
        new Documenter(modules).writeModulesAsPlantUml();
    }
}
