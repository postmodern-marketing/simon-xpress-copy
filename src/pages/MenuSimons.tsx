import Layout from "@/components/Layout";
import SEO from "@/components/SEO";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

// Simon's Bistro Pizza and Lahmajoun Data
const simonsMenu = {
  pizzas: {
    title: "Pizzas",
    items: [
      {
        name: "Margherita",
        description: "San Marzano tomato sauce, fresh mozzarella, basil",
        price14: "$15",
        price18: "$21",
        price1Slice: "$4",
        price2Slices: "$7",
      },
      {
        name: "Verde",
        description: "Mozzarella, Spinach, Garlic",
        price14: "$15",
        price18: "$21",
        price1Slice: "$4",
        price2Slices: "$7",
      },
      {
        name: "Bianca",
        description: "Mozzarella, Ham",
        price14: "$17",
        price18: "$23",
        price1Slice: "$4",
        price2Slices: "$7",
      },
      {
        name: "Simon",
        description: "Broccoli-based sauce, Mozzarella, Sausage, Broccoli, Chili flakes",
        price14: "$18",
        price18: "$25",
        price1Slice: "$4",
        price2Slices: "$7",
      },
      {
        name: "Ortolana",
        description: "San Marzano tomato sauce, mozzarella, pepper, red onion, olive, basil",
        price14: "$18",
        price18: "$26.5",
        price1Slice: "$4",
        price2Slices: "$7",
      },
      {
        name: "Nadia",
        description: "San Marzano tomato sauce, mozzarella, ham, mushroom, sausage, artichoke",
        price14: "$18",
        price18: "$26.5",
        price1Slice: "$4",
        price2Slices: "$7",
      },
      {
        name: "Pepperoni",
        description: "San Marzano tomato sauce, mozzarella, pepperoni",
        price14: "$18",
        price18: "$26.5",
        price1Slice: "$4",
        price2Slices: "$7",
      },
      {
        name: "BBQ Chicken",
        description: "Mozzarella, chicken, red onion, BBQ sauce, cilantro",
        price14: "$18",
        price18: "$28",
        price1Slice: "$4",
        price2Slices: "$7",
      },
      {
        name: "Parmigiana",
        description: "San Marzano tomato sauce, mozzarella, eggplant, parmesan, basil",
        price14: "$19.5",
        price18: "$29.5",
        price1Slice: "$4",
        price2Slices: "$7",
      },
      {
        name: "Prosciutto & Arugula",
        description:
          "San Marzano tomato sauce, fresh mozzarella, prosciutto, arugula, shaved parmesan",
        price14: "$19.5",
        price18: "$29.5",
        price1Slice: "$4",
        price2Slices: "$7",
      },
    ],
    extras: [
      { name: "Rolled Lahmajoun", price: "$4.50 / $8 / $15 (#1, #2, #5)" },
      { name: "Cheese Pie", price: "$4.50 / $8 / $15 (#1, #2, #5)" },
    ],
  },
  specialty: {
    title: "Specialty",
    items: [
      { name: "Falafel", price: "$3.00" },
      { name: "Falafel Sandwich", price: "$7.99" },
      { name: "Fried Jumbo Shrimp + Cocktail Sauce (6 Pieces)", price: "$7.99" },
      { name: "Fried Jumbo Shrimp + Cocktail Sauce (12 Pieces)", price: "$15.99" },
      { name: "Add Fries and 1 Biscuit", price: "$3.99" },
      { name: "Chicken Corn Dogs (1 Piece)", price: "$3.49" },
      { name: "Chicken Corn Dogs (2 Pieces)", price: "$6.00" },
    ],
  },
  catering: {
    title: "Catering Menu",
    items: [
      { name: "Chester Sliders (12)", price: "$37.99" },
      { name: "Chester Sliders (24)", price: "$76.99" },
      { name: "Hummus (Half Sheet)", price: "$35.99" },
      { name: "Hummus (Full Sheet)", price: "$69.99" },
      { name: "Baba Ganoush (Half Sheet)", price: "$35.99" },
      { name: "Baba Ganoush (Full Sheet)", price: "$69.99" },
      { name: "Greek Salad (Half Sheet)", price: "$38.99" },
      { name: "Greek Salad (Half Sheet) + Add Chicken", price: "$53.99" },
      { name: "Greek Salad (Full Sheet)", price: "$58.99" },
      { name: "Greek Salad (Full Sheet) + Add Chicken", price: "$79.99" },
      { name: "Garden Salad (Half Sheet)", price: "$38.99" },
      { name: "Garden Salad (Half Sheet) + Add Chicken", price: "$53.99" },
      { name: "Garden Salad (Full Sheet)", price: "$58.99" },
      { name: "Garden Salad (Full Sheet) + Add Chicken", price: "$79.99" },
      { name: "Tabouli Salad (Half Sheet)", price: "$44.99" },
      { name: "Tabouli Salad (Full Sheet)", price: "$79.99" },
      { name: "Our Famous Lentil Soup (Serves 10 people)", price: "$35.99" },
      { name: "Our Famous Lentil Soup (Serves 15 people)", price: "$55.99" },
    ],
  },
};

