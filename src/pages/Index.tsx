import { Link } from "react-router-dom";
import { MapPin, Coffee, ArrowRight, Utensils, Zap, ShoppingBasket } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import SEO from "@/components/SEO";

const Index = () => {
  return (
    <Layout>
      <SEO
        title="Simon Xpress | Premium Gas Station & Fresh Food in Farmington Hills & Warren, MI"
        description="Simon Xpress - Your neighborhood convenience store with high-end food options, quality fuel, and exceptional service in Farmington Hills and Warren, MI."
        path="/"
      />
      {/* Hero Section */}
      <section className="relative min-h-[80vh] w-full overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/photos/warren/simon-xpress-outside-stunning.jpg"
            alt="Simon Xpress at Night"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        </div>
        <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center min-h-[80vh] py-20">
          <div className="max-w-2xl animate-fade-in space-y-6">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white drop-shadow-lg leading-tight">
                Food, Drink, & Fuel
                <br />
                <span className="text-primary">at Simon Xpress</span>
              </h1>
            <p className="text-xl text-gray-200 drop-shadow-md max-w-xl">
              More than just a gas station. Experience premium fuel, gourmet food partnerships, and exceptional convenience at Simon Xpress.
              </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button asChild size="lg" className="text-lg px-8 h-14 bg-primary text-white hover:bg-primary/90 border-none">
                  <Link to="/order-online">Order Online</Link>
                </Button>
              <Button asChild variant="outline" size="lg" className="text-lg px-8 h-14 bg-white/10 text-white hover:bg-white/20 border-white backdrop-blur-sm hover:text-white">
                  <Link to="/contact">Contact</Link>
                </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Locations Showcase */}
      <section className="py-16 lg:py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">Our Locations</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Visit us at one of our convenient Michigan locations.
            </p>
          </div>
          
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Farmington Hills */}
            <div className="group relative overflow-hidden rounded-2xl bg-card shadow-lg hover:shadow-xl transition-all h-[500px]">
              <div className="absolute inset-0">
                <img 
                  src="/images/photos/farmington-hills/simon-xpress-farmington-gas-station-outside.jpg" 
                  alt="Farmington Hills Location" 
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/70" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <h3 className="text-3xl font-bold mb-0 text-white">Simon Xpress</h3>
                <p className="text-2xl font-bold text-primary mb-4 text-left">in Farmington Hills, MI</p>
                <div className="flex items-center gap-2 mb-4 text-primary-foreground/80">
                  <MapPin className="h-5 w-5" />
                  <span className="font-medium">27745 Orchard Lake Rd, Farmington Hills, MI 48334</span>
                </div>
                <p className="mb-6 text-gray-200 line-clamp-2"/>
                <div className="flex flex-wrap gap-3">
                  <Button asChild className="w-full sm:w-auto bg-primary text-white hover:bg-primary/90">
                    <Link to="/locations/farmington-hills">View Location</Link>
                  </Button>
                  <Button asChild variant="outline" className="w-full sm:w-auto bg-white/10 text-white hover:bg-white/20 border-white/20 backdrop-blur-sm">
                    <a href="https://www.google.com/maps/place/Simon+Xpress+Market+%2B+Meals/@42.4989121,-83.3590892,17z/data=!4m15!1m8!3m7!1s0x8824b095a32bf095:0x8f93fa5c487490ba!2s27745+Orchard+Lake+Rd,+Farmington+Hills,+MI+48334!3b1!8m2!3d42.4988558!4d-83.3591535!16s%2Fg%2F11bw3_rp50!3m5!1s0x8824b174dd441495:0x10ad7a0f82e42272!8m2!3d42.4988558!4d-83.3591535!16s%2Fg%2F11xt5g8t55?entry=ttu&g_ep=EgoyMDI2MDEyMS4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer">
                      Get Directions
                    </a>
                  </Button>
                </div>
                    </div>
                  </div>

            {/* Warren */}
            <div className="group relative overflow-hidden rounded-2xl bg-card shadow-lg hover:shadow-xl transition-all h-[500px]">
              <div className="absolute inset-0">
                <img 
                  src="/images/photos/warren/simon-xpress-outside-stunning.jpg" 
                  alt="Warren Location" 
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/70" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <h3 className="text-3xl font-bold mb-0 text-white">Simon Xpress</h3>
                <p className="text-2xl font-bold text-primary mb-4 text-left">in Warren, MI</p>
                <div className="flex items-center gap-2 mb-4 text-primary-foreground/80">
                  <MapPin className="h-5 w-5" />
                  <span className="font-medium">31025 Ryan Rd, Warren, MI 48092</span>
                </div>
                <p className="mb-6 text-gray-200 line-clamp-2"/>
                <div className="flex flex-wrap gap-3">
                  <Button asChild className="w-full sm:w-auto bg-primary text-white hover:bg-primary/90">
                    <Link to="/locations/warren">View Location</Link>
                  </Button>
                  <Button asChild variant="outline" className="w-full sm:w-auto bg-white/10 text-white hover:bg-white/20 border-white/20 backdrop-blur-sm">
                    <a href="https://www.google.com/maps/place/Simon+Xpress+Market+%2B+Meals/@42.5207609,-83.0683574,17z/data=!4m15!1m8!3m7!1s0x8824dac882aa428b:0x166c1696681519!2s31025+Ryan+Rd,+Warren,+MI+48092!3b1!8m2!3d42.5206307!4d-83.0685197!16s%2Fg%2F11c2c49mh7!3m5!1s0x8824db0c558ae477:0xf036b565d8ac44e4!8m2!3d42.5208341!4d-83.0684148!16s%2Fg%2F11k3w6lz_t?entry=ttu&g_ep=EgoyMDI2MDEyMS4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer">
                      Get Directions
                    </a>
                  </Button>
                </div>
                </div>
              </div>
          </div>
        </div>
      </section>

      {/* Premium Partners Grid */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Row 1 */}
            {/* Chester's */}
            <div className="group relative overflow-hidden rounded-xl bg-white shadow-sm hover:shadow-md transition-all">
              <div className="aspect-square overflow-hidden relative">
                <img 
                  src="/images/photos/farmington-hills/chesters-chicken-banner.jpg" 
                  alt="Chester's Chicken" 
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center p-6">
                  <img 
                    src="/images/logos/chesters-chicken-logo.png" 
                    alt="Chester's Chicken Logo" 
                    className="max-h-20 w-auto object-contain drop-shadow-md brightness-0 invert"
                  />
                </div>
              </div>
              <div className="p-4 text-center bg-white">
                <h3 className="font-bold text-lg mb-1">Chester's Chicken</h3>
                <p className="text-sm text-muted-foreground">Farmington Hills</p>
                <p className="text-xs font-semibold text-primary mt-1">Serving Food: 8am - 8pm</p>
              </div>
            </div>

            {/* Simon's Bistro Pizza and Lahmajoun */}
            <div className="group relative overflow-hidden rounded-xl bg-white shadow-sm hover:shadow-md transition-all">
              <div className="aspect-square overflow-hidden relative">
                <img 
                  src="/images/photos/farmington-hills/prosciutto-arugala-pizza.jpg" 
                  alt="Simon's Bistro Pizza and Lahmajoun" 
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center p-6">
                  <img 
                    src="/images/logos/simons-bistro-logo.png" 
                    alt="Simon's Bistro Pizza and Lahmajoun Logo" 
                    className="max-h-24 w-auto object-contain drop-shadow-md brightness-0 invert"
                  />
                </div>
              </div>
              <div className="p-4 text-center bg-white">
                <h3 className="font-bold text-lg mb-1">Simon's Bistro Pizza and Lahmajoun</h3>
                <p className="text-sm text-muted-foreground">Farmington Hills</p>
                <p className="text-xs font-semibold text-primary mt-1">Serving Food: 8am - 8pm</p>
              </div>
            </div>

            {/* Zingerman's */}
            <div className="group relative overflow-hidden rounded-xl bg-white shadow-sm hover:shadow-md transition-all">
              <div className="aspect-square overflow-hidden relative">
                <img 
                  src="/images/photos/farmington-hills/cup-of-zingermans-coffee-on-the-counter.jpg" 
                  alt="Zingerman's Coffee" 
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center p-6">
                  <img 
                    src="/images/logos/zingermans-coffee-logo.png" 
                    alt="Zingerman's Coffee Logo" 
                    className="max-h-24 w-auto object-contain drop-shadow-md brightness-0 invert"
                  />
                </div>
              </div>
              <div className="p-4 text-center bg-white">
                <h3 className="font-bold text-lg mb-1">Zingerman's Coffee</h3>
                <p className="text-sm text-muted-foreground">Farmington Hills</p>
              </div>
            </div>

            {/* Row 2 */}
            {/* Simon Brothers Bagels (Formerly Einstein Bagels) */}
            <div className="group relative overflow-hidden rounded-xl bg-white shadow-sm hover:shadow-md transition-all">
              <div className="aspect-square overflow-hidden relative">
                <img 
                  src="/images/photos/farmington-hills/bacon-egg-cheese-on-brioche.jpg" 
                  alt="Simon Brothers Bagels (Formerly Einstein Bagels)" 
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
                  <img 
                    src="/images/logos/simon-brothers-bagels-logo.png" 
                    alt="Simon Brothers Bagels (Formerly Einstein Bagels) Logo" 
                    className="max-h-24 w-auto object-contain drop-shadow-md brightness-0 invert"
                  />
                </div>
              </div>
              <div className="p-4 text-center bg-white">
                <h3 className="font-bold text-lg mb-1">Simon Brothers Bagels (Formerly Einstein Bagels)</h3>
                <p className="text-sm text-muted-foreground">Warren</p>
              </div>
            </div>

            {/* Simon Xpress */}
            <div className="group relative overflow-hidden rounded-xl bg-white shadow-sm hover:shadow-md transition-all">
              <div className="aspect-square overflow-hidden relative">
                <img 
                  src="/images/photos/farmington-hills/simon-xpress-farmington-outside-close-up.jpg" 
                  alt="Simon Xpress" 
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center p-6">
                  <img 
                    src="/images/logos/simon-xpress-logo.png" 
                    alt="Simon Xpress Logo" 
                    className="max-h-20 w-auto object-contain drop-shadow-md brightness-0 invert"
                  />
                </div>
              </div>
              <div className="p-4 text-center bg-white">
                <h3 className="font-bold text-lg mb-1">Simon Xpress</h3>
                <p className="text-sm text-muted-foreground">Farmington Hills & Warren</p>
              </div>
            </div>

            {/* Buscemi's */}
            <div className="group relative overflow-hidden rounded-xl bg-white shadow-sm hover:shadow-md transition-all">
              <div className="aspect-square overflow-hidden relative">
                <img 
                  src="/images/photos/warren/simon-xpress-warren-square-pizza.jpg" 
                  alt="Buscemi's Pizza" 
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center p-6">
                  <img 
                    src="/images/logos/buscemis-logo.png" 
                    alt="Buscemi's Logo" 
                    className="max-h-24 w-auto object-contain drop-shadow-md brightness-0 invert"
                  />
                </div>
              </div>
              <div className="p-4 text-center bg-white">
                <h3 className="font-bold text-lg mb-1">Buscemi's Pizza</h3>
                <p className="text-sm text-muted-foreground">Warren</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fresh & Convenient Gallery */}
      <section className="py-16 lg:py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-6">
                More Than Just a Gas Station
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                From our pristine aisles stocked with your favorite snacks to our freshly brewed coffee stations, we ensure every visit is a pleasant one. We pride ourselves on cleanliness, variety, and friendly service.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <ShoppingBasket className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Fully Stocked Market</h4>
                    <p className="text-sm text-muted-foreground">Everything you need for the road ahead.</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Zap className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Essentials & Accessories</h4>
                    <p className="text-sm text-muted-foreground">Chargers, automotive needs, and more.</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Coffee className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Hot & Cold Beverages</h4>
                    <p className="text-sm text-muted-foreground">Coffee, F'real milkshakes, and cold drinks.</p>
                  </div>
                </div>
              </div>
              <Button asChild className="mt-8">
                <Link to="/contact">Visit Us Today</Link>
              </Button>
            </div>
            
            <div className="grid gap-4 grid-cols-2">
              <div className="space-y-4">
                <img 
                  src="/images/photos/warren/simon-xpress-warren-inside-isle-ways.jpg" 
                  alt="Clean Aisles in Warren" 
                  className="rounded-xl shadow-lg w-full h-64 object-cover"
                />
                <img 
                  src="/images/photos/farmington-hills/simon-xpress-farmington-inside-simons-bistro.jpg" 
                  alt="Simon's Bistro Pizza and Lahmajoun in Farmington Hills" 
                  className="rounded-xl shadow-lg w-full h-48 object-cover"
                />
              </div>
              <div className="space-y-4 pt-8">
                <img 
                  src="/images/photos/warren/simon-xpress-warren-coffee-station.jpg" 
                  alt="Coffee Station in Warren" 
                  className="rounded-xl shadow-lg w-full h-48 object-cover"
                />
                <img 
                  src="/images/photos/farmington-hills/making-pizza-simons-bistro.jpg" 
                  alt="Pizza Making in Farmington Hills" 
                  className="rounded-xl shadow-lg w-full h-64 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative h-[50vh] min-h-[400px] w-full overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="/images/photos/farmington-hills/simon-xpress-farmington-outside-close-up.jpg" 
            alt="Simon Xpress" 
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/70" />
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
          <h2 className="text-4xl font-bold sm:text-5xl mb-6">
            Ready to Experience <span className="text-primary">the Difference?</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-200 mb-10">
            Stop by Simon Xpress today at Farmington Hills or Warren and discover why our customers keep coming back.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="bg-primary text-white hover:bg-primary/90 text-lg px-8 h-14 border-none">
              <Link to="/order-online">Order Online</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-white/10 text-white hover:bg-white/20 border-white/20 text-lg px-8 h-14 backdrop-blur-sm">
              <Link to="/contact">Get in Touch</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
