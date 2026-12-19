package com.bitcode.BankApplication.controller;

import java.util.ArrayList;
import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.bitcode.BankApplication.entity.Bank;
import com.bitcode.BankApplication.service.BankService;
@CrossOrigin(origins = "http://localhost:5173")
@RestController
public class BankController {
	
	
	
	private final BankService bService;
	public BankController(BankService service) {
		bService=service;
		// TODO Auto-generated constructor stub
	}
	
	@PostMapping("/createUser")
	public Bank insertUser(@RequestBody Bank b) {

	    if (b.getBalance() >= 1000) {
	        return bService.createUser(b);
	    } else {
	        throw new RuntimeException("Minimum balance 1000 required");
	    }
	}
	
	@PutMapping("/update/{accNo}")
	public Bank update(@PathVariable Integer accNo,@RequestBody Bank b) {
		Bank b1=bService.update(accNo, b);
		return b1;
	}
	@PutMapping("/withdraw/{accNo}")
	public Bank updateWithdraw(@PathVariable Integer accNo,@RequestBody Bank b) {
		Bank b1=bService.updateWithdraw(accNo, b);
		return b1;
	}
	@DeleteMapping("/remove/{accNo}")
	public Integer remove(@PathVariable Integer accNo) {
		Integer a1 = bService.remove(accNo);
		return a1;
	}
	
	@GetMapping("/allusers")
	public List<Bank> getUsers(){
		List<Bank> list = new ArrayList<Bank>();
		list = bService.getAllUsers();
		return list;
	}

}
