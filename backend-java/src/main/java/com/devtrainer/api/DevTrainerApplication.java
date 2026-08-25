package com.devtrainer.api;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.modulith.Modulithic;

@Modulithic(sharedModules = "common")
@SpringBootApplication
public class DevTrainerApplication {

    public static void main(String[] args) {
        SpringApplication.run(DevTrainerApplication.class, args);
    }
}
