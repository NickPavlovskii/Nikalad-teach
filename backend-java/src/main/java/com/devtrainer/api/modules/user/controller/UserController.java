package com.devtrainer.api.modules.user.controller;

import com.devtrainer.api.config.ApiPaths;
import com.devtrainer.api.common.security.CurrentUser;
import com.devtrainer.api.config.OpenApiConfig;
import com.devtrainer.api.modules.user.dto.UserProfileDto;
import com.devtrainer.api.modules.user.service.UserService;
import io.swagger.v3.oas.annotations.Hidden;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.enums.ParameterIn;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@Hidden // TODO(auth): вернуть в Swagger после OAuth
@RestController
@RequestMapping(ApiPaths.V1 + "/users")
@Tag(name = "Users", description = "Профиль пользователя")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/me")
    @Operation(
            summary = "Текущий пользователь",
            description = "Пока идентификация через `X-User-Id`. Demo: `" + OpenApiConfig.DEMO_USER_ID + "`"
    )
    public UserProfileDto me(
            @Parameter(name = "X-User-Id", in = ParameterIn.HEADER, required = true, example = OpenApiConfig.DEMO_USER_ID)
            @RequestHeader("X-User-Id") String userIdHeader
    ) {
        return userService.getProfile(CurrentUser.requireUserId(userIdHeader));
    }
}
