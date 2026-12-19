
import { useState, useEffect } from "react";
import { Table, Button, Form, Alert } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

function BankApp() {

  const [users, setUsers] = useState([]);

  const [uname, setUname] = useState("");
  const [balance, setBalance] = useState("");
  const [accNo, setAccNo] = useState("");
  const [amount, setAmount] = useState("");

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  // Fetch all accounts
  async function getUsers() {
    let res = await fetch("http://localhost:8082/allusers");
    let data = await res.json();
    setUsers(data);
  }

  // Fetch when component loads
  useEffect(() => {
    getUsers();
  }, []);

  // Clear messages
  function clearMessages() {
    setErrors({});
    setMessage("");
  }

  // Validate account number
  function validateAccount() {

    if (accNo.trim() === "") {
      setErrors({
        accNo: "Please enter account number"
      });
      return false;
    }

    let user = users.find(
      u => u.accNo === Number(accNo)
    );

    if (!user) {
      setErrors({
        accNo: "Account number not found"
      });
      return false;
    }

    return true;
  }

  // Validate amount
  function validateAmount() {

    if (amount.trim() === "") {
      setErrors({
        amount: "Please enter deposit or withdrawal amount"
      });
      return false;
    }

    if (Number(amount) <= 0) {
      setErrors({
        amount: "Amount must be greater than zero"
      });
      return false;
    }

    return true;
  }

  // Create account
  async function createUser() {

    clearMessages();

    if (uname.trim() === "" || balance.trim() === "") {
      setErrors({
        uname: uname.trim() === "" ? "Enter username" : "",
        balance: balance.trim() === "" ? "Enter initial balance" : ""
      });
      return;
    }

    if (Number(balance) < 1000) {
      setErrors({
        balance: "Minimum initial balance must be 1000"
      });
      return;
    }

    try {
      let res = await fetch("http://localhost:8082/createUser", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          uname: uname,
          balance: Number(balance)
        })
      });

      if (!res.ok) {
        throw new Error("Account creation failed");
      }

      await getUsers();

      setUname("");
      setBalance("");

      setMessage("Account created successfully!");

    } catch (error) {
      setMessage(error.message);
    }
  }

  // Deposit money
  async function deposit() {

    clearMessages();

    if (!validateAccount()) return;
    if (!validateAmount()) return;

    try {
      let res = await fetch(
        `http://localhost:8082/update/${accNo}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            balance: Number(amount)
          })
        }
      );

      if (!res.ok) {
        throw new Error("Deposit failed");
      }

      await getUsers();

      setAmount("");

      setMessage("Amount deposited successfully!");

    } catch (error) {
      setMessage(error.message);
    }
  }

  // Withdraw money
  async function withdraw() {

    clearMessages();

    if (!validateAccount()) return;
    if (!validateAmount()) return;

    try {
      let res = await fetch(
        `http://localhost:8082/withdraw/${accNo}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            balance: Number(amount)
          })
        }
      );

      if (!res.ok) {
    let data = await res.json();

    if (res.status === 500) {
        setMessage("Withdrawal failed! Minimum balance of 1000 must be maintained.");
    } else {
        setMessage(data.message || "Withdrawal failed");
    }

    return;
}
      await getUsers();

      setAmount("");

      setMessage("Amount withdrawn successfully!");

    } catch (error) {
      setMessage(error.message);
    }
  }

  // Delete account
  async function removeUser(id) {

    clearMessages();

    try {
      let res = await fetch(
        `http://localhost:8082/remove/${id}`,
        {
          method: "DELETE"
        }
      );

      if (!res.ok) {
        throw new Error("Account deletion failed");
      }

      await getUsers();

      setMessage("Account deleted successfully!");

    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <div className="container mt-4">

      <h2 className="text-center">
        Banking Management System
      </h2>

      <hr />

      {message && (
        <Alert variant="info">
          {message}
        </Alert>
      )}

      <h4>Create Account</h4>

      <Form.Control
        className="mb-2"
        placeholder="Enter Username"
        value={uname}
        isInvalid={!!errors.uname}
        onChange={e => setUname(e.target.value)}
      />

      <Form.Control.Feedback type="invalid">
        {errors.uname}
      </Form.Control.Feedback>

      <Form.Control
        className="mb-2"
        type="number"
        placeholder="Enter Initial Balance"
        value={balance}
        isInvalid={!!errors.balance}
        onChange={e => setBalance(e.target.value)}
      />

      {errors.balance && (
        <Alert variant="danger">
          {errors.balance}
        </Alert>
      )}

      <Button onClick={createUser}>
        Create Account
      </Button>

      <hr />

      <h4>Deposit / Withdraw</h4>

      <Form.Control
        className="mb-2"
        type="number"
        placeholder="Enter Account Number"
        value={accNo}
        isInvalid={!!errors.accNo}
        onChange={e => setAccNo(e.target.value)}
      />

      {errors.accNo && (
        <Alert variant="danger">
          {errors.accNo}
        </Alert>
      )}

      <Form.Control
        className="mb-2"
        type="number"
        placeholder="Enter Amount"
        value={amount}
        isInvalid={!!errors.amount}
        onChange={e => setAmount(e.target.value)}
      />

      {errors.amount && (
        <Alert variant="danger">
          {errors.amount}
        </Alert>
      )}

      <Button
        className="me-2"
        onClick={deposit}
      >
        Deposit
      </Button>

      <Button
        variant="warning"
        onClick={withdraw}
      >
        Withdraw
      </Button>

      <hr />

      <h4>All Bank Accounts</h4>

      <Table striped bordered hover responsive>

        <thead>
          <tr>
            <th>Account No</th>
            <th>Username</th>
            <th>Balance</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map(user => (
            <tr key={user.accNo}>
              <td>{user.accNo}</td>
              <td>{user.uname}</td>
              <td>{user.balance}</td>

              <td>
                <Button
                  variant="danger"
                  onClick={() => removeUser(user.accNo)}
                >
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>

      </Table>

    </div>
  );
}

export default BankApp;
