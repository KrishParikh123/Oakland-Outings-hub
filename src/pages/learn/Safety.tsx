
import React, { useState, useEffect } from 'react';
import PageLayout from '@/components/PageLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { AlertTriangle, Map, Thermometer, Wind, Mountain, Sun, CloudRain, Compass, Droplet, Phone, Bell, Flame, Dog, Leaf, Cloud, Snowflake, Moon, Shield, CheckCircle2, Info, ArrowRight, Download, Printer, Share2, BookOpen } from 'lucide-react';

const Safety = () => {
  const safetySections = [
    {
      title: "Prepare for Microclimates",
      icon: <Thermometer className="h-6 w-6" />,
      content: [
        {
          title: "Hyper-Local Weather Tools",
          details: "Use apps like Weather Underground or NOAA for real-time trail-specific updates. Check local weather stations for accurate forecasts."
        },
        {
          title: "Clothing Tips",
          details: "Layer up with moisture-wicking base layers, windbreakers, and waterproof gear. Pack extra socks and gloves."
        },
        {
          title: "Timing",
          details: "Start hikes early to avoid afternoon fog or temperature drops. Plan for longer hiking times in cooler weather."
        }
      ]
    },
    {
      title: "Fire Awareness",
      icon: <Shield className="h-6 w-6" />,
      content: [
        {
          title: "Emergency Protocols",
          details: "If smoke/fire is spotted, retreat immediately to predetermined evacuation routes. Carry a whistle for emergencies."
        },
        {
          title: "Preventative Measures",
          details: "No smoking/campfires. Pack out flammable trash. Follow all fire restrictions and closures."
        },
        {
          title: "Wind Impact",
          details: "Check wind forecasts using apps like Windy. Strong winds can quickly spread fires."
        }
      ]
    },
    {
      title: "Wildlife Awareness",
      icon: <Dog className="h-6 w-6" />,
      content: [
        {
          title: "Mountain Lions",
          details: "If encountered: Stand tall, maintain eye contact, and back away slowly. Make noise to avoid surprise encounters."
        },
        {
          title: "Coyotes/Raccoons",
          details: "Secure food, avoid feeding wildlife. Keep pets leashed. Store food in bear-proof containers."
        },
        {
          title: "Snakes/Insects",
          details: "Wear high boots, avoid tall grass. Check for ticks post-hike. Watch where you place hands and feet."
        }
      ]
    },
    {
      title: "Poison Oak",
      icon: <Leaf className="h-6 w-6" />,
      content: [
        {
          title: "First Aid",
          details: "Rinse skin with Tecnu or dish soap within 30 minutes. Symptoms include rash and itching. Seek medical help if severe."
        },
        {
          title: "Look-Alikes",
          details: "Differentiate from harmless three-leaved plants like blackberries. Learn to identify by leaf shape and color."
        },
        {
          title: "Visual Aids",
          details: "Use photo guides to identify poison oak. Common in shaded areas and along trails."
        }
      ]
    },
    {
      title: "Limited Cell Service",
      icon: <Phone className="h-6 w-6" />,
      content: [
        {
          title: "Navigation Gear",
          details: "Use offline apps like AllTrails Pro or Gaia GPS. Carry physical maps and compass."
        },
        {
          title: "Emergency Devices",
          details: "Consider satellite messengers like Garmin InReach or PLB for remote areas."
        },
        {
          title: "Check-In System",
          details: "Share hike plans with someone. Include trail name, departure/return times, and emergency contacts."
        }
      ]
    },
    {
      title: "Trail Conditions & Navigation",
      icon: <CloudRain className="h-6 w-6" />,
      content: [
        {
          title: "Hazards",
          details: "Check for mudslides, fallen trees, or eroded paths. Follow trail closures and warnings."
        },
        {
          title: "Markers",
          details: "Follow trail blazes or cairns. Don't shortcut switchbacks. Stay on marked trails."
        },
        {
          title: "Weather Impact",
          details: "Trail conditions can change rapidly with weather. Check recent trail reports."
        }
      ]
    },
    {
      title: "Health & Hydration",
      icon: <Droplet className="h-6 w-6" />,
      content: [
        {
          title: "Heat Exhaustion",
          details: "Recognize symptoms: dizziness, nausea. Hydrate (1L water/hour in heat). Take breaks in shade."
        },
        {
          title: "Sun Protection",
          details: "Use SPF 50+, UV-blocking hats, and sunglasses. Reapply sunscreen frequently."
        },
        {
          title: "First Aid Kit",
          details: "Essentials: bandages, antiseptic, antihistamines, blister tape, space blanket."
        }
      ]
    },
    {
      title: "Seasonal Considerations",
      icon: <Sun className="h-6 w-6" />,
      content: [
        {
          title: "Winter",
          details: "Watch for icy trails. Microspikes may be needed. Creek crossings can be dangerous after rain."
        },
        {
          title: "Summer",
          details: "Heatwaves: hike shaded trails early. Recognize dehydration signs. Carry electrolytes."
        },
        {
          title: "Spring",
          details: "Poison oak is most active. Watch for mud and slippery trails. Creek crossings may be higher."
        }
      ]
    },
    {
      title: "Security & Regulations",
      icon: <Shield className="h-6 w-6" />,
      content: [
        {
          title: "Parking Safety",
          details: "Lock cars. Hide valuables. Use dashcams if possible. Park in designated areas."
        },
        {
          title: "Permits",
          details: "Check if permits are required. Some trails need reservations. Plan ahead."
        },
        {
          title: "Leave No Trace",
          details: "Pack out all trash. Stay on trails. Minimize noise. Respect wildlife."
        }
      ]
    },
    {
      title: "Emergency Response",
      icon: <Bell className="h-6 w-6" />,
      content: [
        {
          title: "If Lost",
          details: "STOP (Stop, Think, Observe, Plan). Stay put if lost. Use whistle (3 blows = distress)."
        },
        {
          title: "Injury Protocol",
          details: "Assign roles (first aider, caller for help). Local emergency numbers: 911, Park Rangers."
        },
        {
          title: "Rescue Tips",
          details: "Use bright clothing to signal rescuers. Stay on trail if possible. Follow rescue instructions."
        }
      ]
    }
  ];

  const [activeTab, setActiveTab] = useState('overview');
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [progress, setProgress] = useState(0);
  const [showEmergencyInfo, setShowEmergencyInfo] = useState(false);

  // Calculate progress for checklist items
  useEffect(() => {
    const totalItems = 15; // Total number of checklist items
    const checkedCount = Object.values(checkedItems).filter(Boolean).length;
    setProgress((checkedCount / totalItems) * 100);
  }, [checkedItems]);

  const handleCheckItem = (id: string) => {
    setCheckedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Emergency info animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowEmergencyInfo(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <PageLayout
      title="Trail Safety Hub"
      subtitle="Essential knowledge for safe outdoor adventures"
      backgroundImage="https://images.unsplash.com/photo-1579613832125-5d34a13ffe2a?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
    >
      {/* Quick Actions Bar */}
      <div className="sticky top-0 z-10 bg-white border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-4 py-2 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="text-forest flex items-center gap-1">
              <Download className="h-4 w-4" /> Save Guide
            </Button>
            <Button variant="ghost" size="sm" className="text-forest flex items-center gap-1">
              <Printer className="h-4 w-4" /> Print
            </Button>
            <Button variant="ghost" size="sm" className="text-forest flex items-center gap-1">
              <Share2 className="h-4 w-4" /> Share
            </Button>
          </div>
          <div className="flex items-center">
            <Badge variant="outline" className="bg-forest/10 text-forest">
              Last Updated: May 2025
            </Badge>
          </div>
        </div>
      </div>

      <section className="py-8">
        <div className="section-container">
          {/* Emergency Alert - Animated entry */}
          <Alert className={`mb-8 border-red-500 bg-red-50 transition-all duration-500 ${showEmergencyInfo ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
            <AlertTriangle className="h-5 w-5 text-red-500" />
            <AlertTitle className="text-red-700">Current Trail Alert</AlertTitle>
            <AlertDescription className="text-red-600">
              Fire danger is HIGH in Oakland Hills. Some trails in Redwood Regional Park are closed. 
              <Button variant="link" className="text-red-700 p-0 h-auto font-bold">
                View Details
              </Button>
            </AlertDescription>
          </Alert>

          {/* Table of Contents */}
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="h-5 w-5 text-forest" />
              <h2 className="text-2xl font-bold text-forest">Trail Safety Guide</h2>
            </div>
            <p className="text-gray-700 max-w-3xl mb-6">
              Navigate our comprehensive safety resources to ensure your Oakland adventures are both enjoyable and safe.
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {['Weather', 'Wildlife', 'Navigation', 'First Aid', 'Emergencies'].map(tag => (
                <Badge key={tag} variant="secondary" className="cursor-pointer hover:bg-gray-200 transition-colors">
                  #{tag}
                </Badge>
              ))}
            </div>
          </div>

          {/* Main Navigation Tabs */}
          <Tabs defaultValue="overview" className="mb-12" onValueChange={setActiveTab}>
            <TabsList className="grid grid-cols-4 mb-8 w-full max-w-4xl mx-auto">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="interactive">Interactive Tools</TabsTrigger>
              <TabsTrigger value="checklist">Safety Checklist</TabsTrigger>
              <TabsTrigger value="emergency">Emergency Guide</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="animate-in fade-in-50">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {safetySections.map((section, index) => (
                  <Card key={index} className="overflow-hidden group hover:shadow-lg transition-all duration-300">
                    <div className="absolute top-0 left-0 w-1 h-full bg-forest transition-all group-hover:w-2"></div>
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="p-2 rounded-full bg-forest/10 text-forest group-hover:bg-forest group-hover:text-white transition-colors">
                            {section.icon}
                          </div>
                          <CardTitle className="text-lg font-medium">{section.title}</CardTitle>
                        </div>
                        <AlertTriangle className="h-4 w-4 text-yellow-500" />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <Accordion type="single" collapsible className="w-full">
                        {section.content.map((item, i) => (
                          <AccordionItem key={i} value={`item-${index}-${i}`}>
                            <AccordionTrigger className="text-sm font-medium hover:text-forest">
                              {item.title}
                            </AccordionTrigger>
                            <AccordionContent>
                              <p className="text-sm text-gray-600 leading-relaxed">{item.details}</p>
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </CardContent>
                    <CardFooter className="pt-0">
                      <Button variant="ghost" size="sm" className="w-full justify-start text-forest hover:text-forest-dark hover:bg-forest/5">
                        Learn more <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Interactive Tools Tab */}
            <TabsContent value="interactive" className="animate-in fade-in-50">
              <div className="grid md:grid-cols-2 gap-8">
                {/* Weather Risk Calculator */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Thermometer className="h-5 w-5 text-forest" />
                      Weather Risk Calculator
                    </CardTitle>
                    <CardDescription>Check current conditions for your trail</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                        <h4 className="font-medium text-amber-800 mb-2 flex items-center gap-2">
                          <AlertTriangle className="h-4 w-4" /> Current Risk: Moderate
                        </h4>
                        <p className="text-sm text-amber-700">Temperatures expected to reach 85°F with moderate winds. Carry extra water and sun protection.</p>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <p className="text-sm text-gray-500">Temperature</p>
                          <p className="text-xl font-bold text-forest">85°F</p>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <p className="text-sm text-gray-500">Wind</p>
                          <p className="text-xl font-bold text-forest">12 mph</p>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <p className="text-sm text-gray-500">Humidity</p>
                          <p className="text-xl font-bold text-forest">45%</p>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <p className="text-sm text-gray-500">Fire Risk</p>
                          <p className="text-xl font-bold text-red-500">High</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full bg-forest hover:bg-forest-dark">Update Forecast</Button>
                  </CardFooter>
                </Card>

                {/* Trail Hazard Map */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Map className="h-5 w-5 text-forest" />
                      Interactive Hazard Map
                    </CardTitle>
                    <CardDescription>View current trail conditions and hazards</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="relative h-[300px] bg-gray-100 rounded-lg overflow-hidden">
                      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80')] bg-cover bg-center opacity-50"></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center p-6 bg-white/80 rounded-lg">
                          <p className="text-gray-700">Interactive map coming soon</p>
                          <p className="text-sm text-gray-500 mt-2">Explore trail conditions, closures, and hazards</p>
                        </div>
                      </div>
                      {/* Map pins for hazards */}
                      <div className="absolute top-1/4 left-1/3 animate-pulse">
                        <div className="h-4 w-4 bg-red-500 rounded-full"></div>
                      </div>
                      <div className="absolute bottom-1/3 right-1/4 animate-pulse">
                        <div className="h-4 w-4 bg-yellow-500 rounded-full"></div>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" className="w-full">
                      View Full Map
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </TabsContent>

            {/* Safety Checklist Tab */}
            <TabsContent value="checklist" className="animate-in fade-in-50">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-forest" />
                    Trail Safety Checklist
                  </CardTitle>
                  <CardDescription>Track your preparation progress</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Preparation Progress</span>
                      <span className="text-sm font-medium">{Math.round(progress)}%</span>
                    </div>
                    <Progress value={progress} className="h-2" />
                  </div>

                  <div className="space-y-4">
                    <div className="border rounded-lg p-4">
                      <h3 className="font-medium mb-3">Essential Gear</h3>
                      <div className="space-y-2">
                        {[
                          { id: 'water', label: 'Water (1L per hour of hiking)' },
                          { id: 'firstaid', label: 'First aid kit' },
                          { id: 'map', label: 'Map/navigation tools' },
                          { id: 'whistle', label: 'Whistle or signaling device' },
                          { id: 'sunprotection', label: 'Sun protection' },
                        ].map(item => (
                          <div key={item.id} className="flex items-center space-x-2">
                            <Checkbox 
                              id={item.id} 
                              checked={checkedItems[item.id] || false}
                              onCheckedChange={() => handleCheckItem(item.id)}
                              className="data-[state=checked]:bg-forest data-[state=checked]:text-white"
                            />
                            <label 
                              htmlFor={item.id}
                              className={`text-sm ${checkedItems[item.id] ? 'line-through text-gray-400' : 'text-gray-700'}`}
                            >
                              {item.label}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="border rounded-lg p-4">
                      <h3 className="font-medium mb-3">Safety Preparations</h3>
                      <div className="space-y-2">
                        {[
                          { id: 'weathercheck', label: 'Check weather forecast' },
                          { id: 'shareplan', label: 'Share hiking plan with someone' },
                          { id: 'trailstatus', label: 'Verify trail status and closures' },
                          { id: 'chargephone', label: 'Fully charge phone' },
                          { id: 'emergencycontacts', label: 'Save emergency contacts' },
                        ].map(item => (
                          <div key={item.id} className="flex items-center space-x-2">
                            <Checkbox 
                              id={item.id} 
                              checked={checkedItems[item.id] || false}
                              onCheckedChange={() => handleCheckItem(item.id)}
                              className="data-[state=checked]:bg-forest data-[state=checked]:text-white"
                            />
                            <label 
                              htmlFor={item.id}
                              className={`text-sm ${checkedItems[item.id] ? 'line-through text-gray-400' : 'text-gray-700'}`}
                            >
                              {item.label}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="border rounded-lg p-4">
                      <h3 className="font-medium mb-3">Knowledge Preparation</h3>
                      <div className="space-y-2">
                        {[
                          { id: 'hazards', label: 'Review trail-specific hazards' },
                          { id: 'wildlife', label: 'Know how to respond to wildlife' },
                          { id: 'poisonoak', label: 'Can identify poison oak' },
                          { id: 'navigation', label: 'Understand trail markers and navigation' },
                          { id: 'emergency', label: 'Know emergency protocols' },
                        ].map(item => (
                          <div key={item.id} className="flex items-center space-x-2">
                            <Checkbox 
                              id={item.id} 
                              checked={checkedItems[item.id] || false}
                              onCheckedChange={() => handleCheckItem(item.id)}
                              className="data-[state=checked]:bg-forest data-[state=checked]:text-white"
                            />
                            <label 
                              htmlFor={item.id}
                              className={`text-sm ${checkedItems[item.id] ? 'line-through text-gray-400' : 'text-gray-700'}`}
                            >
                              {item.label}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full bg-forest hover:bg-forest-dark">
                    Save Checklist
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            {/* Emergency Guide Tab */}
            <TabsContent value="emergency" className="animate-in fade-in-50">
              <div className="grid md:grid-cols-2 gap-8">
                <Card className="border-red-200 bg-red-50">
                  <CardHeader>
                    <CardTitle className="text-red-700 flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5" />
                      Emergency Response Guide
                    </CardTitle>
                    <CardDescription className="text-red-600">
                      Quick reference for emergency situations
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Accordion type="single" collapsible className="w-full">
                      <AccordionItem value="lost">
                        <AccordionTrigger className="text-red-700 font-medium">
                          If You Get Lost
                        </AccordionTrigger>
                        <AccordionContent className="text-red-700">
                          <ol className="list-decimal pl-5 space-y-2">
                            <li><strong>Stop</strong> - Stay where you are, don't wander further.</li>
                            <li><strong>Think</strong> - Remain calm and assess your situation.</li>
                            <li><strong>Observe</strong> - Look for trail markers or landmarks.</li>
                            <li><strong>Plan</strong> - Decide on your next steps carefully.</li>
                            <li>Use your whistle: 3 blasts is the universal distress signal.</li>
                            <li>If you have cell service, call 911 and share your last known location.</li>
                          </ol>
                        </AccordionContent>
                      </AccordionItem>
                      <AccordionItem value="injury">
                        <AccordionTrigger className="text-red-700 font-medium">
                          Medical Emergency
                        </AccordionTrigger>
                        <AccordionContent className="text-red-700">
                          <ol className="list-decimal pl-5 space-y-2">
                            <li>Assess the severity of the injury.</li>
                            <li>For serious injuries, call 911 immediately if possible.</li>
                            <li>Apply appropriate first aid while waiting for help.</li>
                            <li>Keep the injured person warm and comfortable.</li>
                            <li>If evacuation is necessary, designate helpers and a clear plan.</li>
                          </ol>
                        </AccordionContent>
                      </AccordionItem>
                      <AccordionItem value="fire">
                        <AccordionTrigger className="text-red-700 font-medium">
                          Wildfire
                        </AccordionTrigger>
                        <AccordionContent className="text-red-700">
                          <ol className="list-decimal pl-5 space-y-2">
                            <li>If you spot smoke or fire, move away from it immediately.</li>
                            <li>Head downhill and upwind if possible.</li>
                            <li>Avoid canyons and saddles which can funnel fire.</li>
                            <li>If escape is impossible, find an area with minimal vegetation.</li>
                            <li>Call 911 as soon as you are in a safe location.</li>
                          </ol>
                        </AccordionContent>
                      </AccordionItem>
                      <AccordionItem value="wildlife">
                        <AccordionTrigger className="text-red-700 font-medium">
                          Wildlife Encounter
                        </AccordionTrigger>
                        <AccordionContent className="text-red-700">
                          <ol className="list-decimal pl-5 space-y-2">
                            <li><strong>Mountain Lion:</strong> Make yourself look big, make noise, back away slowly. Never run.</li>
                            <li><strong>Coyote:</strong> Maintain eye contact, make noise, throw objects near (not at) the animal.</li>
                            <li><strong>Snake:</strong> Step back slowly, give it space to retreat. Most snakebites occur when people try to move or kill snakes.</li>
                          </ol>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </CardContent>
                </Card>

                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Phone className="h-5 w-5 text-forest" />
                        Emergency Contacts
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div>
                            <p className="font-medium">Emergency Services</p>
                            <p className="text-sm text-gray-500">Police, Fire, Medical</p>
                          </div>
                          <Button variant="outline" className="text-red-600 border-red-200 hover:bg-red-50">
                            911
                          </Button>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div>
                            <p className="font-medium">East Bay Regional Park Police</p>
                            <p className="text-sm text-gray-500">Non-emergency line</p>
                          </div>
                          <Button variant="outline">
                            (510) 881-1833
                          </Button>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div>
                            <p className="font-medium">Oakland Fire Department</p>
                            <p className="text-sm text-gray-500">Non-emergency line</p>
                          </div>
                          <Button variant="outline">
                            (510) 238-4000
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Info className="h-5 w-5 text-forest" />
                        Emergency Preparedness
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="p-4 border rounded-lg">
                          <h4 className="font-medium mb-2">Trail Emergency Plan Template</h4>
                          <p className="text-sm text-gray-600 mb-4">Before every hike, fill out this information and share with a trusted contact</p>
                          <div className="space-y-2 text-sm">
                            <div className="flex">
                              <span className="font-medium w-1/3">Trail Name:</span>
                              <span className="text-gray-500">_________________</span>
                            </div>
                            <div className="flex">
                              <span className="font-medium w-1/3">Start Time:</span>
                              <span className="text-gray-500">_________________</span>
                            </div>
                            <div className="flex">
                              <span className="font-medium w-1/3">Expected Return:</span>
                              <span className="text-gray-500">_________________</span>
                            </div>
                            <div className="flex">
                              <span className="font-medium w-1/3">Emergency Contact:</span>
                              <span className="text-gray-500">_________________</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button variant="outline" className="w-full">
                        <Download className="mr-2 h-4 w-4" /> Download Template
                      </Button>
                    </CardFooter>
                  </Card>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </PageLayout>
  );
};

export default Safety;
