import React, { useState, useEffect } from 'react';
import { Users, FileText, Settings, Bell, Plus, Edit, Trash2, Eye } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { User, ServiceRequest, LatestUpdate, Service } from '../types';
import { mockServices } from '../data/mockData';

const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [users, setUsers] = useState<User[]>([]);
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [updates, setUpdates] = useState<LatestUpdate[]>([]);
  const [selectedRequest, setSelectedRequest] = useState<ServiceRequest | null>(null);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [editingUpdate, setEditingUpdate] = useState<LatestUpdate | null>(null);
  const [services, setServices] = useState<Service[]>([]);
  const [showServiceModal, setShowServiceModal] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [websiteInfo, setWebsiteInfo] = useState({
    companyName: 'AFC Digital Service Centre',
    ownerName: 'Er. Aman A Bekinal',
    email: 'afcbijapur@gmail.com',
    mobile: '+91 72-0404-2626',
    whatsapp: '7204042626',
    address: 'J M Road, Near K H B Colony, Bijapur, Vijayapura – 586104'
  });
  const [isEditingWebsite, setIsEditingWebsite] = useState(false);

  const [updateForm, setUpdateForm] = useState({
    title: '',
    description: '',
    image: '',
    date: new Date().toISOString().split('T')[0]
  });

  const [serviceForm, setServiceForm] = useState({
    name: '',
    department: '',
    category: '',
    description: '',
    charges: 0,
    timeRequired: ''
  });

  useEffect(() => {
    // Load data
    const savedUsers = localStorage.getItem('afc_users');
    const savedRequests = localStorage.getItem('afc_requests');
    const savedUpdates = localStorage.getItem('afc_updates');
    const savedServices = localStorage.getItem('afc_services');
    const savedWebsiteInfo = localStorage.getItem('afc_website_info');

    if (savedUsers) setUsers(JSON.parse(savedUsers));
    if (savedRequests) setRequests(JSON.parse(savedRequests));
    if (savedUpdates) setUpdates(JSON.parse(savedUpdates));
    if (savedWebsiteInfo) setWebsiteInfo(JSON.parse(savedWebsiteInfo));
    if (savedServices) {
      setServices(JSON.parse(savedServices));
    } else {
      // Initialize with mock data if no services exist
      setServices(mockServices);
      localStorage.setItem('afc_services', JSON.stringify(mockServices));
    }
  }, []);

  const updateRequestStatus = (requestId: string, newStatus: ServiceRequest['status']) => {
    const updatedRequests = requests.map(req => 
      req.id === requestId 
        ? { ...req, status: newStatus, updatedAt: new Date().toISOString() }
        : req
    );
    
    setRequests(updatedRequests);
    localStorage.setItem('afc_requests', JSON.stringify(updatedRequests));
    
    // Simulate email notification
    const request = requests.find(req => req.id === requestId);
    if (request) {
      alert(`Status updated to "${newStatus}" for ${request.serviceName}\n\nEmail notification sent to: ${request.userName}`);
    }
    
    setSelectedRequest(null);
  };

  const handleUpdateSubmit = () => {
    if (!updateForm.title || !updateForm.description) {
      alert('Please fill in all required fields');
      return;
    }

    const imageUrl = updateForm.image || 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=600';
    
    if (editingUpdate) {
      // Edit existing update
      const updatedUpdates = updates.map(update => 
        update.id === editingUpdate.id 
          ? { ...updateForm, id: editingUpdate.id, image: imageUrl }
          : update
      );
      setUpdates(updatedUpdates);
      localStorage.setItem('afc_updates', JSON.stringify(updatedUpdates));
    } else {
      // Add new update
      const newUpdate: LatestUpdate = {
        id: `AFC-UPD-${String(updates.length + 1).padStart(3, '0')}`,
        ...updateForm,
        image: imageUrl
      };
      const updatedUpdates = [newUpdate, ...updates];
      setUpdates(updatedUpdates);
      localStorage.setItem('afc_updates', JSON.stringify(updatedUpdates));
    }

    setShowUpdateModal(false);
    setEditingUpdate(null);
    setUpdateForm({
      title: '',
      description: '',
      image: '',
      date: new Date().toISOString().split('T')[0]
    });
  };

  const deleteUpdate = (updateId: string) => {
    if (confirm('Are you sure you want to delete this update?')) {
      const updatedUpdates = updates.filter(update => update.id !== updateId);
      setUpdates(updatedUpdates);
      localStorage.setItem('afc_updates', JSON.stringify(updatedUpdates));
    }
  };

  const handleServiceSubmit = () => {
    if (!serviceForm.name || !serviceForm.department || !serviceForm.category || !serviceForm.description) {
      alert('Please fill in all required fields');
      return;
    }

    if (editingService) {
      // Edit existing service
      const updatedServices = services.map(service => 
        service.id === editingService.id 
          ? { ...serviceForm, id: editingService.id, serial: editingService.serial }
          : service
      );
      setServices(updatedServices);
      localStorage.setItem('afc_services', JSON.stringify(updatedServices));
    } else {
      // Add new service
      const newSerial = Math.max(...services.map(s => s.serial), 0) + 1;
      const newService: Service = {
        id: `AFC-SRV-${String(newSerial).padStart(3, '0')}`,
        serial: newSerial,
        ...serviceForm
      };
      const updatedServices = [...services, newService];
      setServices(updatedServices);
      localStorage.setItem('afc_services', JSON.stringify(updatedServices));
    }

    setShowServiceModal(false);
    setEditingService(null);
    setServiceForm({
      name: '',
      department: '',
      category: '',
      description: '',
      charges: 0,
      timeRequired: ''
    });
  };

  const deleteService = (serviceId: string) => {
    if (confirm('Are you sure you want to delete this service?')) {
      const updatedServices = services.filter(service => service.id !== serviceId);
      setServices(updatedServices);
      localStorage.setItem('afc_services', JSON.stringify(updatedServices));
    }
  };

  const handlePasswordChange = () => {
    if (!passwordForm.currentPassword || !passwordForm.newPassword || !passwordForm.confirmPassword) {
      alert('Please fill in all password fields');
      return;
    }

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      alert('New passwords do not match');
      return;
    }

    if (passwordForm.newPassword.length < 6) {
      alert('New password must be at least 6 characters long');
      return;
    }

    // Verify current password
    if (user?.password !== passwordForm.currentPassword) {
      alert('Current password is incorrect');
      return;
    }

    // Update password
    const updatedUsers = users.map(u => 
      u.id === user.id ? { ...u, password: passwordForm.newPassword } : u
    );
    setUsers(updatedUsers);
    localStorage.setItem('afc_users', JSON.stringify(updatedUsers));

    // Update current user context
    const updatedUser = { ...user, password: passwordForm.newPassword };
    localStorage.setItem('afc_current_user', JSON.stringify(updatedUser));

    alert('Password changed successfully!');
    setShowPasswordModal(false);
    setPasswordForm({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
  };

  const handleWebsiteInfoSave = () => {
    if (!websiteInfo.companyName || !websiteInfo.ownerName || !websiteInfo.email || !websiteInfo.mobile) {
      alert('Please fill in all required fields');
      return;
    }

    localStorage.setItem('afc_website_info', JSON.stringify(websiteInfo));
    setIsEditingWebsite(false);
    alert('Website information updated successfully!');
  };

  const resetUserPassword = (userId: string) => {
    const newPassword = 'temp' + Math.random().toString(36).substr(2, 6);
    const updatedUsers = users.map(u => 
      u.id === userId ? { ...u, password: newPassword } : u
    );
    setUsers(updatedUsers);
    localStorage.setItem('afc_users', JSON.stringify(updatedUsers));
    
    const targetUser = users.find(u => u.id === userId);
    alert(`Password reset for ${targetUser?.name}\nNew password: ${newPassword}\n\nEmail sent to: ${targetUser?.email}`);
  };

  const getStatusColor = (status: ServiceRequest['status']) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'processing': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
    }
  };

  const getCategoryBadgeColor = (category: string) => {
    switch (category) {
      case 'Aadhaar':
        return 'bg-blue-100 text-blue-800';
      case 'Passport':
        return 'bg-green-100 text-green-800';
      case 'Govt Schemes':
        return 'bg-orange-100 text-orange-800';
      case 'Tax Services':
        return 'bg-purple-100 text-purple-800';
      case 'Civil Services':
        return 'bg-red-100 text-red-800';
      case 'Transport Services':
        return 'bg-indigo-100 text-indigo-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const stats = [
    { title: 'Total Users', count: users.filter(u => u.role === 'user').length, icon: Users, color: 'from-blue-500 to-blue-600' },
    { title: 'Total Services', count: services.length, icon: Settings, color: 'from-indigo-500 to-indigo-600' },
    { title: 'Service Requests', count: requests.length, icon: FileText, color: 'from-green-500 to-green-600' },
    { title: 'Pending Requests', count: requests.filter(r => r.status === 'pending').length, icon: Bell, color: 'from-yellow-500 to-yellow-600' }
  ];

  if (!user || user.role !== 'admin') return null;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome, Er. Aman A Bekinal
          </h1>
          <p className="text-gray-600 mt-1">Admin Dashboard - AFC Digital Service Centre</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="flex items-center">
                <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className="ml-4">
                  <h3 className="text-2xl font-bold text-gray-900">{stat.count}</h3>
                  <p className="text-sm text-gray-600">{stat.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="flex space-x-2 bg-white p-2 rounded-xl shadow-sm overflow-x-auto">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'services', label: 'Manage Services' },
              { id: 'users', label: 'Users' },
              { id: 'requests', label: 'Service Requests' },
              { id: 'updates', label: 'Latest Updates' },
              { id: 'settings', label: 'Settings' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-lg font-semibold transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Requests</h2>
              <div className="space-y-4">
                {requests.slice(0, 5).map(request => (
                  <div key={request.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <h3 className="font-semibold text-gray-900">{request.serviceName}</h3>
                      <p className="text-sm text-gray-600">{request.userName}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(request.status)}`}>
                      {request.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Users</h2>
              <div className="space-y-4">
                {users.filter(u => u.role === 'user').slice(0, 5).map(user => (
                  <div key={user.id} className="flex items-center p-4 bg-gray-50 rounded-lg">
                    <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold">{user.name.charAt(0)}</span>
                    </div>
                    <div className="ml-4">
                      <h3 className="font-semibold text-gray-900">{user.name}</h3>
                      <p className="text-sm text-gray-600">{user.email}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'services' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Manage Services</h2>
              <button
                onClick={() => setShowServiceModal(true)}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
              >
                <Plus className="w-5 h-5 mr-2" />
                Add Service
              </button>
            </div>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Serial</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Service</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Charges</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {services.map(service => (
                      <tr key={service.id}>
                        <td className="px-6 py-4 text-sm font-bold text-gray-900">#{service.serial}</td>
                        <td className="px-6 py-4">
                          <div>
                            <p className="text-sm font-medium text-gray-900">{service.name}</p>
                            <p className="text-sm text-gray-600 line-clamp-2">{service.description}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">{service.department}</td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryBadgeColor(service.category)}`}>
                            {service.category}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm font-semibold text-green-600">₹{service.charges}</td>
                        <td className="px-6 py-4 text-sm text-blue-600">{service.timeRequired}</td>
                        <td className="px-6 py-4">
                          <div className="flex space-x-2">
                            <button
                              onClick={() => {
                                setEditingService(service);
                                setServiceForm({
                                  name: service.name,
                                  department: service.department,
                                  category: service.category,
                                  description: service.description,
                                  charges: service.charges,
                                  timeRequired: service.timeRequired
                                });
                                setShowServiceModal(true);
                              }}
                              className="text-blue-600 hover:text-blue-800 font-medium"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => deleteService(service.id)}
                              className="text-red-600 hover:text-red-800 font-medium"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="p-6 border-b">
              <h2 className="text-xl font-bold text-gray-900">Registered Users</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Address</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Joined</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {users.filter(u => u.role === 'user').map(user => (
                    <tr key={user.id}>
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                            <span className="text-white font-semibold">{user.name.charAt(0)}</span>
                          </div>
                          <div className="ml-4">
                            <h3 className="font-semibold text-gray-900">{user.name}</h3>
                            <p className="text-sm text-gray-600">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm font-mono text-blue-600">{user.id}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">{user.mobile}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">{user.address}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {new Date(user.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => resetUserPassword(user.id)}
                          className="text-blue-600 hover:text-blue-800 font-medium"
                        >
                          Reset Password
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'requests' && (
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="p-6 border-b">
              <h2 className="text-xl font-bold text-gray-900">Service Requests</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Request ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Service</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {requests.map(request => (
                    <tr key={request.id}>
                      <td className="px-6 py-4 text-sm font-mono text-blue-600">{request.id}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">{request.userName}</td>
                      <td className="px-6 py-4 text-sm font-mono text-gray-600">{request.userId}</td>
                      <td className="px-6 py-4">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{request.serviceName}</p>
                          <p className="text-sm text-gray-600">{request.department} - {request.category}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(request.status)}`}>
                          {request.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {new Date(request.submittedAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => setSelectedRequest(request)}
                          className="text-blue-600 hover:text-blue-800 font-medium flex items-center"
                        >
                          <Eye className="w-4 h-4 mr-1" />
                          Manage
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'updates' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Latest Updates Management</h2>
              <button
                onClick={() => setShowUpdateModal(true)}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
              >
                <Plus className="w-5 h-5 mr-2" />
                Add Update
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {updates.map(update => (
                <div key={update.id} className="bg-white rounded-xl shadow-lg overflow-hidden">
                  <img src={update.image} alt={update.title} className="w-full h-48 object-cover" />
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{update.title}</h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">{update.description}</p>
                    <p className="text-gray-500 text-sm mb-4">{new Date(update.date).toLocaleDateString()}</p>
                    
                    <div className="flex space-x-2">
                      <button
                        onClick={() => {
                          setEditingUpdate(update);
                          setUpdateForm({
                            title: update.title,
                            description: update.description,
                            image: update.image,
                            date: update.date
                          });
                          setShowUpdateModal(true);
                        }}
                        className="flex items-center px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        <Edit className="w-4 h-4 mr-1" />
                        Edit
                      </button>
                      <button
                        onClick={() => deleteUpdate(update.id)}
                        className="flex items-center px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                      >
                        <Trash2 className="w-4 h-4 mr-1" />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Website Settings</h2>
            
            <div className="space-y-8">
              {/* Admin Password Change */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Admin Security</h3>
                  <button
                    onClick={() => setShowPasswordModal(true)}
                    className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                  >
                    Change Password
                  </button>
                </div>
                <p className="text-sm text-gray-600">
                  Manage your admin account security settings.
                </p>
              </div>

              <div>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Company Information</h3>
                  <div className="space-x-2">
                    {isEditingWebsite ? (
                      <>
                        <button
                          onClick={() => setIsEditingWebsite(false)}
                          className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={handleWebsiteInfoSave}
                          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                        >
                          Save Changes
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => setIsEditingWebsite(true)}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        Edit Information
                      </button>
                    )}
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Company Name</label>
                    <input
                      type="text"
                      value={websiteInfo.companyName}
                      onChange={(e) => setWebsiteInfo({ ...websiteInfo, companyName: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      readOnly={!isEditingWebsite}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Owner Name</label>
                    <input
                      type="text"
                      value={websiteInfo.ownerName}
                      onChange={(e) => setWebsiteInfo({ ...websiteInfo, ownerName: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      readOnly={!isEditingWebsite}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input
                      type="email"
                      value={websiteInfo.email}
                      onChange={(e) => setWebsiteInfo({ ...websiteInfo, email: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      readOnly={!isEditingWebsite}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Mobile</label>
                    <input
                      type="tel"
                      value={websiteInfo.mobile}
                      onChange={(e) => setWebsiteInfo({ ...websiteInfo, mobile: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      readOnly={!isEditingWebsite}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">WhatsApp</label>
                    <input
                      type="tel"
                      value={websiteInfo.whatsapp}
                      onChange={(e) => setWebsiteInfo({ ...websiteInfo, whatsapp: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      readOnly={!isEditingWebsite}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                    <textarea
                      value={websiteInfo.address}
                      onChange={(e) => setWebsiteInfo({ ...websiteInfo, address: e.target.value })}
                      rows={2}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 resize-none"
                      readOnly={!isEditingWebsite}
                    />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Logo Upload</h3>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <p className="text-gray-500">Upload company logo (coming soon)</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Request Management Modal */}
        {selectedRequest && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl max-w-2xl w-full p-8 max-h-[90vh] overflow-y-auto">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Manage Service Request</h2>
              
              <div className="space-y-4 mb-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-semibold text-gray-700">Request ID</label>
                    <p className="text-gray-900 font-mono">{selectedRequest.id}</p>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-700">User Name</label>
                    <p className="text-gray-900">{selectedRequest.userName}</p>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-700">User ID</label>
                    <p className="text-gray-900 font-mono">{selectedRequest.userId}</p>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-700">Service</label>
                    <p className="text-gray-900">{selectedRequest.serviceName}</p>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-700">Department</label>
                    <p className="text-gray-900">{selectedRequest.department}</p>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-700">Category</label>
                    <p className="text-gray-900">{selectedRequest.category}</p>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-700">Documents</label>
                    <p className="text-gray-900">{selectedRequest.documents.length} files</p>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-700">Submitted</label>
                    <p className="text-gray-900">{new Date(selectedRequest.submittedAt).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-700">Current Status</label>
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(selectedRequest.status)}`}>
                      {selectedRequest.status}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <label className="text-sm font-semibold text-gray-700 mb-3 block">Update Status</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {['pending', 'processing', 'completed', 'rejected'].map(status => (
                    <button
                      key={status}
                      onClick={() => updateRequestStatus(selectedRequest.id, status as ServiceRequest['status'])}
                      className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                        selectedRequest.status === status
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={() => setSelectedRequest(null)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Update Modal */}
        {showUpdateModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl max-w-2xl w-full p-8 max-h-[90vh] overflow-y-auto">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {editingUpdate ? 'Edit Update' : 'Add New Update'}
              </h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Title *</label>
                  <input
                    type="text"
                    value={updateForm.title}
                    onChange={(e) => setUpdateForm({ ...updateForm, title: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Update title"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
                  <textarea
                    value={updateForm.description}
                    onChange={(e) => setUpdateForm({ ...updateForm, description: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Update description"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Image URL (optional)</label>
                  <input
                    type="url"
                    value={updateForm.image}
                    onChange={(e) => setUpdateForm({ ...updateForm, image: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="https://example.com/image.jpg"
                  />
                  <p className="text-sm text-gray-500 mt-1">Leave empty for default image</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                  <input
                    type="date"
                    value={updateForm.date}
                    onChange={(e) => setUpdateForm({ ...updateForm, date: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="flex space-x-4 mt-8">
                <button
                  onClick={() => {
                    setShowUpdateModal(false);
                    setEditingUpdate(null);
                    setUpdateForm({
                      title: '',
                      description: '',
                      image: '',
                      date: new Date().toISOString().split('T')[0]
                    });
                  }}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpdateSubmit}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  {editingUpdate ? 'Update' : 'Add Update'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Service Modal */}
        {showServiceModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl max-w-2xl w-full p-8 max-h-[90vh] overflow-y-auto">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {editingService ? 'Edit Service' : 'Add New Service'}
              </h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Service Name *</label>
                  <input
                    type="text"
                    value={serviceForm.name}
                    onChange={(e) => setServiceForm({ ...serviceForm, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter service name"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Department *</label>
                    <select
                      value={serviceForm.department}
                      onChange={(e) => setServiceForm({ ...serviceForm, department: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select Department</option>
                      <option value="UIDAI">UIDAI</option>
                      <option value="MEA">MEA</option>
                      <option value="Agriculture">Agriculture</option>
                      <option value="Health">Health</option>
                      <option value="Income Tax">Income Tax</option>
                      <option value="Election Commission">Election Commission</option>
                      <option value="Transport">Transport</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                    <select
                      value={serviceForm.category}
                      onChange={(e) => setServiceForm({ ...serviceForm, category: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select Category</option>
                      <option value="Aadhaar">Aadhaar</option>
                      <option value="Passport">Passport</option>
                      <option value="Govt Schemes">Govt Schemes</option>
                      <option value="Tax Services">Tax Services</option>
                      <option value="Civil Services">Civil Services</option>
                      <option value="Transport Services">Transport Services</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
                  <textarea
                    value={serviceForm.description}
                    onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Service description"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Charges (₹) *</label>
                    <input
                      type="number"
                      value={serviceForm.charges}
                      onChange={(e) => setServiceForm({ ...serviceForm, charges: parseInt(e.target.value) || 0 })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      placeholder="0"
                      min="0"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Time Required *</label>
                    <input
                      type="text"
                      value={serviceForm.timeRequired}
                      onChange={(e) => setServiceForm({ ...serviceForm, timeRequired: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., 15-20 minutes"
                    />
                  </div>
                </div>
              </div>

              <div className="flex space-x-4 mt-8">
                <button
                  onClick={() => {
                    setShowServiceModal(false);
                    setEditingService(null);
                    setServiceForm({
                      name: '',
                      department: '',
                      category: '',
                      description: '',
                      charges: 0,
                      timeRequired: ''
                    });
                  }}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleServiceSubmit}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  {editingService ? 'Update Service' : 'Add Service'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Password Change Modal */}
        {showPasswordModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl max-w-md w-full p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Change Admin Password</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Current Password *</label>
                  <input
                    type="password"
                    value={passwordForm.currentPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter current password"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">New Password *</label>
                  <input
                    type="password"
                    value={passwordForm.newPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter new password"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Confirm New Password *</label>
                  <input
                    type="password"
                    value={passwordForm.confirmPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Confirm new password"
                  />
                </div>
              </div>

              <div className="flex space-x-4 mt-8">
                <button
                  onClick={() => {
                    setShowPasswordModal(false);
                    setPasswordForm({
                      currentPassword: '',
                      newPassword: '',
                      confirmPassword: ''
                    });
                  }}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handlePasswordChange}
                  className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                >
                  Change Password
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;