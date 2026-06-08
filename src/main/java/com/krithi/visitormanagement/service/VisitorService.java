package com.krithi.visitormanagement.service;

import com.krithi.visitormanagement.entity.Visitor;
import com.krithi.visitormanagement.repository.VisitorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class VisitorService {

    @Autowired
    private VisitorRepository repository;

    public Visitor saveVisitor(Visitor visitor) {

        if(visitor.getStatus() == null ||
                visitor.getStatus().isEmpty()) {

            visitor.setStatus("CHECKED_IN");
        }

        return repository.save(visitor);
    }

    public List<Visitor> getAllVisitors() {
        return repository.findAll();
    }

    public void deleteVisitor(Long id) {
        repository.deleteById(id);
    }

    public Visitor getVisitorById(Long id) {
        return repository.findById(id).orElse(null);
    }

    public Visitor updateVisitor(Long id, Visitor updatedVisitor) {
        Visitor visitor = repository.findById(id).orElseThrow();

        visitor.setVisitorName(updatedVisitor.getVisitorName());
        visitor.setPhone(updatedVisitor.getPhone());
        visitor.setPurpose(updatedVisitor.getPurpose());
        visitor.setPersonToMeet(updatedVisitor.getPersonToMeet());

        return repository.save(visitor);
    }

    public Visitor updateStatus(Long id, String status) {

        Visitor visitor = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Visitor Not Found"));

        visitor.setStatus(status);

        return repository.save(visitor);
    }

    public long totalVisitors() {
        return repository.count();
    }

    public long checkedInVisitors() {
        return repository.countByStatus("CHECKED_IN");
    }

    public long checkedOutVisitors() {
        return repository.countByStatus("CHECKED_OUT");
    }
}
