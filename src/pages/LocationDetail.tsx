import { useParams, Link } from "react-router-dom";
import { MapPin, Phone, Clock, Navigation, ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect, useCallback } from "react";
import Layout from "@/components/Layout";
import SEO from "@/components/SEO";
import storeImage from "@/assets/store-exterior.jpg";

const locations = {
  "farmington-hills": {
    name: "Farmington Hills",
    address: "27745 Orchard Lake Rd",
    city: "Farmington Hills, MI 48334",
    phone: "(248) 555-0100",
    hours: "Open 24 Hours",
    mapUrl: "https://www.google.com/maps/place/Simon+Xpress+Market+%2B+Meals/@42.4989121,-83.3590892,17z/data=!4m15!1m8!3m7!1s0x8824b095a32bf095:0x8f93fa5c487490ba!2s27745+Orchard+Lake+Rd,+Farmington+Hills,+MI+48334!3b1!8m2!3d42.4988558!4d-83.3591535!16s%2Fg%2F11bw3_rp50!3m5!1s0x8824b174dd441495:0x10ad7a0f82e42272!8m2!3d42.4988558!4d-83.3591535!16s%2Fg%2F11xt5g8t55?entry=ttu&g_ep=EgoyMDI2MDEyMS4wIKXMDSoASAFQAw%3D%3D",
  },
  warren: {
    name: "Warren",
    address: "31025 Ryan Rd",
    city: "Warren, MI 48092",
    phone: "(586) 555-0200",
    hours: "Open 24 Hours",
    mapUrl: "https://www.google.com/maps/place/Simon+Xpress+Market+%2B+Meals/@42.5207609,-83.0683574,17z/data=!4m15!1m8!3m7!1s0x8824dac882aa428b:0x166c1696681519!2s31025+Ryan+Rd,+Warren,+MI+48092!3b1!8m2!3d42.5206307!4d-83.0685197!16s%2Fg%2F11c2c49mh7!3m5!1s0x8824db0c558ae477:0xf036b565d8ac44e4!8m2!3d42.5208341!4d-83.0684148!16s%2Fg%2F11k3w6lz_t?entry=ttu&g_ep=EgoyMDI2MDEyMS4wIKXMDSoASAFQAw%3D%3D",
  },
};

