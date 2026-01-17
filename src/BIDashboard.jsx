import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Bus, TrendingUp, Users, Clock, AlertCircle, DollarSign, MapPin, Activity } from 'lucide-react';

const BIDashboard = () => {
  const [activeTab, setActiveTab] = useState('operational');

  const realtimeStatus = [
    { status: 'On Time', value: 68, color: '#10b981' },
    { status: 'Delayed', value: 22, color: '#f59e0b' },
    { status: 'Off Route', value: 10, color: '#ef4444' }
  ];

  const hourlyPerformance = [
    { hour: '06:00', onTime: 85, delayed: 15 },
    { hour: '08:00', onTime: 65, delayed: 35 },
    { hour: '10:00', onTime: 78, delayed: 22 },
    { hour: '12:00', onTime: 82, delayed: 18 },
    { hour: '14:00', onTime: 75, delayed: 25 },
    { hour: '16:00', onTime: 60, delayed: 40 },
    { hour: '18:00', onTime: 58, delayed: 42 },
    { hour: '20:00', onTime: 72, delayed: 28 }
  ];

  const routePerformance = [
    { route: 'Rute A1', onTimeRate: 85, avgDelay: 3.2 },
    { route: 'Rute A2', onTimeRate: 72, avgDelay: 5.8 },
    { route: 'Rute B1', onTimeRate: 68, avgDelay: 6.5 },
    { route: 'Rute B2', onTimeRate: 78, avgDelay: 4.3 },
    { route: 'Rute C1', onTimeRate: 82, avgDelay: 3.8 }
  ];

  const fleetUtilization = [
    { vehicle: 'Bus-001', trips: 24, efficiency: 92 },
    { vehicle: 'Bus-002', trips: 22, efficiency: 88 },
    { vehicle: 'Bus-003', trips: 26, efficiency: 95 },
    { vehicle: 'Bus-004', trips: 18, efficiency: 78 },
    { vehicle: 'Bus-005', trips: 25, efficiency: 91 }
  ];

  const routeEfficiency = [
    { route: 'Rute A1', passengers: 1850, trips: 45, loadFactor: 78 },
    { route: 'Rute A2', passengers: 1620, trips: 42, loadFactor: 72 },
    { route: 'Rute B1', passengers: 2100, trips: 48, loadFactor: 82 },
    { route: 'Rute B2', passengers: 1450, trips: 38, loadFactor: 68 },
    { route: 'Rute C1', passengers: 1920, trips: 44, loadFactor: 75 }
  ];

  const weeklyTrend = [
    { day: 'Sen', trips: 450, utilization: 82 },
    { day: 'Sel', trips: 468, utilization: 85 },
    { day: 'Rab', trips: 445, utilization: 81 },
    { day: 'Kam', trips: 472, utilization: 86 },
    { day: 'Jum', trips: 485, utilization: 88 },
    { day: 'Sab', trips: 380, utilization: 72 },
    { day: 'Min', trips: 320, utilization: 65 }
  ];

  const revenueData = [
    { month: 'Jan', revenue: 125, passengers: 42000 },
    { month: 'Feb', revenue: 132, passengers: 44500 },
    { month: 'Mar', revenue: 145, passengers: 48200 },
    { month: 'Apr', revenue: 138, passengers: 46800 },
    { month: 'Mei', revenue: 152, passengers: 51000 },
    { month: 'Jun', revenue: 148, passengers: 49500 }
  ];

  const peakHours = [
    { time: '05:00', passengers: 850 },
    { time: '06:00', passengers: 2400 },
    { time: '07:00', passengers: 4200 },
    { time: '08:00', passengers: 3800 },
    { time: '09:00', passengers: 2100 },
    { time: '12:00', passengers: 2200 },
    { time: '16:00', passengers: 3200 },
    { time: '17:00', passengers: 4500 },
    { time: '18:00', passengers: 4100 },
    { time: '19:00', passengers: 2800 }
  ];

  const routeRevenue = [
    { route: 'Rute A1', revenue: 28.5, share: 22 },
    { route: 'Rute A2', revenue: 24.3, share: 19 },
    { route: 'Rute B1', revenue: 31.2, share: 24 },
    { route: 'Rute B2', revenue: 21.8, share: 17 },
    { route: 'Rute C1', revenue: 23.2, share: 18 }
  ];

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
                <Bus className="text-blue-600" size={36} />
                Business Intelligence Dashboard
              </h1>
              <p className="text-gray-600 mt-2">Sistem Transportasi Bus Umum Perkotaan</p>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-500">Last Updated</div>
              <div className="text-lg font-semibold text-gray-800">17 Jan 2026, 14:30</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg mb-6">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('operational')}
              className={`flex-1 py-4 px-6 font-semibold transition-colors ${
                activeTab === 'operational'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Activity className="inline mr-2" size={20} />
              Monitoring Operasional
            </button>
            <button
              onClick={() => setActiveTab('fleet')}
              className={`flex-1 py-4 px-6 font-semibold transition-colors ${
                activeTab === 'fleet'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <TrendingUp className="inline mr-2" size={20} />
              Utilisasi Armada
            </button>
            <button
              onClick={() => setActiveTab('revenue')}
              className={`flex-1 py-4 px-6 font-semibold transition-colors ${
                activeTab === 'revenue'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <DollarSign className="inline mr-2" size={20} />
              Pendapatan
            </button>
          </div>
        </div>

        {activeTab === 'operational' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Total Bus Aktif</p>
                    <p className="text-3xl font-bold text-gray-800 mt-2">156</p>
                  </div>
                  <Bus className="text-blue-600" size={40} />
                </div>
                <div className="mt-4 text-sm text-green-600 font-semibold">↑ 8% vs kemarin</div>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">On-Time Performance</p>
                    <p className="text-3xl font-bold text-gray-800 mt-2">68%</p>
                  </div>
                  <Clock className="text-green-600" size={40} />
                </div>
                <div className="mt-4 text-sm text-red-600 font-semibold">↓ 3% vs kemarin</div>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Rata-rata Delay</p>
                    <p className="text-3xl font-bold text-gray-800 mt-2">4.8 min</p>
                  </div>
                  <AlertCircle className="text-orange-600" size={40} />
                </div>
                <div className="mt-4 text-sm text-red-600 font-semibold">↑ 0.5 min vs kemarin</div>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Bus Off-Route</p>
                    <p className="text-3xl font-bold text-gray-800 mt-2">16</p>
                  </div>
                  <MapPin className="text-red-600" size={40} />
                </div>
                <div className="mt-4 text-sm text-orange-600 font-semibold">10% dari total</div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Status Bus Real-time</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={realtimeStatus}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={(entry) => `${entry.status}: ${entry.value}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {realtimeStatus.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Performa per Jam</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={hourlyPerformance}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="hour" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Area type="monotone" dataKey="onTime" stackId="1" stroke="#10b981" fill="#10b981" name="On Time %" />
                    <Area type="monotone" dataKey="delayed" stackId="1" stroke="#f59e0b" fill="#f59e0b" name="Delayed %" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Performa per Rute</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={routePerformance}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="route" />
                  <YAxis yAxisId="left" orientation="left" stroke="#3b82f6" />
                  <YAxis yAxisId="right" orientation="right" stroke="#ef4444" />
                  <Tooltip />
                  <Legend />
                  <Bar yAxisId="left" dataKey="onTimeRate" fill="#3b82f6" name="On-Time Rate %" />
                  <Bar yAxisId="right" dataKey="avgDelay" fill="#ef4444" name="Avg Delay (min)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {activeTab === 'fleet' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Utilisasi Armada</p>
                    <p className="text-3xl font-bold text-gray-800 mt-2">87%</p>
                  </div>
                  <TrendingUp className="text-blue-600" size={40} />
                </div>
                <div className="mt-4 text-sm text-green-600 font-semibold">↑ 5% vs minggu lalu</div>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Total Trip Harian</p>
                    <p className="text-3xl font-bold text-gray-800 mt-2">2,450</p>
                  </div>
                  <Activity className="text-green-600" size={40} />
                </div>
                <div className="mt-4 text-sm text-green-600 font-semibold">↑ 12% vs minggu lalu</div>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Avg Load Factor</p>
                    <p className="text-3xl font-bold text-gray-800 mt-2">75%</p>
                  </div>
                  <Users className="text-purple-600" size={40} />
                </div>
                <div className="mt-4 text-sm text-green-600 font-semibold">↑ 2% vs minggu lalu</div>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Efisiensi Rute</p>
                    <p className="text-3xl font-bold text-gray-800 mt-2">82%</p>
                  </div>
                  <MapPin className="text-orange-600" size={40} />
                </div>
                <div className="mt-4 text-sm text-green-600 font-semibold">Target: 80%</div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Utilisasi Armada Top 5</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={fleetUtilization}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="vehicle" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="trips" fill="#3b82f6" name="Trips" />
                    <Bar dataKey="efficiency" fill="#10b981" name="Efficiency %" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Load Factor per Rute</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={routeEfficiency}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="route" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="loadFactor" fill="#8b5cf6" name="Load Factor %" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Trend Utilisasi Mingguan</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={weeklyTrend}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip />
                  <Legend />
                  <Line yAxisId="left" type="monotone" dataKey="trips" stroke="#3b82f6" strokeWidth={2} name="Total Trips" />
                  <Line yAxisId="right" type="monotone" dataKey="utilization" stroke="#10b981" strokeWidth={2} name="Utilisasi %" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Detail Efisiensi per Rute</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="p-3 font-semibold">Rute</th>
                      <th className="p-3 font-semibold">Penumpang</th>
                      <th className="p-3 font-semibold">Trips</th>
                      <th className="p-3 font-semibold">Load Factor</th>
                      <th className="p-3 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {routeEfficiency.map((route, idx) => (
                      <tr key={idx} className="border-b hover:bg-gray-50">
                        <td className="p-3 font-medium">{route.route}</td>
                        <td className="p-3">{route.passengers.toLocaleString()}</td>
                        <td className="p-3">{route.trips}</td>
                        <td className="p-3">{route.loadFactor}%</td>
                        <td className="p-3">
                          <span className={route.loadFactor >= 75 ? 'bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold' : 'bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-semibold'}>
                            {route.loadFactor >= 75 ? 'Optimal' : 'Perlu Optimasi'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'revenue' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Revenue Bulanan</p>
                    <p className="text-3xl font-bold text-gray-800 mt-2">Rp 152M</p>
                  </div>
                  <DollarSign className="text-green-600" size={40} />
                </div>
                <div className="mt-4 text-sm text-green-600 font-semibold">↑ 8.5% vs bulan lalu</div>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Total Penumpang</p>
                    <p className="text-3xl font-bold text-gray-800 mt-2">51,000</p>
                  </div>
                  <Users className="text-blue-600" size={40} />
                </div>
                <div className="mt-4 text-sm text-green-600 font-semibold">↑ 5.8% vs bulan lalu</div>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Avg Fare/Trip</p>
                    <p className="text-3xl font-bold text-gray-800 mt-2">Rp 2,980</p>
                  </div>
                  <TrendingUp className="text-purple-600" size={40} />
                </div>
                <div className="mt-4 text-sm text-green-600 font-semibold">↑ 2.6% vs bulan lalu</div>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Peak Hour Demand</p>
                    <p className="text-3xl font-bold text-gray-800 mt-2">4,500</p>
                  </div>
                  <Activity className="text-orange-600" size={40} />
                </div>
                <div className="mt-4 text-sm text-gray-600">Pukul 17:00</div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Trend Revenue & Penumpang</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Legend />
                    <Line yAxisId="left" type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={3} name="Revenue (Juta)" />
                    <Line yAxisId="right" type="monotone" dataKey="passengers" stroke="#3b82f6" strokeWidth={3} name="Penumpang" />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Kontribusi Revenue per Rute</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={routeRevenue}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={(entry) => `${entry.route}: ${entry.share}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="share"
                    >
                      {routeRevenue.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Pola Demand Penumpang per Jam</h3>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={peakHours}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Area type="monotone" dataKey="passengers" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} name="Jumlah Penumpang" />
                </AreaChart>
              </ResponsiveContainer>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
                  <p className="text-sm text-gray-600">Peak Hour (Pagi)</p>
                  <p className="text-xl font-bold text-gray-800">07:00 - 08:00</p>
                  <p className="text-sm text-gray-500">4,200 penumpang</p>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg border-l-4 border-orange-500">
                  <p className="text-sm text-gray-600">Peak Hour (Sore)</p>
                  <p className="text-xl font-bold text-gray-800">17:00 - 18:00</p>
                  <p className="text-sm text-gray-500">4,500 penumpang</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Detail Revenue per Rute</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="p-3 font-semibold">Rute</th>
                      <th className="p-3 font-semibold">Revenue</th>
                      <th className="p-3 font-semibold">Kontribusi</th>
                      <th className="p-3 font-semibold">Performance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {routeRevenue.map((route, idx) => (
                      <tr key={idx} className="border-b hover:bg-gray-50">
                        <td className="p-3 font-medium">{route.route}</td>
                        <td className="p-3">Rp {route.revenue}M</td>
                        <td className="p-3">
                          <div className="flex items-center">
                            <div className="w-32 bg-gray-200 rounded-full h-2 mr-3">
                              <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${route.share * 4}%` }}></div>
                            </div>
                            <span>{route.share}%</span>
                          </div>
                        </td>
                        <td className="p-3">
                          <span className={route.share >= 20 ? 'bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold' : 'bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold'}>
                            {route.share >= 20 ? 'High Revenue' : 'Standard'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        <div className="bg-white rounded-lg shadow-lg p-4 mt-6 text-center text-gray-600 text-sm">
          <p>© 2026 Urban Bus Transportation System - Business Intelligence Dashboard</p>
          <p className="mt-1">Sistem terintegrasi dengan GPS tracking, payment system, dan operational database</p>
        </div>
      </div>
    </div>
  );
};

export default BIDashboard;