package com.bitcode.BankApplication.entity;

import org.hibernate.annotations.AnyDiscriminatorImplicitValues.Strategy;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Bank {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Integer accNo;
	private String uname;
	private int balance;
	
	public Bank() {
		// TODO Auto-generated constructor stub
	}

	public Bank(Integer accNo, String uname, int balance) {
		super();
		this.accNo = accNo;
		this.uname = uname;
		this.balance = balance;
	}

	public Integer getAccNo() {
		return accNo;
	}

	public void setAccNo(Integer accNo) {
		this.accNo = accNo;
	}

	public String getUname() {
		return uname;
	}

	public void setUname(String uname) {
		this.uname = uname;
	}

	public int getBalance() {
		return balance;
	}

	public void setBalance(int balance) {
		this.balance = balance;
	}

	@Override
	public String toString() {
		return "Bank [accNo=" + accNo + ", uname=" + uname + ", balance=" + balance + "]";
	}
	
	
	
	

}
