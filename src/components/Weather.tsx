
import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Thermometer, MapPin } from 'lucide-react';

const Weather: React.FC = () => {
  // Mock weather data for popular hiking locations
  const weatherData = [
    {
      location: "Redwood Regional Park",
      currentTemp: 68,
      condition: "Partly Cloudy",
      forecast: [
        { day: "Today", high: 70, low: 55, condition: "Partly Cloudy" },
        { day: "Tomorrow", high: 72, low: 56, condition: "Sunny" },
        { day: "Friday", high: 69, low: 54, condition: "Cloudy" },
      ]
    },
    {
      location: "Mount Diablo",
      currentTemp: 65,
      condition: "Sunny",
      forecast: [
        { day: "Today", high: 67, low: 52, condition: "Sunny" },
        { day: "Tomorrow", high: 70, low: 54, condition: "Sunny" },
        { day: "Friday", high: 66, low: 50, condition: "Partly Cloudy" },
      ]
    },
    {
      location: "Tilden Regional Park",
      currentTemp: 66,
      condition: "Cloudy",
      forecast: [
        { day: "Today", high: 68, low: 54, condition: "Cloudy" },
        { day: "Tomorrow", high: 70, low: 55, condition: "Partly Cloudy" },
        { day: "Friday", high: 67, low: 53, condition: "Sunny" },
      ]
    }
  ];

  return (
    <section id="weather" className="py-16 bg-white">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-forest mb-4">Weather & Trail Conditions</h2>
          <div className="w-20 h-1 bg-forest mx-auto mb-6"></div>
          <p className="text-lg max-w-2xl mx-auto">
            Stay prepared with current conditions at our favorite hiking spots
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {weatherData.map(location => (
            <Card key={location.location} className="overflow-hidden">
              <div className="bg-forest text-white p-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-xl">{location.location}</h3>
                  <Thermometer className="h-6 w-6" />
                </div>
              </div>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-6 pb-6 border-b">
                  <div>
                    <div className="text-4xl font-bold">{location.currentTemp}°F</div>
                    <div className="text-gray-600">{location.condition}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm">Updated</div>
                    <div className="font-medium">Today, 10:00 AM</div>
                  </div>
                </div>
                
                <h4 className="font-bold mb-3">3-Day Forecast</h4>
                <div className="space-y-3">
                  {location.forecast.map(day => (
                    <div key={day.day} className="flex justify-between">
                      <span className="font-medium">{day.day}</span>
                      <span className="text-gray-600">{day.condition}</span>
                      <span>{day.high}° / {day.low}°</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardContent className="p-6">
              <h3 className="text-xl font-bold mb-4 text-forest">Current Trail Alerts</h3>
              <div className="space-y-4">
                <div className="p-3 bg-yellow-50 border-l-4 border-yellow-500 rounded">
                  <h4 className="font-bold">Redwood Regional Park</h4>
                  <p className="text-sm">Trail maintenance on East Ridge Trail through May 15. Some sections may be closed.</p>
                </div>
                <div className="p-3 bg-green-50 border-l-4 border-green-500 rounded">
                  <h4 className="font-bold">Joaquin Miller Park</h4>
                  <p className="text-sm">All trails open and in good condition. Recent rains have made wildflowers bloom.</p>
                </div>
                <div className="p-3 bg-red-50 border-l-4 border-red-500 rounded">
                  <h4 className="font-bold">Mount Diablo</h4>
                  <p className="text-sm">High fire danger in effect. Please exercise caution and carry extra water.</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <h3 className="text-xl font-bold mb-4 text-forest">Seasonal Recommendations</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-bold">Spring (March-May)</h4>
                  <p className="text-sm">Best for wildflower viewing at Mount Diablo and Sibley Volcanic Preserve.</p>
                </div>
                <div>
                  <h4 className="font-bold">Summer (June-August)</h4>
                  <p className="text-sm">Seek shade in Redwood Regional Park and Joaquin Miller Park. Start early to avoid heat.</p>
                </div>
                <div>
                  <h4 className="font-bold">Fall (September-November)</h4>
                  <p className="text-sm">Excellent hiking weather at all locations. Clear views from ridgetops.</p>
                </div>
                <div>
                  <h4 className="font-bold">Winter (December-February)</h4>
                  <p className="text-sm">Watch for muddy trails after rain. Beautiful fern displays in redwood groves.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <div className="text-center mt-10">
          <p className="text-lg max-w-2xl mx-auto">
            For up-to-the-minute weather forecasts and park alerts, check:
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-4">
            <a href="https://www.weather.gov" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-forest hover:underline">
              <Thermometer className="h-4 w-4 mr-1" />
              NOAA Weather Service
            </a>
            <a href="https://www.ebparks.org/alerts" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-forest hover:underline">
              <MapPin className="h-4 w-4 mr-1" />
              East Bay Regional Parks Alerts
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Weather;
