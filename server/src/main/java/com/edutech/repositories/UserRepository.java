
// ================= REPOSITORY =================
package com.edutech.repositories;

import com.edutech.entities.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByUsernameAndPasswordAndRole(
            String username,
            String password,
            String role
    );

    Optional<User> findByUsernameAndPassword(String username, String password);
}

