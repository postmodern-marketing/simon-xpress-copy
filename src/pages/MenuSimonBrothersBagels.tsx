import Layout from "@/components/Layout";
import SEO from "@/components/SEO";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

// Simon Brothers Bagels Data
const simonBrothersMenu = {
  specialtyBagels: {
    title: "Specialty Bagels (Gourmet)",
    items: [
      { name: "Bagel", price: "$4.99" },
      { name: "With Cream Cheese", price: "$4.99" },
      { name: "With Peanut Butter", price: "$4.99" },
      { name: "With Avocado", price: "$4.99" },
    ],
    varieties: "Green Chili, Jalapeño, Six Cheese, Spinach Florentine, Apple Cinnamon, Cheesy Hashbrown"
  },
  bagelToppings: {
    title: "Bagel + Toppings",
    items: [
      { name: "Bagel", price: "$2.38 +" },
      { name: "With Cream Cheese Shmear", price: "$4.28" },
      { name: "With Peanut Butter", price: "$3.99" },
      { name: "With Avocado", price: "$3.39" },
      { name: "With Butter", price: "+ $.75" },
    ],
    varieties: "Plain, Strawberry, Jalapeño, Chia Onion, Garden Veggie, Honey Almond"
  },
  specialtySandwiches: {
    title: "Specialty Sandwiches",
    items: [
      { name: "Texas Brisket", price: "$9.99" },
      { name: "Maple House", price: "$9.99" },
      { name: "Novalox", price: "$9.99" },
      { name: "Turkey Bacon Avocado", price: "$8.99" },
      { name: "Jalapeño Bacon Grilled Cheese", price: "$9.99" },
      { name: "Country Gravy", price: "$9.99" },
      { name: "Chorizo Sunrise", price: "$8.69" },
      { name: "Tasty Turkey", price: "$8.99" },
      { name: "Santa Fe", price: "$8.69" },
      { name: "Farmhouse", price: "$8.69" },
      { name: "Pepperoni Pizza", price: "$6.99" },
      { name: "All Nighter", price: "$8.69" },
      { name: "Avocado Veg'd Out", price: "$7.99" },
      { name: "Spicy Chicken", price: "$8.69" },
      { name: "Pepperoni Chicken", price: "$8.69" },
    ]
  },
  eggSandwiches: {
    title: "Egg Sandwiches",
    items: [
      { name: "Honey Baked Ham & Swiss", price: "$7.99" },
      { name: "Sausage & Cheddar (Turkey or Pork)", price: "$7.99" },
      { name: "Egg & Cheese", price: "$6.99" },
      { name: "Applewood Bacon & Cheddar", price: "$7.99" },
      { name: "Add an Extra Egg to any Sandwich", price: "$1.75" },
    ]
  },
  soupsSides: {
    title: "Soups / Sides",
    headers: ["S", "M", "L"],
    items: [
      { name: "Chicken Noodle", prices: ["$3.99", "$4.99", "$5.99"] },
      { name: "Lobster Bisque", prices: ["$3.99", "$4.99", "$5.99"] },
      { name: "Texas Chili", prices: ["$6.48", "$7.49", "$8.49"] },
      { name: "Twice Baked Cheesy Hash Brown", prices: ["$2.49"] },
      { name: "Garlic Butter Biscuits (2)", prices: ["$3.25"] },
    ]
  },
  desserts: {
    title: "Desserts",
    items: [
      { name: "Apple Pastry", price: "$4.99" },
      { name: "Cinnamon Roll", price: "$4.99" },
      { name: "Lemon Loaf Cake", price: "$3.69" },
      { name: "Baked Muffins", price: "$2.99" },
      { name: "Kettle Chips", price: "$1.75" },
    ]
  },
  groupGatherings: {
    title: "Group Gatherings",
    items: [
      { name: "Half Dozen (6)", price: "$10.99" },
      { name: "With Shmear", price: "$12.99", indent: true },
      { name: "Tub Cream Cheese (Shmear)", price: "$10.99" },
      { name: "Bakers Dozen (13)", price: "$16.99" },
      { name: "With Shmear", price: "$19.99", indent: true },
      { name: "Brunch Box", price: "$40.99" },
      { name: "Group Coffee", price: "$23.99" },
      { name: "Half Dozen Specialty Sandwiches", price: "$47.99" },
      { name: "Half Dozen Egg Sandwiches", price: "$40.99" },
    ]
  },
  beverages: {
    title: "Beverages",
    items: [
      { name: "Apple Juice", price: "$3.69" },
      { name: "Cranberry Juice", price: "$3.69" },
      { name: "Orange Juice", price: "$3.69" },
      { name: "Simply Lemonade (Original, Raspberry)", price: "$3.69" },
      { name: "Koolaid (Blue Raspberry, Grape, Tropical Punch)", price: "$4.75" },
      { name: "Lemonade (Strawberry, Blackberry, Watermelon, Mango)", price: "$4.75" },
    ]
  },
  espresso: {
    title: "Espresso (Available Hot or Iced)",
    headers: ["S", "L"],
    items: [
      { name: "Caramel Macchiato", prices: ["$4.99", "$5.59"] },
      { name: "Latte", prices: ["$3.99", "$4.99"] },
      { name: "Hot Chocolate", prices: ["$3.69", "$4.49"] },
      { name: "White Chocolate", prices: ["$3.69", "$4.49"] },
      { name: "Cappuccino", prices: ["$3.69", "$4.49"] },
      { name: "Flavor Shot +$.80", prices: [] },
      { name: "Espresso Shot +$.80", prices: [] },
    ]
  },
  drinks: {
    title: "Drinks",
    headers: ["S", "M", "L"],
    items: [
      { name: "Cold Brew", prices: ["$4.59", "$4.99", "$5.39"] },
      { name: "Shakes (Vanilla, Caramel, Chocolate, White Chocolate)", prices: [], description: "Available Coffee-Free" },
      { name: "Strawberry Banana Smoothie", prices: [] },
      { name: "Piña Colada Smoothie", prices: [] },
      { name: "Mocha", prices: [] },
      { name: "White Mocha", prices: [] },
      { name: "Carmel Macchiato", prices: [] },
      { name: "Latte", prices: [] },
      { name: "Cappuccino", prices: [] },
      { name: "Hot Chocolate", prices: [] },
    ]
  },
  coffee: {
    title: "Coffee",
    headers: ["S", "M", "L"],
    items: [
      { name: "Coffee", prices: ["$1.89", "$2.29", "$2.59"] },
      { name: "Refill +$2.00", prices: [] },
    ]
  }
};

