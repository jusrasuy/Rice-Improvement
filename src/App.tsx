import React from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, BarElement, ArcElement } from 'chart.js';
import { Line, Bar, Pie } from 'react-chartjs-2';
import { Wheat, Heart, TrendingUp, Globe, Leaf, Users } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  BarElement,
  ArcElement
);

function App() {
  // Chart data for global rice consumption
  const riceConsumptionData = {
    labels: ['2018', '2019', '2020', '2021', '2022', '2023'],
    datasets: [
      {
        label: 'Global Rice Consumption (Million Tons)',
        data: [480, 485, 492, 498, 503, 508],
        borderColor: 'rgb(139, 69, 19)',
        backgroundColor: 'rgba(139, 69, 19, 0.2)',
        borderWidth: 3,
        tension: 0.4,
      },
    ],
  };

  // Nutritional content comparison
  const nutritionalData = {
    labels: ['Carbohydrates', 'Protein', 'Fiber', 'Iron', 'Magnesium', 'B Vitamins'],
    datasets: [
      {
        label: 'White Rice (%DV)',
        data: [28, 8, 2, 3, 6, 12],
        backgroundColor: 'rgba(245, 222, 179, 0.8)',
        borderColor: 'rgb(218, 165, 32)',
        borderWidth: 2,
      },
      {
        label: 'Brown Rice (%DV)',
        data: [23, 10, 14, 6, 21, 25],
        backgroundColor: 'rgba(139, 69, 19, 0.8)',
        borderColor: 'rgb(139, 69, 19)',
        borderWidth: 2,
      },
    ],
  };

  // Health benefits pie chart
  const healthBenefitsData = {
    labels: ['Digestive Health', 'Heart Health', 'Energy Boost', 'Weight Management', 'Brain Function'],
    datasets: [
      {
        data: [25, 22, 20, 18, 15],
        backgroundColor: [
          'rgba(34, 139, 34, 0.8)',
          'rgba(220, 20, 60, 0.8)',
          'rgba(255, 165, 0, 0.8)',
          'rgba(30, 144, 255, 0.8)',
          'rgba(138, 43, 226, 0.8)',
        ],
        borderColor: [
          'rgb(34, 139, 34)',
          'rgb(220, 20, 60)',
          'rgb(255, 165, 0)',
          'rgb(30, 144, 255)',
          'rgb(138, 43, 226)',
        ],
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right' as const,
      },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-amber-900 via-orange-800 to-yellow-900 text-white py-20">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <Wheat className="w-16 h-16 mx-auto mb-6 text-amber-200" />
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-amber-200 to-yellow-200 bg-clip-text text-transparent">
            Rice: The Foundation of Life
          </h1>
          <p className="text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed text-amber-100">
            Discover the nutritional powerhouse that feeds over half the world's population and learn how rice improvement is revolutionizing global health and food security.
          </p>
        </div>
      </section>

      {/* About Rice Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Understanding Rice</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Rice is more than just a staple food—it's a cultural cornerstone and nutritional foundation for billions worldwide.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-amber-100 to-yellow-100 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <Globe className="w-12 h-12 text-amber-600 mb-4" />
              <h3 className="text-2xl font-semibold mb-4 text-gray-800">Global Staple</h3>
              <p className="text-gray-700 leading-relaxed">
                Rice provides 20% of the world's dietary energy supply and is the primary food for over 3.5 billion people across Asia, Africa, and Latin America.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-green-100 to-emerald-100 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <Leaf className="w-12 h-12 text-green-600 mb-4" />
              <h3 className="text-2xl font-semibold mb-4 text-gray-800">Sustainable Crop</h3>
              <p className="text-gray-700 leading-relaxed">
                Modern rice cultivation techniques have improved water efficiency by 40% while increasing yields, making it a sustainable solution for food security.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-blue-100 to-cyan-100 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <Users className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-2xl font-semibold mb-4 text-gray-800">Cultural Heritage</h3>
              <p className="text-gray-700 leading-relaxed">
                With over 40,000 varieties cultivated across different regions, rice represents centuries of agricultural innovation and cultural adaptation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Global Consumption Trends */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Global Rice Consumption Trends</h2>
            <p className="text-xl text-gray-600">
              Rice consumption continues to grow worldwide, reflecting its importance in global food security.
            </p>
          </div>
          
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="h-96">
              <Line data={riceConsumptionData} options={chartOptions} />
            </div>
          </div>
        </div>
      </section>

      {/* Nutritional Benefits */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Nutritional Powerhouse</h2>
            <p className="text-xl text-gray-600">
              Compare the nutritional profiles of different rice varieties and discover their health benefits.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-xl shadow-lg">
              <h3 className="text-2xl font-semibold mb-6 text-gray-800">Nutritional Comparison</h3>
              <div className="h-80">
                <Bar data={nutritionalData} options={chartOptions} />
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white p-6 rounded-xl">
                <Heart className="w-10 h-10 mb-3" />
                <h4 className="text-xl font-semibold mb-2">Heart Health</h4>
                <p>Brown rice contains compounds that help reduce cholesterol levels and support cardiovascular health through its high fiber and magnesium content.</p>
              </div>

              <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white p-6 rounded-xl">
                <TrendingUp className="w-10 h-10 mb-3" />
                <h4 className="text-xl font-semibold mb-2">Energy & Metabolism</h4>
                <p>Rice provides sustained energy release and B-vitamins essential for metabolism, making it ideal for active lifestyles and athletic performance.</p>
              </div>

              <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white p-6 rounded-xl">
                <Leaf className="w-10 h-10 mb-3" />
                <h4 className="text-xl font-semibold mb-2">Digestive Wellness</h4>
                <p>The fiber content in brown rice promotes healthy digestion, while being naturally gluten-free makes it suitable for various dietary needs.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Health Benefits Distribution */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Health Improvement Areas</h2>
            <p className="text-xl text-gray-600">
              Research shows rice consumption contributes to various aspects of health and wellness.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h3 className="text-2xl font-semibold mb-6 text-gray-800 text-center">Health Benefits Distribution</h3>
              <div className="h-80">
                <Pie data={healthBenefitsData} options={pieOptions} />
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-green-500">
                <h4 className="text-xl font-semibold text-gray-800 mb-3">Research Findings</h4>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span>Studies show that brown rice consumption can reduce type 2 diabetes risk by up to 16%</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span>Whole grain rice intake is associated with 20% lower cardiovascular disease risk</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span>Rice-based diets show improved cognitive function in aging populations</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-6 rounded-xl">
                <h4 className="text-xl font-semibold mb-3">Future Improvements</h4>
                <p className="leading-relaxed">
                  Biofortification programs are developing rice varieties with enhanced vitamin A, iron, and zinc content, 
                  potentially reaching 1.5 billion people with improved nutrition by 2030.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Statistics */}
      <section className="py-16 bg-gradient-to-r from-amber-900 via-orange-800 to-yellow-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Rice by the Numbers</h2>
            <p className="text-xl text-amber-100">
              Impressive statistics that showcase rice's global impact on nutrition and health.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center bg-black bg-opacity-20 p-6 rounded-xl backdrop-blur-sm">
              <div className="text-4xl font-bold text-amber-200 mb-2">3.5B+</div>
              <div className="text-amber-100">People depend on rice daily</div>
            </div>
            <div className="text-center bg-black bg-opacity-20 p-6 rounded-xl backdrop-blur-sm">
              <div className="text-4xl font-bold text-amber-200 mb-2">20%</div>
              <div className="text-amber-100">Of global caloric intake</div>
            </div>
            <div className="text-center bg-black bg-opacity-20 p-6 rounded-xl backdrop-blur-sm">
              <div className="text-4xl font-bold text-amber-200 mb-2">40K+</div>
              <div className="text-amber-100">Rice varieties worldwide</div>
            </div>
            <div className="text-center bg-black bg-opacity-20 p-6 rounded-xl backdrop-blur-sm">
              <div className="text-4xl font-bold text-amber-200 mb-2">508M</div>
              <div className="text-amber-100">Tons consumed annually</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <Wheat className="w-12 h-12 mx-auto mb-4 text-amber-400" />
          <h3 className="text-2xl font-semibold mb-4">Rice: Nourishing the Future</h3>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Through continued research, sustainable farming practices, and nutritional improvements, 
            rice remains central to global food security and human health advancement.
          </p>
          <div className="mt-8 text-gray-500">
            <p>&copy; 2025 Rice Improvement Initiative. Data sourced from FAO, WHO, and agricultural research institutions.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;