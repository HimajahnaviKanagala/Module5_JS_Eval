function bankAccount() {
  let balance = 0;
  let transactions = [];

  return {
    deposit(amount) {
      if (amount <= 0) {
        return "Deposit amount must be positive.";
      }
      balance += amount;
      transactions.push(`Deposited: ${amount}`);
      return `Deposited ${amount}`;
    },
    withdraw(amount) {
      if (amount <= 0) {
        return "Withdrawl amount must be positive.";
      }
      balance -= amount;
      transactions.push(`Withdrawn: ${amount}`);
      return `Withdrawn ${amount}`;
    },
    getBalance() {
      return balance;
    },
    getTransactionHistory() {
      return transactions;
    },
  };
}

const account = bankAccount();
console.log(account.deposit(100));
console.log(account.withdraw(50));
console.log(account.getBalance());
console.log(account.getTransactionHistory());
