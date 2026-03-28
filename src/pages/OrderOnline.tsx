import { Link } from "react-router-dom";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import SEO from "@/components/SEO";

const OrderOnline = () => {
  const locations = [
    {
      id: "farmington-hills",
      name: "Farmington Hills",
      address: "27745 Orchard Lake Rd",
      brands: [
        {
          name: "Chester's Chicken",
          logo: "/images/logos/chesters-chicken-logo.png",
          description: "Fresh fried chicken, tenders, and biscuits.",
          links: [
            { name: "DoorDash", url: "https://www.doordash.com/en-GB/store/chester's-chicken-farmington-hills-36387989/83011363/", color: "bg-[#FF3008] hover:bg-[#FF3008]/90" },
          ]
        },
        {
          name: "Simon's Bistro Pizza and Lahmajoun",
          logo: "/images/logos/simons-bistro-logo.png",
          description: "Authentic Neapolitan pizza and artisanal sandwiches.",
          links: [
            { name: "DoorDash", url: "https://www.doordash.com/store/simon's-bistro-pizza-and-lahmajoun-farmington-hills-36372843/82903793/", color: "bg-[#FF3008] hover:bg-[#FF3008]/90" },
          ]
        },
        {
          name: "Zingerman's Coffee",
          logo: "/images/logos/zingermans-coffee-logo.png",
          description: "Ethically sourced, single-origin roasts brewed fresh daily.",
          links: [
            { name: "DoorDash", url: "https://www.doordash.com/store/zingerman's-coffee-bakery-farmington-hills-36387961/82823208/", color: "bg-[#FF3008] hover:bg-[#FF3008]/90" },
          ]
        },
        {
          name: "Simon Xpress Market",
          logo: "/images/logos/simon-xpress-logo.png",
          description: "Snacks, beverages, and essentials.",
          links: [],
          comingSoon: true
        }
      ]
    },
    {
      id: "warren",
      name: "Warren",
      address: "31025 Ryan Rd",
      brands: [
        {
          name: "Buscemi's Pizza",
          logo: "/images/logos/buscemis-logo.png",
          description: "Detroit-style square pizza and Italian subs.",
          links: [
            { name: "DoorDash", url: "https://www.doordash.com/store/buscemi's-pizza-warren-24330083/32449556/", color: "bg-[#FF3008] hover:bg-[#FF3008]/90" },
          ]
        },
        {
          name: "Simon Xpress Market",
          logo: "/images/logos/simon-xpress-logo.png",
          description: "Snacks, beverages, and essentials.",
          links: [
            { name: "DoorDash", url: "https://www.doordash.com/en/convenience/store/24668223/", color: "bg-[#FF3008] hover:bg-[#FF3008]/90" },
          ]
        },
        {
          name: "Simon Brothers Bagels (Formerly Einstein Bagels)",
          logo: "/images/logos/simon-brothers-bagels-logo.png",
          description: "Freshly baked bagels and breakfast sandwiches.",
          links: [],
          comingSoon: true
        }
      ]
    }
  ];

  return (
    <Layout>
      <SEO
        title="Order Online | Simon Xpress - Farmington Hills & Warren, MI"
        description="Order online from Simon Xpress. Choose from Chester's Chicken, Simon's Bistro Pizza, Zingerman's Coffee, and more. Delivery available via DoorDash."
        path="/order-online"
      />
      <div className="min-h-screen bg-secondary/30 py-12">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <Button asChild variant="ghost" className="pl-0 hover:bg-transparent hover:text-primary">
              <Link to="/" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Link>
            </Button>
          </div>

          <div className="mb-12 text-center">
            <h1 className="text-4xl font-bold text-foreground mb-4">Order Online</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose your location and favorite brand to start your order. We deliver right to your door through DoorDash.
            </p>
          </div>

          <div className="space-y-16">
            {locations.map((location) => (
              <div key={location.id} id={location.id} className="space-y-8 scroll-mt-24">
                <div className="border-b border-border pb-4">
                  <h2 className="text-3xl font-bold text-foreground">{location.name}</h2>
                  <p className="text-muted-foreground">{location.address}</p>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {location.brands.map((brand) => (
                    <div key={brand.name} className="flex flex-col rounded-xl bg-card p-6 shadow-sm border border-border">
                      <div className="mb-6 flex h-20 items-center justify-center">
                        <img 
                          src={brand.logo} 
                          alt={`${brand.name} Logo`} 
                          className="max-h-full w-auto object-contain"
                        />
                      </div>
                      <div className="mb-6 text-center flex-grow">
                        <h3 className="text-xl font-bold text-foreground mb-2">{brand.name}</h3>
                        <p className="text-sm text-muted-foreground">{brand.description}</p>
                      </div>
                      <div className="space-y-3">
                        {/* @ts-ignore */}
                        {brand.comingSoon ? (
                          <Button disabled className="w-full bg-muted text-muted-foreground opacity-50 cursor-not-allowed">
                            Coming Soon
                          </Button>
                        ) : (
                          brand.links.map((link) => (
                            <Button 
                              key={link.name}
                              asChild 
                              className={`w-full text-white ${link.color}`}
                            >
                              <a href={link.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                                Order on {link.name}
                                <ExternalLink className="h-4 w-4" />
                              </a>
                            </Button>
                          ))
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default OrderOnline;
