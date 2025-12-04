import React, { useEffect, useState } from 'react';
import API from '../services/api';

export default function Wallet() {
  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const uid = localStorage.getItem('uid') || 'test-uid';
        const r = await API.get('/wallet', { params: { uid } });
        setBalance(r.data.balance);
        setTransactions(r.data.transactions);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10 fade-in">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Your <span className="text-primary">Wallet</span>
          </h1>
          <p className="text-white/70 text-lg">Manage your credits and transactions</p>
        </div>

        {/* Balance Card */}
        <div className="glass p-8 rounded-2xl shadow-medium mb-8 text-center hover-lift fade-in">
          <div className="text-white/70 text-lg mb-2">Available Balance</div>
          <div className="font-display text-6xl font-bold text-white mb-2">
            ₹{balance}
          </div>
          <div className="text-accent-coral text-lg">credits</div>

          <div className="mt-6 flex gap-4 justify-center">
            <button className="px-6 py-3 bg-primary hover:bg-primary-dark text-white font-semibold rounded-xl transition-all">
              Add Credits
            </button>
            <button className="px-6 py-3 glass text-white font-semibold hover-lift transition-all">
              Withdraw
            </button>
          </div>
        </div>

        {/* Transactions */}
        <div className="fade-in">
          <h2 className="font-display text-2xl font-bold text-white mb-6">
            Recent Transactions
          </h2>

          {loading && (
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="animate-pulse bg-white/10 h-20 rounded-xl"></div>
              ))}
            </div>
          )}

          {!loading && transactions.length === 0 && (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">💳</div>
              <p className="text-white/70 text-xl">No transactions yet</p>
              <p className="text-white/50 mt-2">Your transaction history will appear here</p>
            </div>
          )}

          <div className="space-y-3">
            {transactions.map((t, index) => (
              <div
                key={t._id}
                className="glass p-5 rounded-xl hover-lift fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <div className="text-white font-semibold text-lg capitalize">
                      {t.type === 'deposit' ? '💰' : t.type === 'withdraw' ? '🏦' : '💸'} {t.type}
                    </div>
                    <div className="text-white/50 text-sm mt-1">
                      {new Date(t.createdAt).toLocaleString()}
                    </div>
                  </div>
                  <div className={`text-2xl font-bold ${t.type === 'deposit' ? 'text-green-400' : 'text-red-400'
                    }`}>
                    {t.type === 'deposit' ? '+' : '-'}₹{t.amount}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
