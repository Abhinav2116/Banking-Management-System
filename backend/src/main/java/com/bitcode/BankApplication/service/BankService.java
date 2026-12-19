package com.bitcode.BankApplication.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.bitcode.BankApplication.entity.Bank;
import com.bitcode.BankApplication.repository.BankRepository;

@Service
public class BankService {
	
	private final BankRepository bRepo;
	
	public String withdraw(Integer accNo, int amount) {
		Bank b = bRepo.findById(accNo).get();
		
		if(b.getBalance()-amount>=1000) {
			b.setBalance((b.getBalance()-amount));
		bRepo.save(b);
		
		return "withdraw successfully";
		
		}else {
			return "minimum banlace 1000 required";
		}
		
		
	}
	
	public BankService(BankRepository repo) {
		bRepo=repo;
		// TODO Auto-generated constructor stub
	}
	
	public Bank createUser(Bank b) {
		Bank b1 = new Bank();
		b1 = bRepo.save(b);
		return b1;
	}
	
	public Bank update(Integer accNo , Bank b) {
		Bank updatedBal = new Bank();
		Integer ind = 0;
		List<Bank> list = new ArrayList<Bank>();
		list=bRepo.findAll();
		
		for(int i=0;i<list.size();i++) {
			if(list.get(i).getAccNo()==accNo) {
				int temp=list.get(i).getBalance()+b.getBalance();
				list.get(i).setBalance(temp);
				ind=i;
				
				break;
			}
		}
		updatedBal=bRepo.save(list.get(ind));
		return updatedBal;
	}
	

public Bank updateWithdraw(Integer accNo, Bank b) {

    Bank updatedBal = new Bank();
    Integer ind = 0;

    List<Bank> list = new ArrayList<Bank>();
    list = bRepo.findAll();

    for (int i = 0; i < list.size(); i++) {

        if (list.get(i).getAccNo().equals(accNo)) {

            int temp = list.get(i).getBalance() - b.getBalance();

            if (temp >= 1000) {

                list.get(i).setBalance(temp);
                updatedBal = bRepo.save(list.get(i));

            } else {
                throw new RuntimeException("Minimum balance of 1000 must be maintained");
            }

            break;
        }
    }

    return updatedBal;
}

	 
	public Integer remove(Integer accNo) {
		bRepo.deleteById(accNo);
		return accNo;
	}
	
	public List<Bank> getAllUsers(){
		List<Bank> list = new ArrayList<Bank>();
		list  = bRepo.findAll();
		return list;
	}

}
