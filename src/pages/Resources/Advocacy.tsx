import React, { useState } from 'react';
import PageLayout from '@/components/PageLayout';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { 
  Leaf, 
  Globe, 
  TreePine, 
  CalendarDays, 
  User, 
  ArrowRight,
  ThumbsUp,
  Clock,
  Link as LinkIcon,
  MessageSquare,
  Share2,
  ExternalLink,
  MapPin,
  Mail,
  Check,
  Camera,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Send,
  Image,
  Calendar,
  Filter,
  Droplets
} from 'lucide-react';

const Advocacy = () => {
  const [activeTab, setActiveTab] = useState("initiatives");
  const [galleryFilter, setGalleryFilter] = useState("all");
  const [signupDialogOpen, setSignupDialogOpen] = useState(false);
  const [currentProject, setCurrentProject] = useState<any>(null);
  const [projectDetailsOpen, setProjectDetailsOpen] = useState(false);
  const [shareArticleOpen, setShareArticleOpen] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<any>(null);
  
  const [signupForm, setSignupForm] = useState({
    name: '',
    email: '',
    phone: '',
    interests: [] as string[],
    availability: '',
    message: ''
  });
  
  const handleSignupChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setSignupForm(prev => ({ ...prev, [name]: value }));
  };
  
  const handleCheckboxChange = (interest: string) => {
    setSignupForm(prev => {
      const newInterests = prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest];
      return { ...prev, interests: newInterests };
    });
  };
  
  const handleRadioChange = (value: string) => {
    setSignupForm(prev => ({ ...prev, availability: value }));
  };
  
  const submitSignupForm = () => {
    // In a real app, you would send this to your backend
    console.log('Signup form submitted:', signupForm);
    alert('Thanks for signing up! We\'ll be in touch soon.');
    setSignupForm({
      name: '',
      email: '',
      phone: '',
      interests: [],
      availability: '',
      message: ''
    });
    setSignupDialogOpen(false);
  };
  
  const openProjectDetails = (project: typeof conservationProjects[0]) => {
    setCurrentProject(project);
    setProjectDetailsOpen(true);
  };
  
  const handleShareArticle = (article: any) => {
    setSelectedArticle(article);
    setShareArticleOpen(true);
  };
  
  const shareVia = (platform: string) => {
    if (!selectedArticle) return;
    
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(selectedArticle.title);
    const text = encodeURIComponent(`Check out this article: ${selectedArticle.title}`);
    
    let shareUrl = '';
    
    switch (platform) {
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${text}`;
        break;
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
        break;
      case 'email':
        shareUrl = `mailto:?subject=${title}&body=${text}%20${url}`;
        break;
    }
    
    if (shareUrl) {
      window.open(shareUrl, '_blank');
    }
    
    setShareArticleOpen(false);
  };
  
  const conservationProjects = [
    {
      id: 1,
      title: "Sausal Creek Restoration Project",
      description: "Our ongoing partnership with Friends of Sausal Creek to remove invasive species and replant native vegetation along this important Oakland watershed that runs from the hills to the Bay.",
      location: "Dimond Canyon Park, Oakland",
      progress: 68,
      image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
      impact: "Removed 250+ invasive plants; planted 120 native species; monitored water quality improvements",
      nextEvent: "May 25, 2025",
      partner: "Friends of Sausal Creek"
    },
    {
      id: 2,
      title: "East Bay Hills Fire Prevention",
      description: "Collaborative effort to create defensible spaces while preserving native habitats in Oakland's wildland-urban interface, focusing on sustainable approaches to reducing fire danger.",
      location: "Multiple sites in Oakland Hills",
      progress: 42,
      image: "https://images.unsplash.com/photo-1599940824399-b87987ceb72a?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
      impact: "Cleared 1.5 miles of fire breaks; educated 200+ residents; distributed native, fire-resistant plant guides",
      nextEvent: "June 8, 2025",
      partner: "Oakland Firesafe Council"
    },
    {
      id: 3,
      title: "Redwood Creek Watershed Monitoring",
      description: "Student-led water quality testing and microplastic assessment in streams flowing through Oakland to the Bay, providing valuable data to local conservation agencies.",
      location: "Redwood Regional Park",
      progress: 75,
      image: "https://images.unsplash.com/photo-1590452224879-867e8012a828?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
      impact: "12 months of continuous data collection; identified 2 pollution sources; presented findings to Oakland City Council",
      nextEvent: "Ongoing weekly",
      partner: "The Watershed Project"
    }
  ];

  const advocacyArticles = [
    {
      id: 1,
      title: "Stewardship to State Policy: Using Trees to Transform Oakland, CA",
      excerpt: "Why Oakland needs more trees, especially in underserved neighborhoods, and how our club is taking action to address environmental inequity in our city.",
      author: "Emma Johnson",
      authorRole: "Club President",
      authorAvatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
      date: "April 28, 2025",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
      category: "Environmental Justice",
      likes: 42,
      comments: 17,
      url: "https://www.vibrantcitieslab.com/case-studies/stewardship-to-state-policy-using-trees-to-transform-oakland-ca/",
    },
    {
      id: 2,
      title: "San Francisco Bay Microplastics Project",
      excerpt: "Results from our year-long study of microplastic pollution in Sausal Creek and Lake Merritt, with recommendations for policy changes and individual action.",
      author: "Tyler Williams",
      authorRole: "Trip Coordinator",
      authorAvatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
      date: "April 15, 2025",
      readTime: "10 min read",
      image: "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
      category: "Research",
      likes: 38,
      comments: 24,
      url: "https://www.sfei.org/projects/san-francisco-bay-microplastics-project",
    },
    {
      id: 3,
      title: "Youth Have More Stakes in the Climate Crisis. Don't Ignore Them",
      excerpt: "Our generation will inherit the consequences of today's environmental decisions. Here's why youth perspectives are essential in Oakland's climate action planning.",
      author: "Aisha Patel",
      authorRole: "Conservation Director",
      authorAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
      date: "March 22, 2025",
      readTime: "8 min read",
      image: "https://images.unsplash.com/photo-1518381057566-7a160e8c34b9?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
      category: "Opinion",
      likes: 56,
      comments: 31,
      url: "https://www.earth.org/youth-have-more-stakes-in-the-climate-crisis-lets-give-them-a-permanent-seat-at-the-table/",
    },
    {
      id: 4,
      title: "Most Oaklanders Live 10 Minutes from a Park—but Those Parks Are Unevenly Distributed",
      excerpt: "Our analysis of public transportation routes to Oakland parks reveals disparities in access. Here's how the city can improve equity in outdoor recreation.",
      author: "Marcus Chen",
      authorRole: "Outreach Coordinator",
      authorAvatar: "https://images.unsplash.com/photo-1531384441138-2736e62e0919?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
      date: "March 10, 2025",
      readTime: "9 min read",
      image: "https://images.unsplash.com/photo-1500635523027-2f05e513f066?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
      category: "Environmental Justice",
      likes: 29,
      comments: 13,
      url: "https://www.oaklandside.org/2024/05/22/oakland-parkscore-trust-for-public-land-ranks-52/",
    },
    {
      id: 5,
      title: "Oakland Joins Bloomberg American Sustainable Cities Initiative",
      excerpt: "We sat down with Oakland's Chief Resilience Officer to discuss how the city is preparing for climate impacts and how students can get involved.",
      author: "Samantha Lee",
      authorRole: "Club Secretary",
      authorAvatar: "https://images.unsplash.com/photo-1581403341630-a6e0b9d2eaaf?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
      date: "February 28, 2025",
      readTime: "12 min read",
      image: "https://images.unsplash.com/photo-1573052905904-34ad8c27f0cc?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
      category: "Interviews",
      likes: 34,
      comments: 8,
      url: "https://www.publicceo.com/2024/03/oakland-joins-bloomberg-american-sustainable-cities-initiative-to-propel-urban-innovation-and-black-business-incubation-through-urban-forest-plan/",
    }
  ];

  const policyPositions = [
    {
      title: "Urban Forest Expansion",
      description: "Support policies that increase Oakland's tree canopy coverage from the current 24% to at least 40% by 2035, with priority focus on neighborhoods with the lowest existing coverage.",
      rationale: "Oakland's tree canopy is unevenly distributed, with low-income neighborhoods having significantly less shade coverage. Expanding the urban forest improves air quality, reduces urban heat island effects, and provides mental health benefits.",
      actions: [
        "Testimony at City Council meetings in support of the Oakland Urban Forestry Plan",
        "Tree planting events in priority neighborhoods",
        "Educational workshops on tree benefits and care"
      ]
    },
    {
      title: "Public Transportation to Parks",
      description: "Advocate for improved public transit connections between Oakland neighborhoods and regional parks, particularly for communities with low car ownership rates.",
      rationale: "Many Oakland residents lack reliable transportation to access regional parks and open spaces. By improving public transit options to natural areas, we can ensure all residents have equitable access to the physical and mental health benefits of outdoor recreation.",
      actions: [
        "Student-led transportation survey and report",
        "Partnership with AC Transit on weekend service to parks",
        "Development of multilingual guides for taking public transit to local trails"
      ]
    },
    {
      title: "Plastic Pollution Reduction",
      description: "Support measures that reduce single-use plastics in Oakland, with particular focus on items commonly found in our waterway cleanups.",
      rationale: "Our club's monitoring of Sausal Creek and Lake Merritt has documented significant plastic pollution that harms aquatic ecosystems and eventually flows into San Francisco Bay. Reducing plastic use at the source is the most effective solution.",
      actions: [
        "Presentation of our microplastic research to Oakland City Council",
        "School-wide campaign to reduce single-use plastics",
        "Partnership with local businesses on reusable container programs"
      ]
    },
    {
      title: "Youth Involvement in Environmental Planning",
      description: "Advocate for formal youth representation in Oakland's environmental decision-making bodies, including the Parks and Recreation Advisory Commission.",
      rationale: "Young people have the most at stake in long-term environmental decisions yet are rarely consulted in policy development. Our club believes in \"nothing about us without us\" - youth deserve a seat at the table.",
      actions: [
        "Campaign for the creation of a Youth Environmental Advisory Committee",
        "Regular attendance and public comment at relevant commission meetings",
        "Development of a youth-focused climate action agenda for Oakland"
      ]
    }
  ];

  const upcomingEvents = [
    {
      title: "Oakland City Council - Environmental Committee",
      date: "May 18, 2025",
      time: "4:00 PM",
      location: "City Hall, Hearing Room 1",
      description: "Our club will present findings from our year-long water quality monitoring project in Sausal Creek.",
      type: "Public Meeting"
    },
    {
      title: "East Bay Regional Park Board Meeting",
      date: "June 2, 2025",
      time: "2:00 PM",
      location: "EBRPD Headquarters",
      description: "Public hearing on trail expansion project; we'll advocate for improved trail connections between Oakland neighborhoods and regional parks.",
      type: "Public Meeting"
    },
    {
      title: "Tree Planting Day - East Oakland",
      date: "June 12, 2025",
      time: "9:00 AM - 1:00 PM",
      location: "Various locations in East Oakland",
      description: "Partnership with Oakland Urban Forestry to plant 50 trees in neighborhoods with low tree canopy coverage.",
      type: "Volunteer Action"
    },
    {
      title: "Youth Climate Justice Summit",
      date: "July 8-9, 2025",
      time: "9:00 AM - 4:00 PM",
      location: "Head-Royce School",
      description: "Two-day summit bringing together student environmental leaders from across Oakland schools to develop a unified youth climate agenda.",
      type: "Conference"
    }
  ];

  return (
    <PageLayout
      title="Environmental Advocacy"
      subtitle="Taking action to protect Oakland's natural resources"
      backgroundImage="https://images.unsplash.com/photo-1472145246862-b24cf25c4a36?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
    >
      <section className="py-16">
        <div className="section-container max-w-6xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-center text-forest mb-4">Our Advocacy Work</h2>
            <p className="text-center text-lg text-gray-700 max-w-3xl mx-auto">
              The Oakland Outings Hub isn't just about enjoying nature—we're committed to protecting it. 
              Through research, education, and direct action, our student members advocate for environmental 
              policies that benefit our community and ensure equitable access to healthy outdoor spaces for 
              all Oakland residents.
            </p>
          </div>
          
          <Tabs defaultValue="initiatives" className="mb-16" onValueChange={setActiveTab}>
            <div className="flex justify-center mb-8">
              <TabsList className="grid w-full max-w-2xl grid-cols-3">
                <TabsTrigger value="initiatives">Current Initiatives</TabsTrigger>
                <TabsTrigger value="articles">Advocacy Articles</TabsTrigger>
                <TabsTrigger value="policy">Policy Positions</TabsTrigger>
              </TabsList>
            </div>
            
            <div className="flex justify-end mb-6">
              <Button 
                onClick={() => setSignupDialogOpen(true)}
                className="bg-forest hover:bg-forest-dark"
              >
                <User className="mr-2 h-4 w-4" />
                Volunteer Sign Up
              </Button>
            </div>
            
            <TabsContent value="initiatives">
              <div className="space-y-10">
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <div className="flex items-center mb-6">
                    <Leaf className="h-8 w-8 text-forest mr-3" />
                    <h3 className="text-2xl font-bold text-forest">Active Conservation Projects</h3>
                  </div>
                  
                  <div className="grid gap-8">
                    {conservationProjects.map((project) => (
                      <Card 
                        key={project.id} 
                        className="hover:shadow-lg transition-shadow duration-300 cursor-pointer"
                        onClick={() => openProjectDetails(project)}
                      >
                        <div className="md:flex">
                          <div className="md:w-1/3 h-48 md:h-auto overflow-hidden">
                            <img 
                              src={project.image} 
                              alt={project.title} 
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="md:w-2/3 p-6">
                            <CardTitle className="text-xl text-forest mb-2">{project.title}</CardTitle>
                            <div className="flex items-center text-sm text-gray-500 mb-4">
                              <LinkIcon className="h-4 w-4 mr-2" />
                              <span>Partner: {project.partner}</span>
                            </div>
                            <CardDescription className="mb-4">
                              {project.description}
                            </CardDescription>
                            
                            <div className="mb-4">
                              <div className="flex justify-between text-sm mb-1">
                                <span>Project Progress</span>
                                <span>{project.progress}%</span>
                              </div>
                              <Progress value={project.progress} className="h-2" />
                            </div>
                            
                            <div className="grid md:grid-cols-2 gap-4 mb-4">
                              <div>
                                <h4 className="text-sm font-medium text-gray-700">Location</h4>
                                <p className="text-sm text-gray-600">{project.location}</p>
                              </div>
                              <div>
                                <h4 className="text-sm font-medium text-gray-700">Next Event</h4>
                                <p className="text-sm text-gray-600">{project.nextEvent}</p>
                              </div>
                            </div>
                            
                            <div>
                              <h4 className="text-sm font-medium text-gray-700 mb-1">Impact Highlights</h4>
                              <p className="text-sm text-gray-600">{project.impact}</p>
                            </div>
                            
                            <div className="mt-4 flex justify-end">
                              <Button 
                                variant="outline" 
                                size="sm" 
                                className="mt-4 border-forest text-forest hover:bg-forest-light"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSignupDialogOpen(true);
                                }}
                              >
                                Get Involved <ArrowRight className="ml-2 h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
                
                <div className="bg-forest-light p-6 rounded-lg">
                  <div className="flex items-center mb-6">
                    <CalendarDays className="h-7 w-7 text-forest mr-3" />
                    <h3 className="text-2xl font-bold text-forest">Upcoming Advocacy Events</h3>
                  </div>
                  
                  <div className="flex justify-end mb-6">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setGalleryFilter(galleryFilter === 'all' ? 'recent' : 'all')}
                      className="flex items-center">
                      <Filter className="mr-2 h-4 w-4" />
                      {galleryFilter === 'all' ? 'Show Recent Only' : 'Show All'}
                    </Button>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    {upcomingEvents.map((event, index) => (
                      <Card key={index} className="bg-white">
                        <CardHeader className="pb-2">
                          <div className="flex justify-between items-start">
                            <CardTitle className="text-lg text-forest">{event.title}</CardTitle>
                            <Badge variant={event.type === "Public Meeting" ? "outline" : 
                                         event.type === "Volunteer Action" ? "secondary" : 
                                         "default"}>
                              {event.type}
                            </Badge>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            <div className="flex items-center text-sm">
                              <CalendarDays className="h-4 w-4 mr-2 text-gray-500" />
                              <span>{event.date}, {event.time}</span>
                            </div>
                            <div className="flex items-start text-sm">
                              <Globe className="h-4 w-4 mr-2 text-gray-500 mt-0.5" />
                              <span>{event.location}</span>
                            </div>
                            <p className="text-sm text-gray-700">{event.description}</p>
                          </div>
                        </CardContent>
                        <CardFooter className="pt-0">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="mt-4 border-forest text-forest hover:bg-forest-light"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSignupDialogOpen(true);
                            }}
                          >
                            Get Involved <ArrowRight className="ml-2 h-4 w-4" />
                          </Button>
                        </CardFooter>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="articles">
              <div className="columns-1 sm:columns-2 lg:columns-3 gap-6">
                {advocacyArticles.map((article) => (
                  <Card key={article.id} className="break-inside-avoid mb-6 overflow-hidden flex flex-col">
                    <div className="h-48 overflow-hidden">
                      <img 
                        src={article.image} 
                        alt={article.title} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start mb-2">
                        <Badge className="bg-forest hover:bg-forest-dark">{article.category}</Badge>
                        <div className="flex items-center text-gray-500 text-xs">
                          <CalendarDays className="h-3 w-3 mr-1" />
                          <span>{article.date}</span>
                        </div>
                      </div>
                      <CardTitle className="text-lg">
                        <a href={article.url} target="_blank" rel="noopener noreferrer" className="hover:text-forest transition-colors">
                          {article.title}
                        </a>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pb-2 flex-grow">
                      <p className="text-sm text-gray-700 mb-4">{article.excerpt}</p>
                      <div className="flex items-center">
                        <div className="h-8 w-8 rounded-full overflow-hidden mr-2">
                          <img 
                            src={article.authorAvatar} 
                            alt={article.author} 
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">{article.author}</div>
                          <div className="text-xs text-gray-500">{article.readTime}</div>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="pt-0 flex justify-between items-center text-sm text-gray-500">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center">
                          <ThumbsUp className="h-4 w-4 mr-1" />
                          <span>{article.likes}</span>
                        </div>
                        <div className="flex items-center">
                          <MessageSquare className="h-4 w-4 mr-1" />
                          <span>{article.comments}</span>
                        </div>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="p-0 h-6 w-6"
                          onClick={(e) => {
                            e.preventDefault();
                            handleShareArticle(article);
                          }}
                        >
                          <Share2 className="h-4 w-4" />
                        </Button>
                      </div>
                      <a href={article.url} target="_blank" rel="noopener noreferrer" className="text-forest hover:underline">Read more</a>
                    </CardFooter>
                  </Card>
                ))}
              </div>
              
              <div className="mt-12 text-center">
                <Button className="bg-forest hover:bg-forest-dark">
                  View All Articles
                </Button>
              </div>
            </TabsContent>
            
            <TabsContent value="policy">
              <div className="space-y-10">
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <div className="flex items-center mb-6">
                    <TreePine className="h-8 w-8 text-forest mr-3" />
                    <h3 className="text-2xl font-bold text-forest">Our Policy Positions</h3>
                  </div>
                  
                  <p className="mb-8 text-gray-700">
                    Oakland Outings Hub advocates for environmental policies that protect natural resources, 
                    promote access to green spaces, and address climate change with a focus on environmental justice. 
                    These positions are developed through student research, community engagement, and consultation 
                    with environmental experts.
                  </p>
                  
                  <div className="space-y-8">
                    {policyPositions.map((policy, index) => (
                      <Card key={index}>
                        <CardHeader className="bg-forest-light">
                          <CardTitle className="text-forest">{policy.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="pt-6">
                          <p className="font-medium mb-2">{policy.description}</p>
                          
                          <div className="mt-4 mb-4">
                            <h4 className="font-medium text-forest mb-2">Why This Matters:</h4>
                            <p className="text-gray-700">{policy.rationale}</p>
                          </div>
                          
                          <div>
                            <h4 className="font-medium text-forest mb-2">Our Actions:</h4>
                            <ul className="list-disc pl-5 space-y-1">
                              {policy.actions.map((action, i) => (
                                <li key={i} className="text-gray-700">{action}</li>
                              ))}
                            </ul>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
                
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-6">
                  <h3 className="text-xl font-bold text-amber-800 mb-4">Our Advocacy Process</h3>
                  <p className="text-amber-700 mb-6">
                    Oakland Outings Hub approaches advocacy through a systematic, research-driven process:
                  </p>
                  
                  <div className="grid md:grid-cols-4 gap-4">
                    <div className="bg-white p-4 rounded shadow-sm">
                      <div className="flex items-center mb-3">
                        <div className="bg-amber-100 text-amber-800 h-8 w-8 rounded-full flex items-center justify-center font-bold mr-2">1</div>
                        <h4 className="font-medium">Research</h4>
                      </div>
                      <p className="text-sm text-gray-600">
                        We gather data through field research, literature review, and community surveys to develop evidence-based positions.
                      </p>
                    </div>
                    
                    <div className="bg-white p-4 rounded shadow-sm">
                      <div className="flex items-center mb-3">
                        <div className="bg-amber-100 text-amber-800 h-8 w-8 rounded-full flex items-center justify-center font-bold mr-2">2</div>
                        <h4 className="font-medium">Community Input</h4>
                      </div>
                      <p className="text-sm text-gray-600">
                        We consult with Oakland residents, community organizations, and experts to ensure our positions reflect local needs.
                      </p>
                    </div>
                    
                    <div className="bg-white p-4 rounded shadow-sm">
                      <div className="flex items-center mb-3">
                        <div className="bg-amber-100 text-amber-800 h-8 w-8 rounded-full flex items-center justify-center font-bold mr-2">3</div>
                        <h4 className="font-medium">Position Development</h4>
                      </div>
                      <p className="text-sm text-gray-600">
                        Club members collectively draft and vote on policy positions with faculty guidance to ensure accuracy and feasibility.
                      </p>
                    </div>
                    
                    <div className="bg-white p-4 rounded shadow-sm">
                      <div className="flex items-center mb-3">
                        <div className="bg-amber-100 text-amber-800 h-8 w-8 rounded-full flex items-center justify-center font-bold mr-2">4</div>
                        <h4 className="font-medium">Action</h4>
                      </div>
                      <p className="text-sm text-gray-600">
                        We implement multiple strategies including public testimony, direct service, education, and partnership with other organizations.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-forest-light p-6 rounded-lg text-center">
                  <h3 className="text-xl font-bold text-forest mb-4">Join Our Advocacy Efforts</h3>
                  <p className="mb-6 max-w-3xl mx-auto">
                    Interested in environmental advocacy? Join our team of student activists working to make Oakland 
                    a greener, more equitable city. No prior experience necessary—just bring your passion and ideas!
                  </p>
                  <Button className="bg-forest hover:bg-forest-dark">
                    Get Involved
                  </Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
          
          <div className="mt-16">
            <h2 className="text-3xl font-bold text-center text-forest mb-8">Our Impact</h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <Card>
                <CardHeader className="text-center">
                  <div className="mx-auto bg-forest text-white w-16 h-16 rounded-full flex items-center justify-center mb-4">
                    <TreePine className="h-8 w-8" />
                  </div>
                  <CardTitle className="text-4xl font-bold text-forest">120+</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-gray-700">Native trees and plants added to Oakland's urban landscape through our planting initiatives</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="text-center">
                  <div className="mx-auto bg-forest text-white w-16 h-16 rounded-full flex items-center justify-center mb-4">
                    <User className="h-8 w-8" />
                  </div>
                  <CardTitle className="text-4xl font-bold text-forest">500+</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-gray-700">Community members engaged through workshops, presentations, and direct outreach about environmental issues</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="text-center">
                  <div className="mx-auto bg-forest text-white w-16 h-16 rounded-full flex items-center justify-center mb-4">
                    <Globe className="h-8 w-8" />
                  </div>
                  <CardTitle className="text-4xl font-bold text-forest">5</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-gray-700">Policy changes influenced through our research, testimony, and advocacy at the local government level</p>
                </CardContent>
              </Card>
            </div>
            
            <div className="mt-16 bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold text-forest mb-6">Partner Organizations</h3>
              <p className="mb-8 text-gray-700">
                Oakland Outings Hub collaborates with these outstanding local organizations to maximize our impact:
              </p>
              
              <div className="relative h-96 mb-10 rounded-lg overflow-hidden">
                <div id="project-map" className="w-full h-full bg-gray-200">
                  {/* This would be a real map in production */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="h-12 w-12 text-forest mx-auto mb-2" />
                      <h3 className="text-xl font-bold text-gray-700">Interactive Map</h3>
                      <p className="text-gray-600 max-w-md mx-auto">
                        In a complete implementation, this would show an interactive map with project locations.
                      </p>
                    </div>
                  </div>
                  
                  {/* These would be actual map markers positioned over real locations */}
                  <div className="absolute top-1/4 left-1/3 transform -translate-x-1/2 -translate-y-1/2">
                    <div 
                      className="w-8 h-8 bg-forest text-white rounded-full flex items-center justify-center cursor-pointer hover:bg-forest-dark transition-colors"
                      onClick={() => openProjectDetails(conservationProjects[0])}
                    >
                      <Leaf className="h-4 w-4" />
                    </div>
                  </div>
                  
                  <div className="absolute top-2/3 left-2/3 transform -translate-x-1/2 -translate-y-1/2">
                    <div 
                      className="w-8 h-8 bg-forest text-white rounded-full flex items-center justify-center cursor-pointer hover:bg-forest-dark transition-colors"
                      onClick={() => openProjectDetails(conservationProjects[1])}
                    >
                      <TreePine className="h-4 w-4" />
                    </div>
                  </div>
                  
                  <div className="absolute top-1/2 right-1/4 transform -translate-x-1/2 -translate-y-1/2">
                    <div 
                      className="w-8 h-8 bg-forest text-white rounded-full flex items-center justify-center cursor-pointer hover:bg-forest-dark transition-colors"
                      onClick={() => openProjectDetails(conservationProjects[2])}
                    >
                      <Droplets className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </div>
            
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="bg-gray-100 h-20 w-full rounded-md flex items-center justify-center mb-2">
                    <span className="text-lg font-bold text-forest">East Bay Regional Parks</span>
                  </div>
                </div>
                <div className="text-center">
                  <div className="bg-gray-100 h-20 w-full rounded-md flex items-center justify-center mb-2">
                    <span className="text-lg font-bold text-forest">Friends of Sausal Creek</span>
                  </div>
                </div>
                <div className="text-center">
                  <div className="bg-gray-100 h-20 w-full rounded-md flex items-center justify-center mb-2">
                    <span className="text-lg font-bold text-forest">Oakland Climate Action</span>
                  </div>
                </div>
                <div className="text-center">
                  <div className="bg-gray-100 h-20 w-full rounded-md flex items-center justify-center mb-2">
                    <span className="text-lg font-bold text-forest">The Watershed Project</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Conservation Project Details Dialog */}
      <Dialog open={projectDetailsOpen} onOpenChange={setProjectDetailsOpen}>
        <DialogContent className="sm:max-w-[700px]">
          {currentProject && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl text-forest">{currentProject.title}</DialogTitle>
                <DialogDescription>
                  Conservation project at {currentProject.location}
                </DialogDescription>
              </DialogHeader>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <div className="rounded-md overflow-hidden">
                    <img 
                      src={currentProject.image} 
                      alt={currentProject.title} 
                      className="w-full h-auto object-cover"
                    />
                  </div>
                  
                  <div className="mt-4 space-y-3">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-2 text-forest" />
                      <span className="text-sm text-gray-700">{currentProject.location}</span>
                    </div>
                    
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-2 text-forest" />
                      <span className="text-sm text-gray-700">Next event: {currentProject.nextEvent}</span>
                    </div>
                    
                    <div className="flex items-center">
                      <User className="h-4 w-4 mr-2 text-forest" />
                      <span className="text-sm text-gray-700">Partner: {currentProject.partner}</span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="font-medium mb-2">About This Project</h3>
                    <p className="text-sm text-gray-700">{currentProject.description}</p>
                  </div>
                  
                  <div>
                    <h3 className="font-medium mb-2">Impact</h3>
                    <p className="text-sm text-gray-700">{currentProject.impact}</p>
                  </div>
                  
                  <div>
                    <h3 className="font-medium mb-2">Current Progress</h3>
                    <Progress value={currentProject.progress} className="h-2 mb-2" />
                    <p className="text-xs text-gray-600 text-right">{currentProject.progress}% complete</p>
                  </div>
                  
                  <div className="pt-6">
                    <Button 
                      className="w-full bg-forest hover:bg-forest-dark"
                      onClick={() => {
                        setProjectDetailsOpen(false);
                        setSignupDialogOpen(true);
                      }}
                    >
                      Volunteer for This Project
                    </Button>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h3 className="font-medium mb-3">Project Gallery</h3>
                <div className="grid grid-cols-4 gap-2">
                  {/* These would be actual project photos in production */}
                  <div className="bg-gray-100 h-16 rounded flex items-center justify-center">
                    <Camera className="h-6 w-6 text-gray-400" />
                  </div>
                  <div className="bg-gray-100 h-16 rounded flex items-center justify-center">
                    <Camera className="h-6 w-6 text-gray-400" />
                  </div>
                  <div className="bg-gray-100 h-16 rounded flex items-center justify-center">
                    <Camera className="h-6 w-6 text-gray-400" />
                  </div>
                  <div className="bg-gray-100 h-16 rounded flex items-center justify-center">
                    <Camera className="h-6 w-6 text-gray-400" />
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Volunteer Sign-up Dialog */}
      <Dialog open={signupDialogOpen} onOpenChange={setSignupDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Volunteer Sign-up</DialogTitle>
            <DialogDescription>
              Join our conservation and advocacy efforts. Fill out this form to get started.
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">Name</Label>
              <Input 
                id="name" 
                name="name" 
                value={signupForm.name} 
                onChange={handleSignupChange} 
                className="col-span-3" 
                required 
              />
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="email" className="text-right">Email</Label>
              <Input 
                id="email" 
                name="email" 
                type="email" 
                value={signupForm.email} 
                onChange={handleSignupChange} 
                className="col-span-3" 
                required 
              />
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="phone" className="text-right">Phone</Label>
              <Input 
                id="phone" 
                name="phone" 
                value={signupForm.phone} 
                onChange={handleSignupChange} 
                className="col-span-3" 
              />
            </div>
            
            <div className="grid grid-cols-4 items-start gap-4">
              <Label className="text-right pt-2">Interests</Label>
              <div className="col-span-3 space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="restoration" 
                    checked={signupForm.interests.includes('restoration')} 
                    onCheckedChange={() => handleCheckboxChange('restoration')}
                  />
                  <Label htmlFor="restoration">Habitat Restoration</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="education" 
                    checked={signupForm.interests.includes('education')} 
                    onCheckedChange={() => handleCheckboxChange('education')}
                  />
                  <Label htmlFor="education">Environmental Education</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="policy" 
                    checked={signupForm.interests.includes('policy')} 
                    onCheckedChange={() => handleCheckboxChange('policy')}
                  />
                  <Label htmlFor="policy">Policy Advocacy</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="monitoring" 
                    checked={signupForm.interests.includes('monitoring')} 
                    onCheckedChange={() => handleCheckboxChange('monitoring')}
                  />
                  <Label htmlFor="monitoring">Environmental Monitoring</Label>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-4 items-start gap-4">
              <Label className="text-right pt-2">Availability</Label>
              <RadioGroup 
                className="col-span-3 space-y-2"
                value={signupForm.availability}
                onValueChange={handleRadioChange}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="weekdays" id="weekdays" />
                  <Label htmlFor="weekdays">Weekdays</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="weekends" id="weekends" />
                  <Label htmlFor="weekends">Weekends</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="both" id="both" />
                  <Label htmlFor="both">Both</Label>
                </div>
              </RadioGroup>
            </div>
            
            <div className="grid grid-cols-4 items-start gap-4">
              <Label htmlFor="message" className="text-right pt-2">Message</Label>
              <Textarea 
                id="message" 
                name="message" 
                value={signupForm.message} 
                onChange={handleSignupChange} 
                className="col-span-3" 
                placeholder="Tell us about your skills or why you're interested in our advocacy work" 
              />
            </div>
          </div>
          
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setSignupDialogOpen(false)}>Cancel</Button>
            <Button 
              type="button" 
              onClick={submitSignupForm} 
              className="bg-forest hover:bg-forest-dark"
              disabled={!signupForm.name || !signupForm.email}
            >
              Submit
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Share Article Dialog */}
      <Dialog open={shareArticleOpen} onOpenChange={setShareArticleOpen}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Share This Article</DialogTitle>
            <DialogDescription>
              Share "{selectedArticle?.title}" via your preferred platform.
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid grid-cols-2 gap-4 py-4">
            <Button 
              variant="outline" 
              className="flex items-center justify-center"
              onClick={() => shareVia('facebook')}
            >
              <Facebook className="mr-2 h-4 w-4 text-blue-600" />
              Facebook
            </Button>
            
            <Button 
              variant="outline" 
              className="flex items-center justify-center"
              onClick={() => shareVia('twitter')}
            >
              <Twitter className="mr-2 h-4 w-4 text-blue-400" />
              Twitter
            </Button>
            
            <Button 
              variant="outline" 
              className="flex items-center justify-center"
              onClick={() => shareVia('linkedin')}
            >
              <Linkedin className="mr-2 h-4 w-4 text-blue-700" />
              LinkedIn
            </Button>
            
            <Button 
              variant="outline" 
              className="flex items-center justify-center"
              onClick={() => shareVia('email')}
            >
              <Mail className="mr-2 h-4 w-4 text-gray-600" />
              Email
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </PageLayout>
  );
};

export default Advocacy;
