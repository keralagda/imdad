import teamHelpers from '@/assets/team-helpers.png';
import teamManagement from '@/assets/team-management.png';

const TeamPhotos = () => {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Meet Our <span className="text-gradient">Team</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our dedicated professionals are committed to providing exceptional service and support.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {/* Helpers Team Photo */}
          <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
            <img 
              src={teamHelpers} 
              alt="Our trained domestic helpers team" 
              className="w-full h-[300px] md:h-[400px] object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <h3 className="text-xl font-bold mb-2">Our Trained Helpers</h3>
              <p className="text-white/90 text-sm">Professional and certified domestic helpers ready to serve you.</p>
            </div>
          </div>
          
          {/* Management Team Photo */}
          <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
            <img 
              src={teamManagement} 
              alt="Our management and leadership team" 
              className="w-full h-[300px] md:h-[400px] object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <h3 className="text-xl font-bold mb-2">Leadership Team</h3>
              <p className="text-white/90 text-sm">Experienced management dedicated to quality service delivery.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamPhotos;