const MenuSimonBrothersBagels = () => {
  return (
    <Layout>
      <SEO
        title="Simon Brothers Bagels Menu | Simon Xpress Farmington Hills, MI"
        description="View the full Simon Brothers Bagels menu at Simon Xpress. Freshly baked bagels, specialty sandwiches, breakfast combos, and more. Formerly Einstein Bagels."
        path="/simon-brothers-bagels-menu-farmington-hills"
      />
      <section className="bg-secondary/30 py-12">
        <div className="container mx-auto px-4">
          <Link
            to="/locations/farmington-hills"
            className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Location
          </Link>
          <h1 className="text-4xl font-bold text-black">Simon Brothers Bagels Menu</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Farmington Hills Location
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Photo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="aspect-square overflow-hidden rounded-xl shadow-sm">
            <img 
              src="/images/photos/farmington-hills/bacon-egg-cheese-on-brioche.jpg" 
              alt="Bacon Egg & Cheese" 
              className="h-full w-full object-cover transition-transform hover:scale-105 duration-500"
            />
          </div>
          <div className="aspect-square overflow-hidden rounded-xl shadow-sm">
            <img 
              src="/images/photos/farmington-hills/ham-egg-cheese-brioche.jpg" 
              alt="Ham Egg & Cheese" 
              className="h-full w-full object-cover transition-transform hover:scale-105 duration-500"
            />
          </div>
          <div className="aspect-square overflow-hidden rounded-xl shadow-sm">
            <img 
              src="/images/photos/farmington-hills/sausage-egg-cheese-english-muffin.jpg" 
              alt="Sausage Muffin" 
              className="h-full w-full object-cover transition-transform hover:scale-105 duration-500"
            />
          </div>
          <div className="aspect-square overflow-hidden rounded-xl shadow-sm">
            <img 
              src="/images/photos/farmington-hills/egg-and-cheese-biscuit.jpg" 
              alt="Egg & Cheese Biscuit" 
              className="h-full w-full object-cover transition-transform hover:scale-105 duration-500"
            />
          </div>
        </div>

        <div className="space-y-16">
          {/* Header */}
          <div className="text-center mb-12">
            <img 
              src="/images/logos/simon-brothers-bagels-logo.png" 
              alt="Simon Brothers Bagels Logo" 
              className="mx-auto h-32 w-auto object-contain mb-4"
            />
          </div>

          {/* Bagels Section */}
          <div className="grid gap-12 lg:grid-cols-2">
            <MenuSection title={simonBrothersMenu.specialtyBagels.title} items={simonBrothersMenu.specialtyBagels.items}>
              <p className="text-sm text-muted-foreground mt-4 italic">{simonBrothersMenu.specialtyBagels.varieties}</p>
            </MenuSection>
            <MenuSection title={simonBrothersMenu.bagelToppings.title} items={simonBrothersMenu.bagelToppings.items}>
              <p className="text-sm text-muted-foreground mt-4 italic">{simonBrothersMenu.bagelToppings.varieties}</p>
            </MenuSection>
          </div>

          {/* Sandwiches Section */}
          <div className="grid gap-12 lg:grid-cols-2">
            <MenuSection title={simonBrothersMenu.specialtySandwiches.title} items={simonBrothersMenu.specialtySandwiches.items} />
            <MenuSection title={simonBrothersMenu.eggSandwiches.title} items={simonBrothersMenu.eggSandwiches.items} />
          </div>

          {/* Soups, Sides & Desserts */}
          <div className="grid gap-12 lg:grid-cols-2">
             <MenuSectionWithHeaders 
              title={simonBrothersMenu.soupsSides.title} 
              headers={simonBrothersMenu.soupsSides.headers} 
              items={simonBrothersMenu.soupsSides.items} 
            />
            <MenuSection title={simonBrothersMenu.desserts.title} items={simonBrothersMenu.desserts.items} />
          </div>

          {/* Group Gatherings */}
          <MenuSection title={simonBrothersMenu.groupGatherings.title} items={simonBrothersMenu.groupGatherings.items} />

          {/* Drinks Section */}
          <div className="grid gap-12 lg:grid-cols-2">
            <MenuSectionWithHeaders 
              title={simonBrothersMenu.espresso.title} 
              headers={simonBrothersMenu.espresso.headers} 
              items={simonBrothersMenu.espresso.items} 
            />
            <div>
              <MenuSectionWithHeaders 
                title={simonBrothersMenu.drinks.title} 
                headers={simonBrothersMenu.drinks.headers} 
                items={simonBrothersMenu.drinks.items} 
              />
              <div className="mt-8">
                <MenuSectionWithHeaders 
                  title={simonBrothersMenu.coffee.title} 
                  headers={simonBrothersMenu.coffee.headers} 
                  items={simonBrothersMenu.coffee.items} 
                />
              </div>
              <div className="mt-8">
                <MenuSection title={simonBrothersMenu.beverages.title} items={simonBrothersMenu.beverages.items} />
              </div>
            </div>
          </div>

          {/* CTA Banner */}
          <div className="relative mt-16 overflow-hidden rounded-xl text-center text-white">
            <div className="absolute inset-0">
              <img 
                src="/images/photos/farmington-hills/bacon-egg-cheese-on-brioche.jpg" 
                alt="Fresh Bagel Sandwich" 
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-black/60" />
            </div>
            <div className="relative z-10 p-12">
              <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Start Your Day Right</h2>
              <p className="mb-8 text-lg text-gray-100 max-w-2xl mx-auto">
                Freshly baked bagels and delicious breakfast sandwiches served all day.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button asChild size="lg" className="bg-primary text-white hover:bg-primary/90 text-lg px-8 h-14">
                  <a href="tel:+12485550100">Call to Order</a>
                </Button>
                <Button asChild size="lg" variant="outline" className="bg-white/10 text-white hover:bg-white/20 border-white/20 text-lg px-8 h-14 backdrop-blur-sm">
                  <Link to="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

const MenuSection = ({
  title,
  items,
  children
}: {
  title: string;
  items: { name: string; price: string; indent?: boolean; description?: string }[];
  children?: React.ReactNode;
}) => (
  <section>
    <h3 className="text-2xl font-bold mb-4 border-b pb-2">{title}</h3>
    <div className="space-y-3">
      {items.map((item, idx) => (
        <div
          key={idx}
          className={`flex justify-between items-start ${item.indent ? "pl-6 text-muted-foreground" : ""}`}
        >
          <div>
            <span className="font-medium text-lg">{item.name}</span>
            {item.description && <p className="text-sm text-muted-foreground">{item.description}</p>}
          </div>
          <span className="font-bold text-primary shrink-0">{item.price}</span>
        </div>
      ))}
    </div>
    {children}
  </section>
);

const MenuSectionWithHeaders = ({
  title,
  headers,
  items,
}: {
  title: string;
  headers: string[];
  items: { name: string; prices: string[]; description?: string }[];
}) => (
  <section>
    <h3 className="text-2xl font-bold mb-4 border-b pb-2">{title}</h3>
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b">
            <th className="py-2 font-bold min-w-[150px]">Item</th>
            {headers.map((h, i) => (
              <th key={i} className="py-2 font-bold text-right min-w-[50px]">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {items.map((item, idx) => (
            <tr key={idx} className="border-b last:border-0 hover:bg-muted/30">
              <td className="py-3 pr-4">
                <div className="font-medium">{item.name}</div>
                {item.description && (
                  <div className="text-sm text-muted-foreground">{item.description}</div>
                )}
              </td>
              {item.prices.map((price, pIdx) => (
                <td key={pIdx} className="py-3 text-right font-bold text-primary">{price}</td>
              ))}
              {/* Fill remaining cells if prices are fewer than headers (e.g. single price items mixed in) */}
              {Array.from({ length: headers.length - item.prices.length }).map((_, i) => (
                 <td key={`empty-${i}`} className="py-3 text-right"></td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
);

export default MenuSimonBrothersBagels;
