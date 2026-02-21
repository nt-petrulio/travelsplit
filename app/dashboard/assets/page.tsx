'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { Asset } from '@/lib/supabase';
import { Plus, Wallet, TrendingUp, TrendingDown, Edit2, Trash2 } from 'lucide-react';

export default function AssetsPage() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    loadAssets();
  }, []);

  const loadAssets = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from('assets')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setAssets(data || []);
    } catch (error) {
      console.error('Error loading assets:', error);
    } finally {
      setLoading(false);
    }
  };

  const totalBalance = assets
    .filter(a => a.is_active)
    .reduce((sum, asset) => sum + Number(asset.balance), 0);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Assets</h1>
          <p className="text-gray-600 mt-1">Manage your accounts and balances</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg font-semibold hover:bg-teal-700 transition"
        >
          <Plus className="w-5 h-5" />
          Add Asset
        </button>
      </div>

      {/* Total Balance */}
      <div className="bg-gradient-to-r from-teal-600 to-teal-700 rounded-xl p-8 text-white mb-8">
        <p className="text-teal-100 mb-2">Total Balance</p>
        <p className="text-4xl font-bold">{totalBalance.toLocaleString()} UAH</p>
        <p className="text-teal-100 mt-2">Across {assets.filter(a => a.is_active).length} active accounts</p>
      </div>

      {/* Assets List */}
      {assets.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center">
          <Wallet className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No assets yet</h3>
          <p className="text-gray-600 mb-6">
            Add your first account to start tracking your finances
          </p>
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-2 px-6 py-3 bg-teal-600 text-white rounded-lg font-semibold hover:bg-teal-700 transition"
          >
            <Plus className="w-5 h-5" />
            Add Your First Asset
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {assets.map((asset) => (
            <AssetCard key={asset.id} asset={asset} onUpdate={loadAssets} />
          ))}
        </div>
      )}

      {showAddModal && (
        <AddAssetModal
          onClose={() => setShowAddModal(false)}
          onSuccess={() => {
            setShowAddModal(false);
            loadAssets();
          }}
        />
      )}
    </div>
  );
}

function AssetCard({ asset, onUpdate }: { asset: Asset; onUpdate: () => void }) {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'bank': return '🏦';
      case 'crypto': return '₿';
      case 'investment': return '📈';
      case 'cash': return '💵';
      default: return '💰';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'bank': return 'bg-blue-100 text-blue-700';
      case 'crypto': return 'bg-orange-100 text-orange-700';
      case 'investment': return 'bg-purple-100 text-purple-700';
      case 'cash': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className={`bg-white rounded-xl shadow-sm p-6 border-2 ${asset.is_active ? 'border-gray-200' : 'border-gray-100 opacity-50'}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{getTypeIcon(asset.type)}</span>
          <div>
            <h3 className="font-semibold text-gray-900">{asset.name}</h3>
            <span className={`text-xs px-2 py-1 rounded ${getTypeColor(asset.type)}`}>
              {asset.type}
            </span>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-2xl font-bold text-gray-900">
          {Number(asset.balance).toLocaleString()} {asset.currency}
        </p>
      </div>

      {asset.notes && (
        <p className="text-sm text-gray-600 mb-4">{asset.notes}</p>
      )}

      <div className="flex gap-2">
        <button className="flex items-center gap-1 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition">
          <Edit2 className="w-4 h-4" />
          Edit
        </button>
        <button className="flex items-center gap-1 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 rounded-lg transition">
          <Trash2 className="w-4 h-4" />
          Delete
        </button>
      </div>
    </div>
  );
}

function AddAssetModal({ onClose, onSuccess }: { onClose: () => void; onSuccess: () => void }) {
  const [name, setName] = useState('');
  const [type, setType] = useState<'bank' | 'crypto' | 'investment' | 'cash'>('bank');
  const [currency, setCurrency] = useState('UAH');
  const [balance, setBalance] = useState('0');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      const { error } = await supabase.from('assets').insert({
        user_id: user.id,
        name,
        type,
        currency,
        balance: parseFloat(balance),
        notes: notes || null,
      });

      if (error) throw error;
      onSuccess();
    } catch (error: any) {
      alert(error.message || 'Failed to add asset');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-md w-full p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Add Asset</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Account Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              placeholder="e.g., Monobank UAH"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as any)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            >
              <option value="bank">Bank Account</option>
              <option value="crypto">Crypto Wallet</option>
              <option value="investment">Investment</option>
              <option value="cash">Cash</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Currency</label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              >
                <option value="UAH">UAH</option>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="THB">THB</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Balance</label>
              <input
                type="number"
                step="0.01"
                value={balance}
                onChange={(e) => setBalance(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Notes (optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              rows={3}
              placeholder="Additional details..."
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-4 py-2 bg-teal-600 text-white rounded-lg font-semibold hover:bg-teal-700 transition disabled:opacity-50"
            >
              {loading ? 'Adding...' : 'Add Asset'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
