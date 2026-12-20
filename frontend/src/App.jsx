import { useState } from 'react'
import './App.css'

function App() {
  const [balance, setBalance] = useState(125000)
  const [receiver, setReceiver] = useState('')
  const [amount, setAmount] = useState('')
  const [message, setMessage] = useState('')

  const [transactions, setTransactions] = useState([
    { id: 1, title: 'Salary Credit', amount: 30000, type: 'income' },
    { id: 2, title: 'Shopping', amount: 2500, type: 'expense' },
    { id: 3, title: 'Electricity Bill', amount: 1200, type: 'expense' }
  ])

  function handleTransfer(event) {
    event.preventDefault()

    const transferAmount = Number(amount)

    if (!receiver.trim() || !Number.isFinite(transferAmount) || transferAmount <= 0) {
      setMessage('Please enter a valid receiver and amount.')
      return
    }

    if (transferAmount > balance) {
      setMessage('Insufficient balance!')
      return
    }

    setBalance(previous => previous - transferAmount)

    setTransactions(previous => [
      {
        id: Date.now(),
        title: `Transfer to ${receiver.trim()}`,
        amount: transferAmount,
        type: 'expense'
      },
      ...previous
    ])

    setMessage(`₹${transferAmount.toLocaleString('en-IN')} transferred successfully!`)
    setReceiver('')
    setAmount('')
  }

  return (
    <div className="bank-app">
      <aside className="sidebar">
        <h2>Bank<span>Lite</span></h2>
        <p className="menu-heading">MAIN MENU</p>
        <nav>
          <a className="active" href="#dashboard">Dashboard</a>
          <a href="#accounts">My Accounts</a>
          <a href="#transactions">Transactions</a>
          <a href="#transfer">Money Transfer</a>
          <a href="#profile">My Profile</a>
        </nav>
        <div className="sidebar-footer">Secure Banking Platform</div>
      </aside>

      <main className="main-content" id="dashboard">
        <header className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back, Pankaj!</p>
          </div>
          <div className="user-info">
            <div className="avatar">P</div>
            <strong>Pankaj</strong>
          </div>
        </header>

        <section className="balance-card" id="accounts">
          <p>Total Account Balance</p>
          <h2>₹ {balance.toLocaleString('en-IN', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
          })}</h2>
          <small>Demo account balance</small>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <p>Total Income</p>
            <h2>₹ 45,000</h2>
            <span className="positive">This month</span>
          </div>
          <div className="stat-card">
            <p>Total Expenses</p>
            <h2>₹ 12,500</h2>
            <span className="negative">This month</span>
          </div>
          <div className="stat-card">
            <p>Transactions</p>
            <h2>{transactions.length}</h2>
            <span>This session</span>
          </div>
        </section>

        <section className="transactions" id="transactions">
          <h2>Recent Transactions</h2>
          {transactions.map(transaction => (
            <div className="transaction-row" key={transaction.id}>
              <strong>{transaction.title}</strong>
              <span className={transaction.type === 'income' ? 'positive' : 'negative'}>
                {transaction.type === 'income' ? '+' : '-'} ₹
                {transaction.amount.toLocaleString('en-IN')}
              </span>
            </div>
          ))}
        </section>

        <section className="transactions" id="transfer">
          <h2>Money Transfer</h2>
          <form onSubmit={handleTransfer}>
            <p>Receiver Name</p>
            <input
              type="text"
              placeholder="Enter receiver name"
              value={receiver}
              onChange={event => setReceiver(event.target.value)}
            />

            <p>Transfer Amount (₹)</p>
            <input
              type="number"
              min="1"
              step="0.01"
              placeholder="Enter amount"
              value={amount}
              onChange={event => setAmount(event.target.value)}
            />

            <button type="submit">Transfer Money</button>
            {message && <p role="status">{message}</p>}
          </form>
        </section>

        <footer>BankLite © 2026 | Demo Banking Application</footer>
      </main>
    </div>
  )
}

export default App
