import { MapPin } from 'lucide-react';
import imdadLogo from '@/assets/imdad-logo.png';
import locationMap from '@/assets/location-map.jpg';
import officeBuilding from '@/assets/office-building.png';
import { Card, CardContent } from '@/components/ui/card';

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Visit Us Section with Full Map Background */}
      <div className="relative">
        {/* Full Background Map */}
        <div className="absolute inset-0">
          <img 
            src={locationMap} 
            alt="Imdad Center Location" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/15" />
        </div>
        
        {/* Content Overlay */}
        <div className="container-custom py-16 sm:py-20 relative z-10">
          <div className="flex justify-start">
            {/* Left Card - 20% width on desktop */}
            <Card className="lg:w-[40%] w-full sm:w-[60%] bg-white backdrop-blur-sm border-border/50 shadow-xl">
              <CardContent className="p-0">
                <img 
                  src={officeBuilding} 
                  alt="Imdad Office Building" 
                  className="w-full h-auto object-cover rounded-lg"
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      
      {/* Copyright Bar */}
      <div className="border-t border-primary-foreground/20">
        <div className="container-custom py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <img src={imdadLogo} alt="Imdad HR" className="h-20 sm:h-24 w-auto" />
            <p className="text-primary-foreground/60 text-sm">
              {new Date().getFullYear()} © | Imdad Center For Domestic Workers Services L.L.C
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;