const MenuSimons = () => {
  return (
    <Layout>
      <SEO
        title="Simon's Bistro Pizza & Lahmajoun Menu | Simon Xpress Farmington Hills, MI"
        description="View the full Simon's Bistro menu at Simon Xpress Farmington Hills. Authentic Neapolitan pizza, lahmajoun, artisanal sandwiches, and Mediterranean specialties."
        path="/simons-bistro-menu-farmington-hills"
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
          <h1 className="text-4xl font-bold text-black">Simon Bistro's Menu</h1>
          <div className="mt-2 flex flex-col gap-1">
            <p className="text-lg text-muted-foreground">
              Farmington Hills Location
            </p>
            <p className="text-lg font-semibold text-primary">
              Serving Food: 8am - 8pm
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Photo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="aspect-square overflow-hidden rounded-xl shadow-sm">
            <img 
              src="/images/photos/farmington-hills/margherita-pizza-simons-bistro.jpg" 
              alt="Margherita Pizza" 
              className="h-full w-full object-cover transition-transform hover:scale-105 duration-500"
            />
          </div>
          <div className="aspect-square overflow-hidden rounded-xl shadow-sm">
            <img 
              src="/images/photos/farmington-hills/italian-pesto-sandwich.jpg" 
              alt="Italian Pesto Sandwich" 
              className="h-full w-full object-cover transition-transform hover:scale-105 duration-500"
            />
          </div>
          <div className="aspect-square overflow-hidden rounded-xl shadow-sm">
            <img 
              src="/images/photos/farmington-hills/lahmajoun-simons-bistro.jpg" 
              alt="Authentic Lahmajoun" 
              className="h-full w-full object-cover transition-transform hover:scale-105 duration-500"
            />
          </div>
          <div className="aspect-square overflow-hidden rounded-xl shadow-sm">
            <img 
              src="/images/photos/farmington-hills/making-pizzas-3-simons-bistro.jpg" 
              alt="Making Fresh Pizza" 
              className="h-full w-full object-cover transition-transform hover:scale-105 duration-500"
            />
          </div>
        </div>

        <div className="space-y-16">
          {/* Header */}
          <div className="text-center mb-12">
            <img 
              src="/images/logos/simons-bistro-logo.png" 
              alt="Simon's Bistro Pizza and Lahmajoun Logo" 
              className="mx-auto h-32 w-auto object-contain mb-4"
            />
          </div>

          {/* Pizzas */}
          <section>
            <h3 className="text-2xl font-bold mb-6 border-b pb-2">Neapolitan Style Pizzas</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b">
                    <th className="py-4 font-bold text-lg min-w-[200px]">Item</th>
                    <th className="py-4 font-bold text-lg min-w-[100px]">14"</th>
                    <th className="py-4 font-bold text-lg min-w-[100px]">18"</th>
                    <th className="py-4 font-bold text-lg min-w-[100px]">1 Slice</th>
                    <th className="py-4 font-bold text-lg min-w-[100px]">2 Slices</th>
                  </tr>
                </thead>
                <tbody>
                  {simonsMenu.pizzas.items.map((pizza, idx) => (
                    <tr key={idx} className="border-b last:border-0 hover:bg-muted/50">
                      <td className="py-4 pr-4">
                        <div className="font-bold">{pizza.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {pizza.description}
                        </div>
                      </td>
                      <td className="py-4">{pizza.price14}</td>
                      <td className="py-4">{pizza.price18}</td>
                      <td className="py-4">{pizza.price1Slice}</td>
                      <td className="py-4">{pizza.price2Slices}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {simonsMenu.pizzas.extras.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center p-4 bg-muted/30 rounded-lg">
                  <span className="font-bold">{item.name}</span>
                  <span className="font-medium">{item.price}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Specialty */}
          <MenuSection title={simonsMenu.specialty.title} items={simonsMenu.specialty.items} />

          {/* More Items Served Daily Banner */}
          <div className="relative mb-16 overflow-hidden rounded-xl text-center text-white">
            <div className="absolute inset-0">
              <img 
                src="/images/photos/farmington-hills/simon-xpress-farmington-inside-simons-bistro.jpg" 
                alt="Simon's Bistro Pizza and Lahmajoun Interior" 
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-black/60" />
            </div>
            <div className="relative z-10 p-12">
              <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Craving Something Special?</h2>
              <p className="mb-8 text-lg text-gray-100">
                From crispy falafel to jumbo shrimp, discover our full range of fresh, made-to-order specialties available daily.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button asChild size="lg" className="bg-primary text-white hover:bg-primary/90 text-lg px-8 h-14">
                  <a href="tel:+12485550100">Call for Daily Specials</a>
                </Button>
                <Button asChild size="lg" variant="outline" className="bg-white/10 text-white hover:bg-white/20 border-white/20 text-lg px-8 h-14 backdrop-blur-sm">
                  <Link to="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>
          </div>

          {/* Catering */}
          <MenuSection id="catering" title={simonsMenu.catering.title} items={simonsMenu.catering.items} />
        </div>
      </div>
    </Layout>
  );
};

const MenuSection = ({
  title,
  description,
  items,
  id,
}: {
  title: string;
  description?: string;
  items: { name: string; description?: string; price: string; calories?: string }[];
  id?: string;
}) => (
  <section id={id} className={id ? "scroll-mt-24" : ""}>
    <h3 className="text-2xl font-bold mb-2">{title}</h3>
    {description && <p className="text-muted-foreground mb-6">{description}</p>}
    {!description && <div className="mb-6 border-b" />}
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((item, idx) => (
        <div
          key={idx}
          className="rounded-xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition-all"
        >
          <div className="flex justify-between items-start mb-2">
            <h4 className="font-bold text-lg pr-4">{item.name}</h4>
            <span className="font-bold text-primary shrink-0">{item.price}</span>
          </div>
          {item.description && (
            <p className="text-sm text-muted-foreground mb-2">{item.description}</p>
          )}
          {item.calories && (
            <p className="text-xs text-muted-foreground">Calories: {item.calories}</p>
          )}
        </div>
      ))}
    </div>
  </section>
);

export default MenuSimons;
