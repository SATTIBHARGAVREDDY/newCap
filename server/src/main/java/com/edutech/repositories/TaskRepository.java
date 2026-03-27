
package com.edutech.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import com.edutech.entities.*;
import java.util.List;
public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findByAssignedStaffId(Long staffId);
}
