import React from 'react';
import PageLayout from '@/components/PageLayout';
import { Card, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';

const Mission = () => {
  return (
    <PageLayout
      title="Reclaiming Oakland’s Wild Roots: Adventure, Trees, and Unplugged Community"
      subtitle="Empowering Oakland youth to disconnect from screens and reconnect with the East Bay’s natural wonders."
      backgroundImage="/videos/trees.mp4" // placeholder video path
    >
      <section className="py-16">
        <div className="section-container">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-forest mb-6">Mission</h2>
            <p className="text-lg mb-8">
              The Head-Royce Outdoor Adventure & Education Club is Oakland's answer to a generation shaped by screens and systemic inequities. We empower youth to swap scrolling for scrambling, replacing digital noise with the rustle of redwoods and the rhythm of shovels planting oaks in underserved neighborhoods. Through immersive trail restoration, urban forestry projects, and wilderness skill-building, we cultivate leaders who don't just explore nature—they protect it. Our members learn to navigate Joaquin Miller Park with compasses, advocate for park access in East Oakland, and earn certifications that pave their way to top colleges. This isn't just outdoor education; it's a movement to rewild our city and redefine what it means to belong.
            </p>
            
            <h2 className="text-3xl font-bold text-forest mb-6">Vision</h2>
            <p className="text-lg mb-8">
              We envision an Oakland where every young person has stood beneath the canopy of Redwood Regional Park, their hands dirty from planting valley oaks in food deserts, their minds sharpened by Wilderness First Aid training. A city where AC Transit connects Deep East Oakland to hiking trails as reliably as it does to downtown, where environmental justice isn't a buzzword but a practice taught through restoring Sausal Creek's steelhead trout habitats. Our alumni don't just attend colleges like UC Berkeley and Stanford—they return as mentors, ensuring the next generation inherits a greener, more equitable East Bay.
            </p>
            
            <h3 className="text-3xl font-bold text-forest mb-6">Core Values</h3>
            
            <div className="mb-8">
              <h4 className="text-xl font-bold mb-3">Adventure as Activism</h4>
              <p className="text-lg mb-6">
                We believe navigating Dimond Canyon's trails without GPS isn't just a skill—it's rebellion against a tech-dominated world. Our "no phones" policy forces students to listen: to the chatter of acorn woodpeckers, to community stories around campfires at Lake Chabot, to the quiet resolve it takes to plant 1,000 trees by 2026.
              </p>
              
              <h4 className="text-xl font-bold mb-3">Stewardship Rooted in Justice</h4>
              <p className="text-lg mb-6">
                Oakland's trees are unevenly distributed, just like its opportunities. Partnering with Urban Releaf and the Sogorea Te' Land Trust, we combat this by greening heat-vulnerable neighborhoods and honoring Ohlone land practices. Our members don't just volunteer—they draft policy proposals for park equity, blending data from water quality studies with lived experience.
              </p>
              
              <h4 className="text-xl font-bold mb-3">Leadership That Lifts</h4>
              <p className="text-lg mb-6">
                We equip students with more than backpacks and hiking poles. Through UC-recognized certifications and internships with the Oakland Climate Action Coalition, they gain résumé-ready skills while mentoring peers from Title I schools. Our gear library—stocked with donated boots and tents—ensures no student is excluded because of income.
              </p>
              
            </div>
            
            <div className="grid sm:grid-cols-2 gap-6 mb-12">
              {[
                { icon:"🌱", title:"Rooted in Oakland", desc:"Restore Sausal Creek, advocate for park equity, and honor Ohlone land stewardship traditions."},
                { icon:"📵", title:"Unplug to Connect", desc:"No phones on hikes. Learn navigation with compasses, not GPS."},
                { icon:"🌳", title:"1,000 Trees by 2026", desc:"Partner with Urban Releaf to green food deserts and cool heat-vulnerable neighborhoods."},
                { icon:"🎓", title:"College-Ready Leaders", desc:"Earn UC-recognized certifications in Wilderness First Aid and Environmental Science."},
                { icon:"🤝", title:"Inclusive by Design", desc:"Free gear rentals, and transportation assistance. "}
              ].map(v=>(
                <motion.div whileHover={{y:-4}} key={v.title} className="bg-white rounded-xl shadow p-6">
                  <div className="text-4xl mb-2">{v.icon}</div>
                  <h4 className="font-bold text-lg mb-1">{v.title}</h4>
                  <p className="text-sm text-gray-600">{v.desc}</p>
                </motion.div>
              ))}
            </div>
            
            {/* Impact Counters */}
            <div className="grid sm:grid-cols-2 gap-6 text-center mb-16 mx-auto max-w-2xl">
              {[
                { num:123, label:"Trees Planted"},
                { num:123, plus:"+", label:"Trail Miles Maintained"}
              ].map((c,i)=>(
                <motion.div key={i} initial={{opacity:0}} whileInView={{opacity:1}} transition={{delay:i*0.2}}>
                  <span className="text-4xl font-bold text-forest">{c.num}{c.plus||''}</span>
                  <p className="text-gray-600">{c.label}</p>
                </motion.div>
              ))}
            </div>
            
            {/* Call to Action Cards */}
            <div className="grid sm:grid-cols-2 gap-6 mt-10">
              {[
                {title:"Get Your Hands Dirty", desc:"Sign up for Saturday tree planting.", link:"/volunteer"},
                {title:"Lead the Way", desc:"Apply for the Youth Trail Ambassador program.", link:"https://tahoerimtrail.org/volunteer/trailambassador/"}
              ].map(c=>(
                <a href={c.link} key={c.title} className="block bg-gradient-to-r from-emerald-500 to-blue-500 text-white rounded-xl p-6 shadow hover:shadow-lg transition">
                  <h4 className="text-xl font-bold mb-1">{c.title}</h4>
                  <p className="text-sm opacity-90">{c.desc}</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Mission;
