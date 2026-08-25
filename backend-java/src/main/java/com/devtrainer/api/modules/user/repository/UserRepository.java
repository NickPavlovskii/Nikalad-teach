package com.devtrainer.api.modules.user.repository;

import com.devtrainer.api.modules.user.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface UserRepository extends JpaRepository<User, UUID> {
}
