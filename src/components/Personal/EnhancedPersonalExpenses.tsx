import React, { useState } from 'react';
import { Wallet, Plus, Users, Receipt, Calculator, ArrowRight, Calendar } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useUsers } from '../../hooks/useUsers';
import LoadingSpinner from '../UI/LoadingSpinner';

interface PersonalExpenseEntry {
  id: string;
  title: string;
  amount: number;
  date: Date;
  category: string;
  description?: string;
  splitWith?: string[]; // User IDs
  splitType: 'personal' | 'equal' | 'manual' | 'percentage';
  splitDetails?: Record<string, number>;
  paidBy: string;
}

const EnhancedPersonalExpenses: React.FC = () => {
  const { currentUser } = useAuth();
  const { users, loading: usersLoading } = useUsers();
  const [expenses, setExpenses] = useState<PersonalExpenseEntry[]>([]);
  const [showAddExpense, setShowAddExpense] = useState(false);
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  // Mock data for demonstration
  const mockExpenses: PersonalExpenseEntry[] = [
    {
      id: '1',
      title: 'Lunch with John',
      amount: 800,
      date: new Date(),
      category: 'food',
      splitWith: ['user1'],
      splitType: 'equal',
      splitDetails: { [currentUser?.uid || '']: 400, 'user1': 400 },
      paidBy: currentUser?.uid || ''
    },
    {
      id: '2',
      title: 'Coffee',
      amount: 150,
      date: new Date(),
      category: 'food',
      splitType: 'personal',
      paidBy: currentUser?.uid || ''
    }
  ];

  const totalPersonal = mockExpenses
    .filter(e => e.splitType === 'personal')
    .reduce((sum, e) => sum + e.amount, 0);

  const totalShared = mockExpenses
    .filter(e => e.splitType !== 'personal')
    .reduce((sum, e) => sum + (e.splitDetails?.[currentUser?.uid || ''] || 0), 0);

  if (loading || usersLoading) {
    return <LoadingSpinner text="Loading expenses..." />;
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Personal Expenses</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">Track personal and shared expenses</p>
        </div>
        <button
          onClick={() => setShowAddExpense(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
        >
          <Plus size={16} />
          Add Expense
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
              <Wallet size={18} className="text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Personal</p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">₹{totalPersonal.toLocaleString()}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
              <Users size={18} className="text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Shared</p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">₹{totalShared.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Available Users */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Available People</h3>
        <div className="grid grid-cols-2 gap-2">
          {users.slice(0, 6).map((user) => (
            <div
              key={user.uid}
              className="flex items-center gap-2 p-2 bg-gray-50 dark:bg-gray-700 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
              onClick={() => {
                // Quick add expense with this user
                setSelectedUsers([user.uid]);
                setShowAddExpense(true);
              }}
            >
              <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <span className="text-xs text-white font-medium">
                  {user.displayName?.charAt(0) || '?'}
                </span>
              </div>
              <span className="text-sm font-medium text-gray-900 dark:text-white truncate">
                {user.displayName}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Expenses List */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <h3 className="font-semibold text-gray-900 dark:text-white">Recent Expenses</h3>
        </div>
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {mockExpenses.map((expense) => (
            <div key={expense.id} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-lg flex items-center justify-center">
                    <Receipt size={16} className="text-gray-600 dark:text-gray-300" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">{expense.title}</h4>
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <Calendar size={12} />
                      <span>{expense.date.toLocaleDateString()}</span>
                      <span className="capitalize">{expense.category}</span>
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="font-semibold text-gray-900 dark:text-white">
                    ₹{expense.amount.toLocaleString()}
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">
                    {expense.splitType === 'personal' ? 'Personal' : 
                     expense.splitWith ? `Split with ${expense.splitWith.length} people` : 'Shared'}
                  </div>
                </div>
              </div>
              
              {expense.splitWith && expense.splitWith.length > 0 && (
                <div className="mt-2 pt-2 border-t border-gray-100 dark:border-gray-600">
                  <div className="text-xs text-gray-600 dark:text-gray-400">
                    Your share: ₹{expense.splitDetails?.[currentUser?.uid || ''] || 0}
                    {expense.splitType === 'equal' && ` (split equally)`}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Add Expense Modal */}
      {showAddExpense && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-3">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-md border border-gray-200 dark:border-gray-700 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center p-3 border-b border-gray-200 dark:border-gray-700">
              <h2 className="font-semibold text-gray-900 dark:text-white">Add Expense</h2>
              <button
                onClick={() => {
                  setShowAddExpense(false);
                  setSelectedUsers([]);
                }}
                className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors"
              >
                ×
              </button>
            </div>
            <div className="p-3">
              <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
                Enhanced expense form with splitting features coming soon...
              </p>
              <div className="flex gap-2 pt-4">
                <button
                  onClick={() => {
                    setShowAddExpense(false);
                    setSelectedUsers([]);
                  }}
                  className="flex-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-2 px-4 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-sm"
                >
                  Cancel
                </button>
                <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-medium transition-colors text-sm">
                  Add
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EnhancedPersonalExpenses;