const LocationDetail = () => {
  const { locationId } = useParams<{ locationId: string }>();
  const location = locationId ? locations[locationId as keyof typeof locations] : null;

  if (!location) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold text-foreground">Location not found</h1>
          <Button asChild className="mt-4">
            <Link to="/">Go Home</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  const services = [
    "Premium Gasoline",
    "Fresh Coffee Bar",
    "Made-to-Order Food",
    "Fresh Bakery Items",
    "Cold Beverages",
    "Snacks & Essentials",
    "ATM Available",
    "Clean Restrooms",
  ];

  const pizzaImages = [
    { src: "/images/photos/farmington-hills/margherita-pizza-simons-bistro.jpg", alt: "Margherita Pizza" },
    { src: "/images/photos/farmington-hills/pepperoni-pizza-simons-bistro.jpg", alt: "Pepperoni Pizza" },
    { src: "/images/photos/farmington-hills/prosciutto-arugala-pizza.jpg", alt: "Prosciutto & Arugula Pizza" },
    { src: "/images/photos/farmington-hills/margherita-2-pizza-simon-bistro.jpg", alt: "Margherita Pizza" },
    { src: "/images/photos/farmington-hills/nadia-pizza-simons-bistro.jpg", alt: "Nadia Pizza" },
    { src: "/images/photos/farmington-hills/ortolana-pizza-simons-bistro.jpg", alt: "Ortolana Pizza" },
    { src: "/images/photos/farmington-hills/parmigiana-pizza-simons-bistro.jpg", alt: "Parmigiana Pizza" },
    { src: "/images/photos/farmington-hills/simon-pizza-simons-bistro.jpg", alt: "Simon Pizza" },
    { src: "/images/photos/farmington-hills/simons-bistro-bbq-chicken-pizza.jpg", alt: "BBQ Chicken Pizza" },
    { src: "/images/photos/farmington-hills/simons-bistro-bianca.jpg", alt: "Bianca Pizza" },
    { src: "/images/photos/farmington-hills/verde-pizza-simons-bistro.jpg", alt: "Verde Pizza" },
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = useCallback(() => {
    setCurrentImageIndex((prev) => (prev + 1) % Math.ceil(pizzaImages.length / 3));
  }, [pizzaImages.length]);

  const prevImage = useCallback(() => {
    setCurrentImageIndex((prev) => (prev - 1 + Math.ceil(pizzaImages.length / 3)) % Math.ceil(pizzaImages.length / 3));
  }, [pizzaImages.length]);

  useEffect(() => {
    const timer = setInterval(nextImage, 5000);
    return () => clearInterval(timer);
  }, [nextImage]);

  const seoData = locationId === 'farmington-hills'
    ? {
        title: "Simon Xpress Farmington Hills, MI | Gas Station, Fresh Food & Coffee",
        description: "Visit Simon Xpress in Farmington Hills, MI. Featuring Simon's Bistro Pizza & Lahmajoun, Chester's Chicken, and Zingerman's Coffee. Open 24 hours at 27745 Orchard Lake Rd.",
        image: "/images/photos/farmington-hills/simon-xpress-farmington-gas-station-outside.jpg",
      }
    : {
        title: "Simon Xpress Warren, MI | Gas Station, Beer Cave & Fresh Food",
        description: "Visit Simon Xpress in Warren, MI. Featuring Buscemi's Pizza, Simon Brothers Bagels, beer cave, premium spirits, and more. Open 24 hours at 31025 Ryan Rd.",
        image: "/images/photos/warren/simon-xpress-outside-stunning.jpg",
      };

  return (
    <Layout>
      <SEO
        title={seoData.title}
        description={seoData.description}
        path={`/locations/${locationId}`}
        ogImage={seoData.image}
      />
      {/* Content */}
      {locationId === 'farmington-hills' && (
            <div>
              {/* Hero for Farmington Hills */}
              <div className="relative mb-24 min-h-[80vh] w-full overflow-hidden">
                <div className="absolute inset-0">
                  <img 
                    src="/images/photos/farmington-hills/making-pizzas-3-simons-bistro.jpg" 
                    alt="Simon Xpress Farmington Hills" 
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/60 to-transparent" />
                </div>
                
                <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center min-h-[80vh] py-20">
                  <div className="max-w-2xl animate-fade-in space-y-6 text-white">
                    <h2 className="text-5xl md:text-7xl font-bold tracking-tight drop-shadow-2xl">
                      Simon Xpress
                      <br />
                      <span className="text-primary">Farmington Hills, MI</span>
                    </h2>
                    <p className="text-xl text-gray-200 drop-shadow-lg max-w-xl">
                      Experience the best of Farmington Hills with Simon's Bistro Pizza and Lahmajoun, Chester's Chicken, and Zingerman's Coffee—all under one roof.
                    </p>
                    <div className="flex flex-wrap gap-4 pt-4">
                    <Button asChild size="lg" className="bg-primary text-white hover:bg-primary/90 text-lg px-8 h-14 border-none">
                      <Link to="/order-online">Order Online</Link>
                    </Button>
                      <Button size="lg" variant="outline" className="bg-white/10 text-white hover:bg-white/20 border-white/20 text-lg px-8 h-14 backdrop-blur-sm shadow-lg">
                        <a href={locations["farmington-hills"].mapUrl} target="_blank" rel="noopener noreferrer">
                          Get Directions
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

        <div className="container mx-auto px-4">
              {/* Brand Overview Cards */}
              <div className="mb-24 grid gap-6 md:grid-cols-3">
                {/* Chester's Chicken Card */}
                <div className="flex flex-col rounded-xl border border-border bg-card p-6 text-center shadow-sm transition-shadow hover:shadow-md">
                  <div className="flex-grow">
                    <div className="mx-auto mb-6 flex h-24 items-center justify-center">
                      <img 
                        src="/images/logos/chesters-chicken-logo.png" 
                        alt="Chester's Chicken" 
                        className="max-h-full w-auto object-contain"
                      />
                    </div>
                    <h3 className="mb-2 text-xl font-bold text-foreground">Chester's Chicken</h3>
                    <p className="mb-2 text-sm font-semibold text-primary">
                      Serving Food: 8am - 8pm
                    </p>
                    <p className="mb-6 text-sm text-muted-foreground">
                      Fresh fried chicken, tenders, and biscuits prepared throughout the day.
                    </p>
                  </div>
                  <Button asChild className="w-full text-white">
                    <Link to="/chesters-chicken-menu-farmington-hills">View Menu</Link>
                  </Button>
                </div>

                {/* Simon's Bistro Pizza and Lahmajoun Card */}
                <div className="flex flex-col rounded-xl border border-border bg-card p-6 text-center shadow-sm transition-shadow hover:shadow-md">
                  <div className="flex-grow">
                    <div className="mx-auto mb-6 flex h-24 items-center justify-center">
                      <img 
                        src="/images/logos/simons-bistro-logo.png" 
                        alt="Simon's Bistro Pizza and Lahmajoun" 
                        className="max-h-full w-auto object-contain"
                      />
                    </div>
                    <h3 className="mb-2 text-xl font-bold text-foreground">Simon's Bistro Pizza and Lahmajoun</h3>
                    <p className="mb-2 text-sm font-semibold text-primary">
                      Serving Food: 8am - 8pm
                    </p>
                    <p className="mb-6 text-sm text-muted-foreground">
                      Authentic Neapolitan pizza, artisanal sandwiches, and fresh meals.
                    </p>
                  </div>
                  <Button asChild className="w-full text-white">
                    <Link to="/simons-bistro-menu-farmington-hills">View Menu</Link>
                  </Button>
                </div>

                {/* Zingerman's Coffee Card */}
                <div className="flex flex-col rounded-xl border border-border bg-card p-6 text-center shadow-sm transition-shadow hover:shadow-md">
                  <div className="flex-grow">
                    <div className="mx-auto mb-6 flex h-24 items-center justify-center">
                      <img 
                        src="/images/logos/zingermans-coffee-logo.png" 
                        alt="Zingerman's Coffee" 
                        className="max-h-full w-auto object-contain"
                      />
                    </div>
                    <h3 className="mb-2 text-xl font-bold text-foreground">Zingerman's Coffee</h3>
                    <p className="mb-2 text-sm font-semibold text-primary">
                      Serving Drinks: 6am - 8pm
                    </p>
                    <p className="mb-6 text-sm text-muted-foreground">
                      Ethically sourced, single-origin roasts brewed fresh daily.
                    </p>
                  </div>
                  <Button asChild className="w-full text-white">
                    <a href="#zingermans">Learn More</a>
                  </Button>
                </div>
              </div>

              <div className="mb-24 overflow-hidden rounded-3xl shadow-lg">
                <video 
                  className="w-full h-auto"
                  autoPlay 
                  muted 
                  loop 
                  playsInline
                >
                  <source src="/videos/simon-xpress-farmington-hills.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>

              {/* Simon's Bistro Pizza and Lahmajoun Section */}
              <div className="mb-32">
                <div className="mb-16 text-center">
                  <img 
                    src="/images/logos/simons-bistro-logo.png" 
                    alt="Simon's Bistro Pizza and Lahmajoun Logo" 
                    className="mx-auto mb-8 h-20 w-auto object-contain"
                  />
                  <h2 className="text-3xl font-bold text-foreground sm:text-4xl">Gourmet Fresh Food in Farmington Hills</h2>
                  <p className="mt-4 text-lg text-muted-foreground">
                    Authentic Neapolitan pizza and hand-crafted meals prepared fresh daily in our open kitchen.
                  </p>
                </div>

                {/* Pizza Category */}
                <div className="mb-20">
                  <div className="mb-8 flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-foreground">Neapolitan Style Pizzas</h3>
                    <Button asChild size="lg" className="text-white">
                      <Link to="/simons-bistro-menu-farmington-hills">View Pizza Menu</Link>
                    </Button>
                  </div>
                  
                  <div className="relative group/slider">
                    <div className="overflow-hidden">
                      <div 
                        className="flex transition-transform duration-500 ease-out"
                        style={{ transform: `translateX(-${currentImageIndex * 100}%)` }}
                      >
                        {Array.from({ length: Math.ceil(pizzaImages.length / 3) }).map((_, groupIndex) => (
                          <div key={groupIndex} className="min-w-full grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {pizzaImages.slice(groupIndex * 3, (groupIndex + 1) * 3).map((image, index) => (
                              <div key={index} className="group overflow-hidden rounded-xl bg-card shadow-sm transition-all hover:shadow-md">
                                <div className="aspect-[4/3] overflow-hidden">
                                  <img 
                                    src={image.src} 
                                    alt={image.alt} 
                                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                  />
                                </div>
                                <div className="p-4">
                                  <h4 className="font-bold text-foreground">{image.alt}</h4>
                                  <p className="text-sm text-muted-foreground">Fresh ingredients, authentic taste</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <button 
                      onClick={prevImage}
                      className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg opacity-0 group-hover/slider:opacity-100 transition-all duration-300 z-10"
                      aria-label="Previous images"
                    >
                      <ChevronLeft className="h-6 w-6 text-foreground" />
                    </button>
                    <button 
                      onClick={nextImage}
                      className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg opacity-0 group-hover/slider:opacity-100 transition-all duration-300 z-10"
                      aria-label="Next images"
                    >
                      <ChevronRight className="h-6 w-6 text-foreground" />
                    </button>
                  </div>
                </div>

                {/* Sandwiches Category */}
                <div className="mb-20">
                  <div className="mb-8 flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-foreground">Artisanal Sandwiches</h3>
                    <Button asChild size="lg" className="text-white">
                      <Link to="/simons-bistro-menu-farmington-hills">View Menu</Link>
                    </Button>
                  </div>
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    <div className="group overflow-hidden rounded-xl bg-card shadow-sm transition-all hover:shadow-md">
                      <div className="aspect-[4/3] overflow-hidden">
                        <img 
                          src="/images/photos/farmington-hills/italian-pesto-sandwich.jpg" 
                          alt="Italian Pesto Sandwich" 
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-4">
                        <h4 className="font-bold text-foreground">Italian Pesto</h4>
                        <p className="text-sm text-muted-foreground">Premium meats, pesto spread, ciabatta</p>
                      </div>
                    </div>
                    <div className="group overflow-hidden rounded-xl bg-card shadow-sm transition-all hover:shadow-md">
                      <div className="aspect-[4/3] overflow-hidden">
                        <img 
                          src="/images/photos/farmington-hills/chicken-club-sandwich.jpg" 
                          alt="Chicken Club Sandwich" 
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-4">
                        <h4 className="font-bold text-foreground">Chicken Club</h4>
                        <p className="text-sm text-muted-foreground">Grilled chicken, bacon, lettuce, tomato</p>
                      </div>
                    </div>
                    <div className="group overflow-hidden rounded-xl bg-card shadow-sm transition-all hover:shadow-md">
                      <div className="aspect-[4/3] overflow-hidden">
                        <img 
                          src="/images/photos/farmington-hills/rueben-sandwich.jpg" 
                          alt="Classic Reuben Sandwich" 
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-4">
                        <h4 className="font-bold text-foreground">Classic Reuben</h4>
                        <p className="text-sm text-muted-foreground">Corned beef, sauerkraut, swiss, rye</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mediterranean & Breakfast Split */}
                <div className="grid gap-8 lg:grid-cols-2">
                  <div className="rounded-2xl border border-border bg-card p-8">
                    <div className="mb-6 flex items-center justify-between">
                      <h3 className="text-2xl font-bold text-foreground">Mediterranean Specialties</h3>
                      <Button asChild size="sm" className="text-white">
                        <Link to="/simons-bistro-menu-farmington-hills">View Menu</Link>
                      </Button>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-3 group cursor-pointer">
                        <div className="aspect-square overflow-hidden rounded-lg">
                          <img 
                            src="/images/photos/farmington-hills/lahmajoun-simons-bistro.jpg" 
                            alt="Lahmajoun" 
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        <h4 className="font-medium">Authentic Lahmajoun</h4>
                      </div>
                      <div className="space-y-3 group cursor-pointer">
                        <div className="aspect-square overflow-hidden rounded-lg">
                          <img 
                            src="/images/photos/farmington-hills/lhamajoun-wrap.jpg" 
                            alt="Rolled Lahmajoun" 
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        <h4 className="font-medium">Rolled Lahmajoun</h4>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-2xl border border-border bg-card p-8">
                    <div className="mb-6 flex items-center justify-between">
                      <h3 className="text-2xl font-bold text-foreground">All-Day Breakfast</h3>
                      <Button asChild size="sm" className="text-white">
                        <Link to="/simons-bistro-menu-farmington-hills">View Menu</Link>
                </Button>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-3 group cursor-pointer">
                        <div className="aspect-square overflow-hidden rounded-lg">
                          <img 
                            src="/images/photos/farmington-hills/bacon-egg-cheese-on-brioche.jpg" 
                            alt="Bacon Egg & Cheese" 
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        <h4 className="font-medium">Brioche Sandwiches</h4>
                      </div>
                      <div className="space-y-3 group cursor-pointer">
                        <div className="aspect-square overflow-hidden rounded-lg">
                          <img 
                            src="/images/photos/farmington-hills/egg-and-cheese-biscuit.jpg" 
                            alt="Biscuit Sandwich" 
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        <h4 className="font-medium">Fresh Biscuits</h4>
                      </div>
                    </div>
                  </div>
              </div>
            </div>

              {/* Chester's Chicken Section */}
              <div className="mb-32 overflow-hidden rounded-3xl border border-border bg-white text-foreground shadow-sm">
                {/* Full Width Video Banner */}
                <div className="relative w-full aspect-video overflow-hidden">
                  <video 
                    autoPlay 
                    muted 
                    loop 
                    playsInline
                    className="absolute inset-0 h-full w-full object-cover"
                  >
                    <source src="/videos/fuel-up-chesters-chicken.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>

                <div className="grid lg:grid-cols-2">
                  <div className="relative h-64 lg:h-auto">
                    <img 
                      src="/images/photos/farmington-hills/chesters-chicken-banner.jpg" 
                      alt="Chester's Chicken" 
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent lg:hidden" />
                  </div>
                  <div className="flex flex-col justify-center p-8 lg:p-16">
                    <img 
                      src="/images/logos/chesters-chicken-logo.png" 
                      alt="Chester's Chicken Logo" 
                      className="mb-8 h-20 w-auto object-contain"
                    />
                    <h2 className="mb-6 text-3xl font-bold sm:text-4xl">Fresh. Fried. Flavorful.</h2>
                    <p className="mb-8 text-lg text-muted-foreground">
                      Famous for our double-breaded, secret family recipe. Every piece is hand-breaded and fried fresh throughout the day for that perfect crunch.
                    </p>
                    <ul className="mb-8 space-y-3 text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-primary" />
                        <span>Fresh, never frozen chicken</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-primary" />
                        <span>Halal options available</span>
                      </li>
                      <li className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                        <span>Potato wedges & biscuits</span>
                      </li>
                    </ul>
                    <Button asChild size="lg" className="w-fit">
                      <Link to="/chesters-chicken-menu-farmington-hills">View Menu</Link>
                    </Button>
                  </div>
                </div>
                
                {/* 3 Column Image Row */}
                <div className="grid grid-cols-3 gap-1 bg-white p-1">
                  <div className="overflow-hidden">
                    <img 
                      src="/images/chesters-chicken/fuel-up-1.jpg" 
                      alt="Chester's Chicken Meal" 
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="overflow-hidden">
                    <img 
                      src="/images/chesters-chicken/fuel-up-2.jpg" 
                      alt="Chester's Chicken Sides" 
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="overflow-hidden">
                    <img 
                      src="/images/chesters-chicken/fuel-up-3.jpg" 
                      alt="Chester's Chicken Combo" 
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Zingerman's Coffee Section */}
              <div id="zingermans" className="mb-24 scroll-mt-24">
                {/* 2x1 Image Grid */}
                <div className="mb-12 grid gap-6 md:grid-cols-2">
                  <div className="aspect-video overflow-hidden rounded-2xl shadow-lg">
                    <img 
                      src="/images/zingermans-coffee/freshly-roasted-zingerman's-coffee-served-here.jpg" 
                      alt="Freshly Roasted Zingerman's Coffee" 
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="aspect-video overflow-hidden rounded-2xl shadow-lg">
                    <img 
                      src="/images/zingermans-coffee/fuel-your-day-with-any-breakfast-sandwich-and-a-large-zingermans-coffee-5.99.jpg" 
                      alt="Zingerman's Coffee Breakfast Combo" 
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                <div className="mx-auto mb-12 max-w-4xl text-center">
                  <img 
                    src="/images/logos/zingermans-coffee-logo.png" 
                    alt="Zingerman's Coffee Logo" 
                    className="mx-auto mb-8 h-16 w-auto object-contain"
                  />
                  <h2 className="mb-6 text-3xl font-bold text-foreground sm:text-4xl">
                    Premium Coffee Bar
                  </h2>
                  <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
                    We are proud to partner with Zingerman's Coffee to bring you ethically sourced, single-origin roasts. Whether you need a morning espresso or an afternoon cold brew, our baristas craft every cup to perfection.
                  </p>
                  <div className="mx-auto mb-8 grid max-w-2xl gap-6 sm:grid-cols-2 text-left">
                    <div className="rounded-xl bg-secondary/30 p-4">
                      <h4 className="mb-2 font-bold">Barista Bar</h4>
                      <p className="text-sm text-muted-foreground">Lattes, cappuccinos, and espresso drinks made to order.</p>
                    </div>
                    <div className="rounded-xl bg-secondary/30 p-4">
                      <h4 className="mb-2 font-bold">Fresh Brew</h4>
                      <p className="text-sm text-muted-foreground">Premium roasts brewed fresh every hour.</p>
                    </div>
                  </div>
                  <Button asChild size="lg" className="text-white">
                    <a href={locations["farmington-hills"].mapUrl} target="_blank" rel="noopener noreferrer">
                      Get Directions
                    </a>
                  </Button>
                </div>

                {/* 3 Column Image Row (Full Height) */}
                <div className="grid gap-6 sm:grid-cols-3">
                  <div className="aspect-video overflow-hidden rounded-2xl shadow-lg group">
                    <img 
                      src="/images/photos/farmington-hills/zingermans-coffee-inside.jpg" 
                      alt="Zingerman's Coffee Station" 
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="aspect-video overflow-hidden rounded-2xl shadow-lg group">
                    <img 
                      src="/images/photos/farmington-hills/cold-brew-on-the-counter-zingermans.jpg" 
                      alt="Cold Brew Coffee" 
                      // Adjust object-position here: e.g., 'object-position': '50% 30%' for higher, '50% 70%' for lower
                      style={{ objectPosition: '50% 70%' }}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="aspect-video overflow-hidden rounded-2xl shadow-lg group">
                    <img 
                      src="/images/photos/farmington-hills/cup-of-zingermans-coffee-on-the-counter.jpg" 
                      alt="Fresh Cup of Zingerman's Coffee" 
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Final CTA Section */}
            <div className="relative h-[50vh] min-h-[400px] w-full overflow-hidden">
              <div className="absolute inset-0">
                <img 
                  src="/images/photos/farmington-hills/simon-xpress-farmington-hills.jpg" 
                  alt="Simon Xpress Farmington Hills" 
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-black/60" />
              </div>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
                <h2 className="mb-6 text-4xl font-bold sm:text-5xl">Visit Us Today</h2>
                <p className="mb-10 max-w-2xl text-lg text-gray-200 sm:text-xl">
                  Experience premium fuel, gourmet food, and exceptional service at Simon Xpress.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Button asChild size="lg" className="bg-primary text-white hover:bg-primary/90 text-lg px-8 h-14">
                    <Link to="/order-online">Order Online</Link>
                  </Button>
                  <Button size="lg" variant="outline" className="bg-white/10 text-white hover:bg-white/20 border-white/20 text-lg px-8 h-14 backdrop-blur-sm">
                    <a href={locations["farmington-hills"].mapUrl} target="_blank" rel="noopener noreferrer">
                      Get Directions
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
          )}

          {/* Featured Brands - Only for Warren */}
          {locationId === 'warren' && (
            <div>
              {/* Hero for Warren */}
              <div className="relative mb-24 min-h-[80vh] w-full overflow-hidden">
                <div className="absolute inset-0">
                  <img 
                    src="/images/photos/warren/simon-xpress-warren-outside-with-gas-pumps.jpg" 
                    alt="Simon Xpress Warren" 
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/60 to-transparent" />
                </div>
                
                <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center min-h-[80vh] py-20">
                  <div className="max-w-2xl animate-fade-in space-y-6 text-white">
                    <h2 className="text-5xl md:text-7xl font-bold tracking-tight drop-shadow-2xl">
                      Simon Xpress
                      <br />
                      <span className="text-primary">Warren, MI</span>
                    </h2>
                    <p className="text-xl text-gray-200 drop-shadow-lg max-w-xl">
                      From quality fuel to Buscemi's pizza and a curated selection of spirits, we have everything you need.
                    </p>
                    <div className="flex flex-wrap gap-4 pt-4">
                      <Button asChild size="lg" className="bg-primary text-white hover:bg-primary/90 text-lg px-8 h-14 border-none shadow-lg">
                        <Link to="/order-online#warren">Order Online</Link>
                      </Button>
                      <Button size="lg" variant="outline" className="bg-white/10 text-white hover:bg-white/20 border-white/20 text-lg px-8 h-14 backdrop-blur-sm shadow-lg">
                        <a href={locations["warren"].mapUrl} target="_blank" rel="noopener noreferrer">
                          Get Directions
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>


              <div className="container mx-auto px-4">
                {/* Premium Fuel Section */}
                <div className="mb-24 grid gap-12 lg:grid-cols-2 items-center">
                  <div className="order-2 lg:order-1">
                    <h2 className="text-3xl font-bold mb-6 text-foreground">Premium Fuel for Every Mile</h2>
                    <p className="text-lg text-muted-foreground mb-6">
                      We provide top-tier gasoline and diesel to keep your vehicle running smoothly. Our well-lit, clean, and accessible pumps make refueling safe and easy, day or night.
                    </p>
                    <ul className="space-y-3 text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-primary" />
                        <span>Top-Tier Detergent Gasoline</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-primary" />
                        <span>High-Flow Diesel Pumps</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-primary" />
                        <span>Easy Access & 24/7 Lighting</span>
                      </li>
                    </ul>
                  </div>
                  <div className="order-1 lg:order-2 rounded-2xl overflow-hidden shadow-xl aspect-video">
                    <img 
                      src="/images/photos/warren/simon-xpress-outside-stunning.jpg" 
                      alt="Pumping Gas at Simon Xpress" 
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>


                {/* Beer, Liquor & Wine */}
                <div className="mb-24">
                  <h2 className="text-3xl font-bold mb-12 text-center text-foreground">The Beer Cave & Spirits</h2>
                  <div className="grid gap-8 md:grid-cols-3">
                    <div className="rounded-xl border border-border bg-card overflow-hidden shadow-lg">
                      <div className="aspect-[4/5] overflow-hidden">
                        <img 
                          src="/images/photos/warren/simon-xpress-warren-beer-cave-area.jpg" 
                          alt="Beer Cave" 
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="p-6 text-center">
                        <h3 className="text-2xl font-bold mb-2">Coldest Beer in Town</h3>
                        <p className="text-muted-foreground">Explore our massive walk-in beer cave stocked with your favorites.</p>
                      </div>
                    </div>
                    <div className="rounded-xl border border-border bg-card overflow-hidden shadow-lg">
                      <div className="aspect-[4/5] overflow-hidden">
                        <img 
                          src="/images/photos/warren/simon-xpress-warren-liquor.jpg" 
                          alt="Premium Liquor" 
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="p-6 text-center">
                        <h3 className="text-2xl font-bold mb-2">Premium Spirits</h3>
                        <p className="text-muted-foreground">A wide selection of liquor and spirits for any occasion.</p>
                      </div>
                    </div>
                    <div className="rounded-xl border border-border bg-card overflow-hidden shadow-lg">
                      <div className="aspect-[4/5] overflow-hidden">
                        <img 
                          src="/images/photos/warren/simon-xpress-warren-wine-assortment.jpg" 
                          alt="Fine Wine Selection" 
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="p-6 text-center">
                        <h3 className="text-2xl font-bold mb-2">Fine Wines</h3>
                        <p className="text-muted-foreground">From table reds to sparkling whites, find the perfect bottle.</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Simon Brother's Bagels */}
                <div id="bagels" className="mb-24 scroll-mt-24">
                  <div className="grid gap-8 lg:grid-cols-2 items-center">
                    <div className="order-1 lg:order-2 grid gap-4 grid-cols-2">
                      <div className="col-span-2 aspect-video overflow-hidden rounded-xl shadow-md">
                        <img 
                          src="/images/photos/farmington-hills/bacon-egg-cheese-on-brioche.jpg" 
                          alt="Breakfast Sandwich" 
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="aspect-square overflow-hidden rounded-xl shadow-md">
                        <img 
                          src="/images/photos/farmington-hills/ham-egg-cheese-brioche.jpg" 
                          alt="Ham & Cheese" 
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="aspect-square overflow-hidden rounded-xl shadow-md">
                        <img 
                          src="/images/photos/farmington-hills/sausage-egg-cheese-english-muffin.jpg" 
                          alt="Sausage Muffin" 
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>
                    <div className="order-2 lg:order-1">
                      <div className="mb-8">
                        <img 
                          src="/images/logos/simon-brothers-bagels-logo.png" 
                          alt="Simon Brothers Bagels (Formerly Einstein Bagels)" 
                          className="h-24 w-auto object-contain mb-6"
                        />
                        <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">Simon Brothers Bagels (Formerly Einstein Bagels)</h2>
                        <Button asChild className="w-full text-white">
                    <Link to="/simon-brothers-bagels-menu-farmington-hills">View Menu</Link>
                  </Button>
                      </div>

                      <h3 className="text-2xl font-bold mb-4">Breakfast Done Right</h3>
                        <p className="text-lg text-muted-foreground mb-4">
                          Start your day right with our freshly baked bagels and made-to-order breakfast sandwiches.
                        </p>
                        <Button asChild size="lg" className="w-fit">
                          <Link to="/simon-brothers-bagels-menu-farmington-hills">View Menu</Link>
                        </Button>

                      <ul className="space-y-3 mb-8 text-muted-foreground">
                        <li className="flex items-center gap-2">
                          <div className="h-2 w-2 rounded-full bg-primary" />
                          <span>Freshly Baked Daily</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="h-2 w-2 rounded-full bg-primary" />
                          <span>Premium Breakfast Meats</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="h-2 w-2 rounded-full bg-primary" />
                          <span>Variety of Cream Cheeses</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="h-2 w-2 rounded-full bg-primary" />
                          <span>Served All Day</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Buscemi's & Fresh Food */}
                <div id="buscemis" className="mb-24 scroll-mt-24">
                  <div className="grid gap-12 lg:grid-cols-2 items-center">
                    <div className="order-2 lg:order-2">
                      <div className="mb-8">
                        <img 
                          src="/images/logos/buscemis-logo.png" 
                          alt="Buscemi's Logo" 
                          className="h-24 w-auto object-contain mb-6"
                        />
                        <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">Fresh Food & Buscemi's Pizza</h2>
                        <p className="text-lg text-muted-foreground">
                          Proudly serving the original Detroit-style square pizza, alongside fresh salads and deli sandwiches.
                        </p>
                      </div>
                      
                      <h3 className="text-2xl font-bold mb-4">A Detroit Original</h3>
                      <p className="text-lg text-muted-foreground mb-6">
                        You know the name, you love the taste. Buscemi's has been a Michigan staple for decades. We serve it up hot and fresh, just the way you like it.
                      </p>
                      <ul className="space-y-3 mb-8 text-muted-foreground">
                        <li className="flex items-center gap-2">
                          <div className="h-2 w-2 rounded-full bg-primary" />
                          <span>Famous Detroit-style Square Pizza</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="h-2 w-2 rounded-full bg-primary" />
                          <span>Fresh Italian Submarines</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="h-2 w-2 rounded-full bg-primary" />
                          <span>Crisp Salads Made Daily</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="h-2 w-2 rounded-full bg-primary" />
                          <span>Party Trays Available</span>
                        </li>
                      </ul>
                    </div>
                    <div className="order-1 lg:order-1 grid gap-4 grid-cols-2">
                      <div className="col-span-2 aspect-video overflow-hidden rounded-xl shadow-md">
                        <img 
                          src="/images/photos/warren/simon-xpress-warren-square-pizza.jpg" 
                          alt="Buscemi's Square Pizza" 
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="aspect-square overflow-hidden rounded-xl shadow-md">
                        <img 
                          src="/images/photos/warren/simon-xpress-warren-sandwich.jpg" 
                          alt="Fresh Sandwich" 
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="aspect-square overflow-hidden rounded-xl shadow-md">
                        <img 
                          src="/images/photos/warren/simon-xpress-warren-salad.jpg" 
                          alt="Crisp Salad" 
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>
              </div>
            </div>

            {/* Hot Sides */}
            <div className="mb-24">
              <h2 className="text-3xl font-bold mb-12 text-center text-foreground">Hot Sides</h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                <div className="group overflow-hidden rounded-xl bg-card shadow-sm transition-all hover:shadow-md">
                  <div className="aspect-square overflow-hidden">
                    <img 
                      src="/images/photos/warren/simon-xpress-warren-cheese-bread.jpg" 
                      alt="Famous Cheese Bread" 
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4 text-center">
                    <h3 className="font-bold text-foreground text-lg">Famous Cheese Bread</h3>
                  </div>
                </div>
                <div className="group overflow-hidden rounded-xl bg-card shadow-sm transition-all hover:shadow-md">
                  <div className="aspect-square overflow-hidden">
                    <img 
                      src="/images/photos/warren/simon-xpress-warren-onion-rings.jpg" 
                      alt="Crispy Onion Rings" 
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4 text-center">
                    <h3 className="font-bold text-foreground text-lg">Crispy Onion Rings</h3>
                  </div>
                </div>
                <div className="group overflow-hidden rounded-xl bg-card shadow-sm transition-all hover:shadow-md">
                  <div className="aspect-square overflow-hidden">
                    <img 
                      src="/images/photos/warren/simon-xpress-warren-corn-dogs.jpg" 
                      alt="Hot Corn Dogs" 
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4 text-center">
                    <h3 className="font-bold text-foreground text-lg">Hot Corn Dogs</h3>
                  </div>
                </div>
                <div className="group overflow-hidden rounded-xl bg-card shadow-sm transition-all hover:shadow-md">
                  <div className="aspect-square overflow-hidden">
                    <img 
                      src="/images/photos/warren/simon-xpress-warren-potato-wedges.jpg" 
                      alt="Seasoned Potato Wedges" 
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4 text-center">
                    <h3 className="font-bold text-foreground text-lg">Seasoned Potato Wedges</h3>
                  </div>
                </div>
              </div>
            </div>

            {/* Store Favorites Grid */}
            <div className="mb-24">
              <h2 className="text-3xl font-bold mb-12 text-center text-foreground">Store Favorites</h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <div className="group overflow-hidden rounded-xl bg-card shadow-sm transition-all hover:shadow-md">
                  <div className="aspect-square overflow-hidden">
                    <img 
                      src="/images/photos/warren/simon-xpress-warren-candy-on-shelves.jpg" 
                      alt="Candy" 
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4 text-center">
                    <h3 className="font-bold text-foreground text-lg">Candy</h3>
                  </div>
                </div>
                <div className="group overflow-hidden rounded-xl bg-card shadow-sm transition-all hover:shadow-md">
                  <div className="aspect-square overflow-hidden">
                    <img 
                      src="/images/photos/warren/simon-xpress-warren-chips-isle.jpg" 
                      alt="Snack Aisle" 
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4 text-center">
                    <h3 className="font-bold text-foreground text-lg">Snacks</h3>
                  </div>
                </div>
                <div className="group overflow-hidden rounded-xl bg-card shadow-sm transition-all hover:shadow-md">
                  <div className="aspect-square overflow-hidden">
                    <img 
                      src="/images/photos/warren/simon-xpress-warren-coffee-station.jpg" 
                      alt="Fresh Coffee Station" 
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4 text-center">
                    <h3 className="font-bold text-foreground text-lg">Fresh Coffee</h3>
                  </div>
                </div>
                <div className="group overflow-hidden rounded-xl bg-card shadow-sm transition-all hover:shadow-md">
                  <div className="aspect-square overflow-hidden">
                    <img 
                      src="/images/photos/warren/simon-xpress-warren-freal-cup.jpg" 
                      alt="F'real Milkshakes" 
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4 text-center">
                    <h3 className="font-bold text-foreground text-lg">F'real Milkshakes</h3>
                  </div>
                </div>
                <div className="group overflow-hidden rounded-xl bg-card shadow-sm transition-all hover:shadow-md">
                  <div className="aspect-square overflow-hidden">
                    <img 
                      src="/images/photos/warren/simon-xpress-warren-hot-dog-stand.jpg" 
                      alt="Hot Dogs" 
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4 text-center">
                    <h3 className="font-bold text-foreground text-lg">Hot Dogs</h3>
                  </div>
                </div>
                <div className="group overflow-hidden rounded-xl bg-card shadow-sm transition-all hover:shadow-md">
                  <div className="aspect-square overflow-hidden">
                    <img 
                      src="/images/photos/warren/simon-xpress-warren-chargers-stand.jpg" 
                      alt="Accessories & Essentials" 
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4 text-center">
                    <h3 className="font-bold text-foreground text-lg">Accessories & Essentials</h3>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Final CTA */}
            <div className="relative w-full h-[400px] mt-24">
              <div className="absolute inset-0">
                <img 
                  src="/images/photos/warren/simon-xpress-warren-inside-overview.jpg" 
                  alt="Visit Simon Xpress Warren" 
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-black/60" />
              </div>
              <div className="relative h-full container mx-auto px-4 flex flex-col items-center justify-center text-center text-white">
                <h2 className="text-4xl md:text-5xl font-bold mb-6">Visit Us Today</h2>
                <p className="text-xl md:text-2xl mb-8 max-w-2xl">
                  Your one-stop shop for premium fuel, delicious food, and all your daily essentials.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    size="lg" 
                    className="h-14 px-8 text-lg bg-primary hover:bg-primary/90 text-white border-none"
                    asChild
                  >
                    <Link to="/order-online#warren">Order Online</Link>
                  </Button>
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="h-14 px-8 text-lg bg-white/10 hover:bg-white/20 text-white border-white hover:text-white backdrop-blur-sm"
                    onClick={() => window.open(locations["warren"].mapUrl, '_blank')}
                  >
                    Get Directions
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
          )}
    </Layout>
  );
};

export default LocationDetail;
