package com.edutech.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.edutech.entities.Staff;
import com.edutech.entities.Task;
import com.edutech.repositories.StaffRepository;
import com.edutech.repositories.TaskRepository;

@Service
public class TaskService {

    @Autowired
    private TaskRepository taskRepository;

    @Autowired
    private StaffRepository staffRepository;

    public Task createTask(Task task) {
        return taskRepository.save(task);
    }

    public List<Task> getAllTasks() {
        return taskRepository.findAll();
    }

    public Task assignTask(Long taskId, Long staffId) {
        Task task = taskRepository.findById(taskId).orElse(null);
        Staff staff = staffRepository.findById(staffId).orElse(null);
        if (task == null) return null;

        task.setAssignedStaff(staff);
        return taskRepository.save(task);
    }

    public List<Task> getAssignedTasks(Long staffId) {
        return taskRepository.findByAssignedStaffId(staffId);
    }

    public Task updateTaskStatus(Long taskId, String status) {
        Task task = taskRepository.findById(taskId).orElse(null);
        if (task == null) return null;

        task.setStatus(status);
        return taskRepository.save(task);
    }
}