import React, { useState, useEffect } from 'react';
import { Bell, FileText, Clock, CheckCircle, XCircle, Upload, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { mockServices } from '../data/mockData';
import { ServiceRequest, Service } from '../types';

const UserDashboard: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('services');
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [documents, setDocuments] = useState<File[]>([]);
  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    // Load services from localStorage (admin-managed)
    const savedServices = localStorage.getItem('afc_services');
    if (savedServices) {
      setServices(JSON.parse(savedServices));
    } else {
      // Initialize with mock data if no services exist
      setServices(mockServices);
      localStorage.setItem('afc_services', JSON.stringify(mockServices));
    }
  }, []);

  useEffect(() => {
    if (user) {
      const savedRequests = localStorage.getItem('afc_requests');
      if (savedRequests) {
        const allRequests = JSON.parse(savedRequests);
        setRequests(allRequests.filter((req: ServiceRequest) => req.userId === user.id));
      }
    }
  }, [user]);

  const handleServiceRequest = (service: Service) => {
    setSelectedService(service);
  };

  const submitRequest = () => {
    if (!user || !selectedService || documents.length === 0) {
      alert('Please select documents before submitting');
      return;
    }

    // Generate unique AFC request ID
    const allRequests = JSON.parse(localStorage.getItem('afc_requests') || '[]');
    const requestCount = allRequests.length;
    const afcRequestId = `AFC-REQ-${String(requestCount + 1).padStart(4, '0')}`;

    const newRequest: ServiceRequest = {
      id: afcRequestId,
      userId: user.id,
      serviceId: selectedService.id,
      userName: user.name,
      serviceName: selectedService.name,
      department: selectedService.department,
      category: selectedService.category,
      status: 'pending',
      documents: documents,
      submittedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    allRequests.push(newRequest);
    localStorage.setItem('afc_requests', JSON.stringify(allRequests));

    setRequests([...requests, newRequest]);
    setSelectedService(null);
    setDocuments([]);
    
    // Simulate email confirmation
    alert(`Service request submitted successfully!\n\nRequest ID: ${newRequest.id}\nService: ${selectedService.name}\n\nYou will receive updates via email.`);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const fileList = Array.from(e.target.files);
      setDocuments([...documents, ...fileList]);
    }
  };

  const removeDocument = (index: number) => {
    setDocuments(documents.filter((_, i) => i !== index));
  };

  const getStatusIcon = (status: ServiceRequest['status']) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'processing':
        return <AlertCircle className="w-5 h-5 text-blue-500" />;
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'rejected':
        return <XCircle className="w-5 h-5 text-red-500" />;
    }
  };

  const getStatusColor = (status: ServiceRequest['status']) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'processing':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Aadhaar':
        return 'from-blue-500 to-blue-600';
      case 'Passport':
        return 'from-green-500 to-green-600';
      case 'Govt Schemes':
        return 'from-orange-500 to-orange-600';
      default:
        return 'from-gray-500 to-gray-600';
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Welcome, {user.name}
              </h1>
              <p className="text-gray-600 mt-1">{user.email}</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-3 rounded-full">
                <Bell className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="flex space-x-4 bg-white p-2 rounded-xl shadow-sm">
            <button
              onClick={() => setActiveTab('services')}
              className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-colors ${
                activeTab === 'services'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Available Services
            </button>
            <button
              onClick={() => setActiveTab('requests')}
              className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-colors ${
                activeTab === 'requests'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              My Requests ({requests.length})
            </button>
          </div>
        </div>

        {/* Content */}
        {activeTab === 'services' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className={`h-24 bg-gradient-to-r ${getCategoryColor(service.category)} flex items-center justify-between px-6`}>
                  <div className="text-white">
                    <div className="text-2xl font-bold">#{service.serial}</div>
                  </div>
                  <div className="bg-white bg-opacity-20 px-3 py-1 rounded-full text-white text-sm font-semibold">
                    {service.category}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {service.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {service.description}
                  </p>
                  
                  <div className="space-y-2 mb-6">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Department:</span>
                      <span className="font-semibold">{service.department}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Cost:</span>
                      <span className="font-semibold text-green-600">₹{service.charges}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Time:</span>
                      <span className="font-semibold text-blue-600">{service.timeRequired}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleServiceRequest(service)}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 font-semibold"
                  >
                    Request Service
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'requests' && (
          <div className="space-y-6">
            {requests.length === 0 ? (
              <div className="text-center py-16">
                <FileText className="w-24 h-24 mx-auto text-gray-300 mb-6" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No Requests Yet</h3>
                <p className="text-gray-600 mb-6">
                  You haven't submitted any service requests yet.
                </p>
                <button
                  onClick={() => setActiveTab('services')}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Browse Services
                </button>
              </div>
            ) : (
              requests.map((request) => (
                <div
                  key={request.id}
                  className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {request.serviceName}
                      </h3>
                      <p className="text-gray-600 text-sm">
                        Request ID: <span className="font-mono text-blue-600">{request.id}</span>
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(request.status)}
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(request.status)}`}>
                        {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
                    <div>
                      <span className="text-gray-600">Department:</span>
                      <p className="font-semibold">{request.department}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Category:</span>
                      <p className="font-semibold">{request.category}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Submitted:</span>
                      <p className="font-semibold">
                        {new Date(request.submittedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <span className="text-gray-600">Documents:</span>
                      <p className="font-semibold">{request.documents.length} files</p>
                    </div>
                  </div>

                  {/* Status Timeline */}
                  <div className="flex items-center space-x-4 pt-4 border-t">
                    {['pending', 'processing', 'completed'].map((status, index) => (
                      <div key={status} className="flex items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          request.status === status || 
                          (['processing', 'completed', 'rejected'].includes(request.status) && status === 'pending') ||
                          (['completed', 'rejected'].includes(request.status) && status === 'processing')
                            ? 'bg-blue-600 text-white' 
                            : 'bg-gray-200 text-gray-400'
                        }`}>
                          {status === 'pending' && <Clock className="w-4 h-4" />}
                          {status === 'processing' && <AlertCircle className="w-4 h-4" />}
                          {status === 'completed' && <CheckCircle className="w-4 h-4" />}
                        </div>
                        {index < 2 && (
                          <div className={`w-12 h-0.5 ${
                            (['processing', 'completed', 'rejected'].includes(request.status) && index === 0) ||
                            (['completed', 'rejected'].includes(request.status) && index === 1)
                              ? 'bg-blue-600' 
                              : 'bg-gray-200'
                          }`} />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Service Request Modal */}
        {selectedService && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl max-w-md w-full p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Request Service
              </h2>
              
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {selectedService.name}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {selectedService.description}
                </p>
                <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Cost:</span>
                    <span className="font-semibold text-green-600">₹{selectedService.charges}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Time:</span>
                    <span className="font-semibold">{selectedService.timeRequired}</span>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Upload Documents (PDF, JPG, PNG)
                </label>
                <input
                  type="file"
                  multiple
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleFileUpload}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                
                {documents.length > 0 && (
                  <div className="mt-4 space-y-2">
                    {documents.map((doc, index) => (
                      <div key={index} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                        <span className="text-sm text-gray-600">{doc.name}</span>
                        <button
                          onClick={() => removeDocument(index)}
                          className="text-red-500 hover:text-red-700"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={() => setSelectedService(null)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={submitRequest}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Submit Request
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;