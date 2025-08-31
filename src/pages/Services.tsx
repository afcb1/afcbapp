import React, { useState, useMemo, useEffect } from 'react';
import { Search, Filter, Clock, DollarSign } from 'lucide-react';
import { mockServices, departments, categories } from '../data/mockData';

const Services: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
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

  const filteredServices = useMemo(() => {
    return services.filter(service => {
      const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           service.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesDepartment = selectedDepartment === 'All' || service.department === selectedDepartment;
      const matchesCategory = selectedCategory === 'All' || service.category === selectedCategory;
      
      return matchesSearch && matchesDepartment && matchesCategory;
    });
  }, [searchTerm, selectedDepartment, selectedCategory, services]);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Aadhaar':
        return 'from-blue-500 to-blue-600';
      case 'Passport':
        return 'from-green-500 to-green-600';
      case 'Govt Schemes':
        return 'from-orange-500 to-orange-600';
      case 'Tax Services':
        return 'from-purple-500 to-purple-600';
      case 'Civil Services':
        return 'from-red-500 to-red-600';
      case 'Transport Services':
        return 'from-indigo-500 to-indigo-600';
      default:
        return 'from-gray-500 to-gray-600';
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

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Our Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive digital services for all your government and official document needs. 
            Fast, secure, and reliable processing.
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Search */}
            <div className="col-span-1 md:col-span-5 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search services..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Department Filter */}
            <div className="col-span-1 md:col-span-3">
              <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>

            {/* Category Filter */}
            <div className="col-span-1 md:col-span-3">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Reset */}
            <div className="col-span-1 md:col-span-1">
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedDepartment('All');
                  setSelectedCategory('All');
                }}
                className="w-full px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center"
              >
                <Filter className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredServices.length} of {services.length} services
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Service Header */}
              <div className={`h-24 bg-gradient-to-r ${getCategoryColor(service.category)} flex items-center justify-between px-6`}>
                <div className="text-white">
                  <div className="text-3xl font-bold">#{service.serial}</div>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryBadgeColor(service.category)} bg-white bg-opacity-90`}>
                  {service.category}
                </div>
              </div>

              {/* Service Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {service.name}
                </h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {service.description}
                </p>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-sm text-gray-600">
                    <span className="font-semibold text-gray-800 w-20">Dept:</span>
                    <span>{service.department}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <DollarSign className="w-4 h-4 mr-1 text-green-600" />
                    <span className="font-semibold text-gray-800 mr-2">Cost:</span>
                    <span className="text-green-600 font-bold">₹{service.charges}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Clock className="w-4 h-4 mr-1 text-blue-600" />
                    <span className="font-semibold text-gray-800 mr-2">Time:</span>
                    <span className="text-blue-600">{service.timeRequired}</span>
                  </div>
                </div>

                <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 font-semibold">
                  Request Service
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredServices.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
              <Search className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Services Found</h3>
            <p className="text-gray-600 mb-6">
              Try adjusting your search criteria or filters to find what you're looking for.
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedDepartment('All');
                setSelectedCategory('All');
              }}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Services;