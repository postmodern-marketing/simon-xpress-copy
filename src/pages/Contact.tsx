import { MapPin, Phone } from "lucide-react";
import Layout from "@/components/Layout";
import SEO from "@/components/SEO";

const Contact = () => {
  const locations = [
    {
      name: "Farmington Hills",
      address: "27745 Orchard Lake Rd",
      city: "Farmington Hills, MI 48334",
      phone: "(248) 555-0100",
      image: "/images/photos/farmington-hills/simon-xpress-farmington-gas-station-outside.jpg",
      mapUrl: "https://www.google.com/maps/place/Simon+Xpress+Market+%2B+Meals/@42.4989121,-83.3590892,17z/data=!4m15!1m8!3m7!1s0x8824b095a32bf095:0x8f93fa5c487490ba!2s27745+Orchard+Lake+Rd,+Farmington+Hills,+MI+48334!3b1!8m2!3d42.4988558!4d-83.3591535!16s%2Fg%2F11bw3_rp50!3m5!1s0x8824b174dd441495:0x10ad7a0f82e42272!8m2!3d42.4988558!4d-83.3591535!16s%2Fg%2F11xt5g8t55?entry=ttu&g_ep=EgoyMDI2MDEyMS4wIKXMDSoASAFQAw%3D%3D"
    },
    {
      name: "Warren",
      address: "31025 Ryan Rd",
      city: "Warren, MI 48092",
      phone: "(586) 555-0200",
      image: "/images/photos/warren/simon-xpress-outside-stunning.jpg",
      mapUrl: "https://www.google.com/maps/place/Simon+Xpress+Market+%2B+Meals/@42.5207609,-83.0683574,17z/data=!4m15!1m8!3m7!1s0x8824dac882aa428b:0x166c1696681519!2s31025+Ryan+Rd,+Warren,+MI+48092!3b1!8m2!3d42.5206307!4d-83.0685197!16s%2Fg%2F11c2c49mh7!3m5!1s0x8824db0c558ae477:0xf036b565d8ac44e4!8m2!3d42.5208341!4d-83.0684148!16s%2Fg%2F11k3w6lz_t?entry=ttu&g_ep=EgoyMDI2MDEyMS4wIKXMDSoASAFQAw%3D%3D"
    },
  ];

  return (
    <Layout>
      <SEO
        title="Contact Us | Simon Xpress - Farmington Hills & Warren, MI"
        description="Get in touch with Simon Xpress. Contact us for questions about our locations in Farmington Hills and Warren, MI. We'd love to hear from you."
        path="/contact"
      />
      {/* Header */}
      <section className="bg-secondary/30 py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-foreground">Contact Us</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            We'd love to hear from you. Get in touch with our team.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl space-y-6">
            <div className="rounded-xl border border-border bg-card p-6 shadow-card">
              <h2 className="mb-6 text-2xl font-bold text-foreground">Our Locations</h2>
              <div className="space-y-6">
                {locations.map((location) => (
                  <a 
                    key={location.name} 
                    href={location.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-lg bg-secondary/50 overflow-hidden transition-transform hover:scale-[1.02] hover:shadow-lg"
                  >
                    <div className="h-48 w-full">
                      <img 
                        src={location.image} 
                        alt={`Simon Xpress ${location.name}`} 
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="mb-3 font-semibold text-foreground">{location.name}</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-start gap-2 text-muted-foreground">
                          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          <div>
                            <p>{location.address}</p>
                            <p>{location.city}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Phone className="h-4 w-4 shrink-0 text-primary" />
                          <span className="hover:text-foreground">
                            {location.phone}
                          </span>
                        </div>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-primary/10 p-6">
              <h3 className="mb-2 font-semibold text-foreground">Feedback Welcome!</h3>
              <p className="text-sm text-muted-foreground">
                We value your feedback and are always looking for ways to improve. Whether you
                have a suggestion, compliment, or concern, we want to hear from you.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
