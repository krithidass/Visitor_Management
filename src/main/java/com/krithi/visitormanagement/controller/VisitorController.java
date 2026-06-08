package com.krithi.visitormanagement.controller;

import com.krithi.visitormanagement.entity.Visitor;
import com.krithi.visitormanagement.service.VisitorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;

import java.util.List;

@RestController
@RequestMapping("/visitor")
public class VisitorController {

    @Autowired
    private VisitorService service;

    @PostMapping
    public Visitor saveVisitor(@Valid @RequestBody Visitor visitor) {
        return service.saveVisitor(visitor);
    }

    @GetMapping
    public List<Visitor> getAllVisitors() {
        return service.getAllVisitors();
    }

    @DeleteMapping("/{id}")
    public String deleteVisitor(@PathVariable Long id) {
        service.deleteVisitor(id);
        return "Visitor Deleted Successfully";
    }

    @GetMapping("/{id}")
    public Visitor getVisitorById(@PathVariable Long id) {
        return service.getVisitorById(id);
    }

    @PutMapping("/{id}")
    public Visitor updateVisitor(@PathVariable Long id,
                                 @Valid @RequestBody Visitor visitor) {
        return service.updateVisitor(id, visitor);
    }

    @PutMapping("/{id}/checkin")
    public Visitor checkIn(@PathVariable Long id) {

        return service.updateStatus(id, "CHECKED_IN");
    }

    @PutMapping("/{id}/checkout")
    public Visitor checkOut(@PathVariable Long id) {

        return service.updateStatus(id, "CHECKED_OUT");
    }

    @GetMapping("/dashboard/total")
    public long totalVisitors() {
        return service.totalVisitors();
    }

    @GetMapping("/dashboard/checkedin")
    public long checkedInVisitors() {
        return service.checkedInVisitors();
    }

    @GetMapping("/dashboard/checkedout")
    public long checkedOutVisitors() {
        return service.checkedOutVisitors();
    }


}
