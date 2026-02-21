'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { Trip } from '@/lib/supabase';
import { Plus, Users, MapPin, Calendar, DollarSign } from 'lucide-react';
import Link from 'next/link';

export default function TripsPage() {
  const [trips, setTrips] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    loadTrips();
  }, []);

  const loadTrips = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // Load trips where user is participant
      const { data: participantData } = await supabase
        .from('trip_participants')
        .select(`
          *,
          trip:trips(*)
        `)
        .eq('user_id', user.id);

      if (participantData) {
        const tripsData = participantData.map(p => p.trip);
        setTrips(tripsData);
      }
    } catch (error) {
      console.error('Error loading trips:', error);
    } finally {
      setLoading(false);
    }
  };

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
          <h1 className="text-3xl font-bold text-gray-900">Trips</h1>
          <p className="text-gray-600 mt-1">Shared expense tracking</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition"
        >
          <Plus className="w-5 h-5" />
          Create Trip
        </button>
      </div>

      {/* Trips Grid */}
      {trips.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center">
          <MapPin className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No trips yet</h3>
          <p className="text-gray-600 mb-6">
            Create your first trip to start tracking shared expenses with travel partners
          </p>
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition"
          >
            <Plus className="w-5 h-5" />
            Create Your First Trip
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {trips.map((trip) => (
            <TripCard key={trip.id} trip={trip} />
          ))}
        </div>
      )}

      {showAddModal && (
        <AddTripModal
          onClose={() => setShowAddModal(false)}
          onSuccess={() => {
            setShowAddModal(false);
            loadTrips();
          }}
        />
      )}
    </div>
  );
}

function TripCard({ trip }: { trip: any }) {
  const [participants, setParticipants] = useState<number>(0);
  const [totalExpenses, setTotalExpenses] = useState<number>(0);

  useEffect(() => {
    loadTripData();
  }, [trip.id]);

  const loadTripData = async () => {
    try {
      // Count participants
      const { count: participantCount } = await supabase
        .from('trip_participants')
        .select('*', { count: 'exact', head: true })
        .eq('trip_id', trip.id);

      setParticipants(participantCount || 0);

      // Sum expenses
      const { data: expensesData } = await supabase
        .from('expenses')
        .select('amount')
        .eq('trip_id', trip.id);

      const total = expensesData?.reduce((sum, exp) => sum + Number(exp.amount), 0) || 0;
      setTotalExpenses(total);
    } catch (error) {
      console.error('Error loading trip data:', error);
    }
  };

  const getStatusColor = (isActive: boolean) => {
    return isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600';
  };

  return (
    <Link 
      href={`/dashboard/trips/${trip.id}`}
      className="bg-white rounded-xl shadow-sm hover:shadow-md transition overflow-hidden block"
    >
      {trip.image_url ? (
        <div className="h-40 bg-gradient-to-br from-purple-400 to-pink-400" />
      ) : (
        <div className="h-40 bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
          <MapPin className="w-16 h-16 text-white opacity-50" />
        </div>
      )}

      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-bold text-gray-900">{trip.name}</h3>
          <span className={`text-xs px-2 py-1 rounded ${getStatusColor(trip.is_active)}`}>
            {trip.is_active ? 'Active' : 'Completed'}
          </span>
        </div>

        {trip.description && (
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">{trip.description}</p>
        )}

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <p className="text-xs text-gray-500 mb-1">Total Spent</p>
            <p className="text-lg font-bold text-gray-900">
              {totalExpenses.toLocaleString()} {trip.currencies?.[0] || 'UAH'}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Participants</p>
            <p className="text-lg font-bold text-gray-900 flex items-center gap-1">
              <Users className="w-4 h-4" />
              {participants}
            </p>
          </div>
        </div>

        {(trip.start_date || trip.end_date) && (
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Calendar className="w-4 h-4" />
            {trip.start_date && new Date(trip.start_date).toLocaleDateString()}
            {trip.start_date && trip.end_date && ' - '}
            {trip.end_date && new Date(trip.end_date).toLocaleDateString()}
          </div>
        )}
      </div>
    </Link>
  );
}

function AddTripModal({ onClose, onSuccess }: { onClose: () => void; onSuccess: () => void }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [currencies, setCurrencies] = useState(['UAH']);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      // Create trip
      const { data: tripData, error: tripError } = await supabase
        .from('trips')
        .insert({
          name,
          description: description || null,
          start_date: startDate || null,
          end_date: endDate || null,
          currencies,
          created_by: user.id,
        })
        .select()
        .single();

      if (tripError) throw tripError;

      // Add creator as participant
      const { error: participantError } = await supabase
        .from('trip_participants')
        .insert({
          trip_id: tripData.id,
          user_id: user.id,
          role: 'owner',
        });

      if (participantError) throw participantError;

      onSuccess();
    } catch (error: any) {
      alert(error.message || 'Failed to create trip');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-md w-full p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Create Trip</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Trip Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="e.g., Thailand 2026"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description (optional)
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              rows={3}
              placeholder="2 months across Thailand, Athens, Hungary, Bali..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Start Date
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                End Date
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Primary Currency
            </label>
            <select
              value={currencies[0]}
              onChange={(e) => setCurrencies([e.target.value])}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="UAH">UAH</option>
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="THB">THB</option>
            </select>
          </div>

          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <p className="text-sm text-purple-900">
              💡 After creating the trip, you can invite participants via email from the trip page.
            </p>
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
              className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition disabled:opacity-50"
            >
              {loading ? 'Creating...' : 'Create Trip'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
