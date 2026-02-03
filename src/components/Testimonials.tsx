import { useState, useCallback } from 'react';
import { Star, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';

const testimonials = [
  {
    name: "Dina El-Rayes",
    rating: 5,
    review: "Ghaith is the best person to deal with. He helped us with canceling the visa for our existing nanny & bringing us a new one in less than 3 hours! So helpful. Thanks Ghaith",
    link: "https://maps.app.goo.gl/zk2UNMnfWv4wF2Ti7"
  },
  {
    name: "Arun Bhati",
    rating: 5,
    review: "Mr. Anjana's professionalism and dedication were outstanding. He handled every step with remarkable efficiency and clarity. His excellent service significantly reduced the stress of the application. I highly recommend his services.",
    link: "https://maps.app.goo.gl/JC6CeW4GyRwLEkNT7"
  },
  {
    name: "Kashif Rashid",
    rating: 5,
    review: "I had an excellent experience with Mr. Basel — truly impressed by his professionalism and efficiency. My visa processing was completed within just 24 hours, which exceeded all expectations. Highly recommend Imdaad Services!",
    link: "https://maps.app.goo.gl/ErRtjBqTnBSRED3A8"
  },
  {
    name: "Rajesh Mathew",
    rating: 5,
    review: "Mr. Rakan was extremely helpful right from day one. He patiently answered all my queries and the medical insurance they provide for maids is very impressive. Mr. RAKAN supported the whole process in a very professional and VERY FAST way!",
    link: "https://maps.app.goo.gl/FAXN93GLmWV293BA7"
  },
  {
    name: "Yasir Siddiqui",
    rating: 5,
    review: "Good service. Mr. Ali Asghar was very prompt and helpful from start till end of the visa processing. Continuous support is appreciated.",
    link: "https://maps.app.goo.gl/wL7kV21VryXnMe5g8"
  },
  {
    name: "Pooja Chadha",
    rating: 5,
    review: "I had a hassle free experience arranging for the visa through Imdad. Mr. Badr has been very helpful and prompt in sorting everything for me. He carefully listened to all my queries and ensured to provide appropriate guidance.",
    link: "https://maps.app.goo.gl/JGkN1LWBVoRN5ZrY7"
  },
  {
    name: "Shonel Dsouza",
    rating: 5,
    review: "The agent Anju was very helpful and clear about the process and charges. What I liked the most was the promptness in reply and the willingness to support. Also when you reach out through WhatsApp it's an actual person replying, not a chatbot!",
    link: "https://maps.app.goo.gl/5T5S7qufqjAmM1EY9"
  },
  {
    name: "Anil Kumar",
    rating: 5,
    review: "Excellent service. Mahmoud has been very helpful and accommodating. Got our maid visa quickly than we were expecting. Procedures are simple and clear.",
    link: "https://maps.app.goo.gl/mA2zVepFkgnZdqHF6"
  },
  {
    name: "Ola Khawaja",
    rating: 5,
    review: "One of the best customer experiences we had in Dubai. Yahya came to the rescue with our helper's visa in a very short time. Very professional, great communication and fast delivery. Ask for Yahya for the best service!",
    link: "https://maps.app.goo.gl/BuxAYQTfLqAKDRW16"
  },
  {
    name: "Sooraj Sudarsan",
    rating: 5,
    review: "Imdad did a very professional work in processing the Maid visa in no time. Mr. Rakan assisted in converting from existing status to maid visa much before the committed time. Emirates ID and bank debit card couriered to home in less than 3 weeks!",
    link: "https://maps.app.goo.gl/ALGUXuB6AQmixpvn6"
  },
  {
    name: "Amit Agarwal",
    rating: 5,
    review: "The entire process was incredibly hassle-free thanks to Anjana, an excellent coordinator at Imdad. Anjana's in-depth knowledge and constant availability made the visa procedure smooth and manageable. Highly recommend Imdad!",
    link: "https://maps.app.goo.gl/oYzXErawqzkUh1uA7"
  },
  {
    name: "Sushma Dailata",
    rating: 5,
    review: "I have been getting visa service done for my maid with Anjana from Imdad twice now and my experience has been effortless. Anjana is extremely helpful and very approachable. I highly recommend this center!",
    link: "https://maps.app.goo.gl/vducqLN4vmXbjxdH7"
  },
  {
    name: "CA Adithi Chaturvedi",
    rating: 5,
    review: "Had a great experience processing a househelp visa with Imdad. Constant support from Mr. Ali was highly appreciated. Thank you once again.",
    link: "https://maps.app.goo.gl/xp7TzbEui6NKiwkb6"
  },
  {
    name: "Zaydan DI",
    rating: 5,
    review: "Imdad is a highly professional organisation. Anjana has been super professional, helpful and customer centric through the entire process. Having lived in Dubai for over 30 years, this seamless experience has left me super satisfied!",
    link: "https://maps.app.goo.gl/nhbpB1r5jdmoXo4A6"
  },
  {
    name: "S Naeem",
    rating: 5,
    review: "Amazing service. Quick and reliable. Badr helped me deal with renewing my maids visa and went above and beyond. Highly recommended.",
    link: "https://maps.app.goo.gl/SJcb8TQshhXjgEhs9"
  }
];

const Testimonials = () => {
  const [api, setApi] = useState<CarouselApi>();

  const scrollPrev = useCallback(() => {
    api?.scrollPrev();
  }, [api]);

  const scrollNext = useCallback(() => {
    api?.scrollNext();
  }, [api]);

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-warning/10 text-warning px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Star className="w-4 h-4 fill-current" />
            <span>Customer Reviews</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            What Our <span className="text-gradient">Clients Say</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Trusted by hundreds of families across the UAE. See why we're rated 5 stars on Google.
          </p>
          
          {/* Overall Rating */}
          <div className="flex items-center justify-center gap-2 mt-6">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-warning fill-warning" />
              ))}
            </div>
            <span className="text-xl font-bold text-foreground">5.0</span>
            <span className="text-muted-foreground">based on 100+ reviews</span>
          </div>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative px-4 md:px-16 mb-10">
          {/* Left Arrow */}
          <button
            onClick={scrollPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center hover:bg-primary/90 transition-colors"
            aria-label="Previous testimonials"
          >
            <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
          </button>

          <Carousel
            setApi={setApi}
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[
              Autoplay({
                delay: 4000,
                stopOnInteraction: false,
                stopOnMouseEnter: true,
              }),
            ]}
            className="w-full"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                  <Card className="bg-card border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg group h-full">
                    <CardContent className="p-6 flex flex-col h-full">
                      {/* Rating Stars */}
                      <div className="flex gap-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 text-warning fill-warning" />
                        ))}
                      </div>
                      
                      {/* Review Text */}
                      <p className="text-foreground/90 mb-4 leading-relaxed flex-grow">
                        "{testimonial.review}"
                      </p>
                      
                      {/* Reviewer Info */}
                      <div className="flex items-center justify-between mt-auto">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                            <span className="text-primary font-semibold">
                              {testimonial.name.charAt(0)}
                            </span>
                          </div>
                          <div>
                            <p className="font-semibold text-foreground">{testimonial.name}</p>
                            <p className="text-sm text-muted-foreground">Verified Customer</p>
                          </div>
                        </div>
                        
                        {/* Google Link */}
                        <a 
                          href={testimonial.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="text-primary hover:text-primary/80 transition-colors"
                          aria-label="View on Google Maps"
                        >
                          <ExternalLink className="w-5 h-5" />
                        </a>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>

          {/* Right Arrow */}
          <button
            onClick={scrollNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center hover:bg-primary/90 transition-colors"
            aria-label="Next testimonials"
          >
            <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
          </button>
        </div>

        {/* View All Reviews CTA */}
        <div className="text-center">
          <Button 
            asChild
            variant="outline" 
            size="lg"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
          >
            <a 
              href="https://maps.app.goo.gl/mbw7ghM2iRpHy5gB6"
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              View All Google Reviews
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
