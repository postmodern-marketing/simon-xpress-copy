import Layout from "@/components/Layout";
import SEO from "@/components/SEO";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

// Chester's Chicken Data
const chestersMenu = {
  combos: {
    title: "Combos",
    description: "All combos include a small side and biscuit.",
    items: [
      { name: "3 Super Tenders Combo", price: "$11.49", calories: "940-1190" },
      { name: "2 Super Tenders Combo", price: "$8.99", calories: "750-1000" },
      {
        name: "3 Piece Bone-In Combo",
        description: "Two legs, one thigh, two wings, one breast",
        price: "$6.99",
        calories: "1080-1330 / 1340-1590",
      },
      {
        name: "2 Piece Bone-In Combo",
        description: "One leg, one thigh, one wing, one breast",
        price: "$5.39",
        calories: "930-1180 / 1090-1340",
      },
      { name: "Chicken Bites (8) Combo", price: "$10.99", calories: "790-1040" },
      {
        name: "Fried Chicken Sandwich Combo",
        description: "With small side",
        price: "$7.49",
        calories: "390-640",
      },
      { name: "Fried Chicken Sandwich Only", price: "$5.49", calories: "330" },
      { name: "Super Tenders Only (3)", price: "$7.99", calories: "570" },
      { name: "Super Tenders Only (2)", price: "$5.39", calories: "420 / 720" },
      { name: "Super Tenders Only (4)", price: "$9.99", calories: "760" },
      { name: "Super Tenders Only (1)", price: "$3.99", calories: "190" },
      { name: "Bone-In Chicken Only (3 Piece)", price: "$6.99", calories: "710-970" },
      { name: "Bone-In Chicken Only (2 Piece)", price: "$5.39", calories: "560-720" },
      { name: "Chicken Bites Only (8)", price: "$8.29", calories: "420" },
    ],
  },
  sides: {
    title: "Sides & More",
    items: [
      { name: "Potato Wedges (Small)", price: "$2.99", calories: "310" },
      { name: "Potato Wedges (Large)", price: "$5.99", calories: "1240" },
      { name: "Mac & Cheese (Small)", price: "$2.99", calories: "170" },
      { name: "Mac & Cheese (Large)", price: "$5.99", calories: "680" },
      { name: "Mashed Potatoes w/Gravy (Small)", price: "$2.99", calories: "80" },
      { name: "Mashed Potatoes w/Gravy (Large)", price: "$5.99", calories: "325" },
      { name: "Honey Butter Biscuit", price: "$1.19", calories: "310" },
      { name: "Chicken Biscuit", price: "$4.29", calories: "400" },
      { name: "Fried Pie", price: "$1.99", calories: "330-360" },
      { name: "Dipping Sauces", price: "$0.99", calories: "15-200" },
      { name: "Livers & Gizzards (Small)", price: "$3.99", calories: "280-360 / 640-710" },
      { name: "Livers & Gizzards (Large)", price: "$6.49", calories: "" },
      { name: "Fountain Drink (24 oz)", price: "$1.99", calories: "0-400" },
      { name: "Fountain Drink (32 oz)", price: "$2.49", calories: "0-400" },
    ],
  },
  bigMeals: {
    title: "Big Meals (Bone-In or Tenders)",
    items: [
      {
        name: "8 Pc Bone-In Meal",
        description: "2 large sides, 4 biscuits",
        price: "$29.99",
        calories: "4240-6280",
      },
      { name: "8 Pc Bone-In Only", price: "$16.99", calories: "3200-5240" },
      {
        name: "12 Pc Bone-In Meal",
        description: "2 large sides, 6 biscuits",
        price: "$35.99",
        calories: "6140-8180",
      },
      { name: "12 Pc Bone-In Only", price: "$23.99", calories: "3840" },
      {
        name: "16 Pc Bone-In Meal",
        description: "2 large sides, 10 biscuits / 12 biscuits",
        price: "$44.99",
        calories: "8040-10080",
      },
      { name: "Bone-In Only (8 Pc)", price: "$16.99", calories: "1520" },
      {
        name: "Tenders Meal (8 Pc)",
        description: "2 large sides, 4 biscuits",
        price: "$29.99",
        calories: "",
      },
      { name: "Tenders Only (8 Pc)", price: "$19.99", calories: "1520" },
      {
        name: "Tenders Meal (12 Pc)",
        description: "2 large sides, 6 biscuits",
        price: "$35.99",
        calories: "4580-6620",
      },
      { name: "Tenders Only (12 Pc)", price: "$25.99", calories: "2280" },
    ],
  },
  fuelUp: {
    title: "Fuel Up Menu / Super Snacks",
    items: [
      { name: "2 Tenders with a Biscuit", price: "$7.00", calories: "690" },
      { name: "2-Pc Dark with a Biscuit", price: "$6.00", calories: "870" },
      { name: "4-Pc Dark with a Biscuit", price: "$9.00", calories: "1430" },
      { name: "6-Pc Dark with 2 Biscuits", price: "$13.00", calories: "2310" },
      { name: "2 Fried Chicken Sandwiches", price: "$10.00", calories: "660" },
      { name: "Leg, Thigh + Biscuit", price: "$6.99", calories: "870" },
      { name: "Med Livers or Gizzards + Biscuit", price: "$5.49", calories: "590-950" },
      { name: "Fried Pie", price: "$1.99", calories: "330-360" },
      { name: "Chicken Biscuit", price: "$4.29", calories: "400" },
      { name: "2 Tenders + Biscuit", price: "$6.99", calories: "690" },
      { name: "4 Pc Dark + 2 Biscuits", price: "$9.99", calories: "1900" },
      { name: "2 Chicken Sandwiches", price: "$10.00", calories: "660" },
      { name: "8 Bone-In Chicken Only", price: "$16.99", calories: "2560" },
    ],
  },
  toGo: {
    title: "To Go Menu",
    items: [
      {
        name: "Wings (Buffalo, BBQ, Stingin' Honey Garlic) (50)",
        price: "$49.99",
        calories: "",
      },
      {
        name: "Wings (Buffalo, BBQ, Stingin' Honey Garlic) (100)",
        price: "$89.99",
        calories: "",
      },
      { name: "Wings (10)", price: "$11.99", calories: "1100-1220" },
      { name: "Wings (20)", price: "$22.99", calories: "2210-2450" },
      { name: "Catfish (1)", price: "$5.00", calories: "" },
      { name: "Catfish (2)", price: "$9.00", calories: "" },
      { name: "Catfish (3)", price: "$13.00", calories: "" },
    ],
  },
  catering: {
    title: "Catering Menu",
    description: "Sides include: Mashed Potatoes, Mac & Cheese, and Wedges.",
    items: [
      {
        name: "Bone-In Meal (16 Pc)",
        description: "2 large sides, 12 biscuits",
        price: "$90.00",
        calories: "8250-10080",
      },
      {
        name: "Bone-In Meal (24 Pc)",
        description: "3 large sides, 24 biscuits",
        price: "$180.00",
        calories: "12700-16360",
      },
      {
        name: "Bone-In Meal (25 Pc)",
        description: "2 large sides, 12 biscuits",
        price: "$90.00",
        calories: "13175-16835",
      },
      {
        name: "Bone-In Meal (50 Pc)",
        description: "3 large sides, 24 biscuits",
        price: "$180.00",
        calories: "26350-33670",
      },
      {
        name: "Bone-In Meal (50 Pc)",
        description: "3 large sides, 36 biscuits",
        price: "$260.00",
        calories: "26350-33670",
      },
      {
        name: "Bone-In Meal (100 Pc)",
        description: "3 large sides, 36 biscuits",
        price: "$260.00",
        calories: "52700-67340",
      },
      {
        name: "Tenders Meal (16 Pc)",
        description: "2 large sides, 12 biscuits",
        price: "$100.00",
        calories: "6180-8010",
      },
      {
        name: "Tenders Meal (24 Pc)",
        description: "3 large sides, 24 biscuits",
        price: "$160.00",
        calories: "9595-13255",
      },
      {
        name: "Tenders Meal (25 Pc)",
        description: "2 large sides, 12 biscuits",
        price: "$100.00",
        calories: "9940-13600",
      },
      {
        name: "Tenders Meal (50 Pc)",
        description: "3 large sides, 24 biscuits",
        price: "$160.00",
        calories: "19880-27200",
      },
      {
        name: "Tenders Meal (50 Pc)",
        description: "3 large sides, 36 biscuits",
        price: "$280.00",
        calories: "19880-27200",
      },
      {
        name: "Tenders Meal (100 Pc)",
        description: "3 large sides, 36 biscuits",
        price: "$280.00",
        calories: "39760-54400",
      },
      { name: "Bone-In Only (16 Pc)", price: "$45.00", calories: "5120" },
      { name: "Bone-In Only (24 Pc)", price: "$90.00", calories: "7680" },
      { name: "Bone-In Only (25 Pc)", price: "$45.00", calories: "8000" },
      { name: "Bone-In Only (50 Pc)", price: "$90.00", calories: "16000" },
      { name: "Bone-In Only (50 Pc)", price: "$170.00", calories: "16000" },
      { name: "Bone-In Only (100 Pc)", price: "$170.00", calories: "32000" },
      { name: "Tenders Only (16 Pc)", price: "$50.00", calories: "3050" },
      { name: "Tenders Only (24 Pc)", price: "$100.00", calories: "4575" },
      { name: "Tenders Only (25 Pc)", price: "$50.00", calories: "4765" },
      { name: "Tenders Only (50 Pc)", price: "$100.00", calories: "9530" },
      { name: "Tenders Only (50 Pc)", price: "$190.00", calories: "9530" },
      { name: "Tenders Only (100 Pc)", price: "$190.00", calories: "19060" },
      {
        name: "Wings (Buffalo, BBQ, Stingin' Honey Garlic) (50)",
        price: "$49.99",
        calories: "",
      },
      {
        name: "Wings (Buffalo, BBQ, Stingin' Honey Garlic) (100)",
        price: "$89.99",
        calories: "",
      },
      { name: "Dipping Sauces", price: "$0.99", calories: "" },
    ],
  },
};

const MenuChesters = () => {
  // Adjust this value to change the banner height (e.g., aspect-[3/1] is taller, aspect-[5/1] is skinnier)
  const bannerClass = "aspect-[4/1]";

  return (
    <Layout>
      <SEO
        title="Chester's Chicken Menu | Simon Xpress Farmington Hills, MI"
        description="View the full Chester's Chicken menu at Simon Xpress Farmington Hills. Fresh fried chicken, tenders, combos, biscuits, and sides. Serving 8am-8pm daily."
        path="/chesters-chicken-menu-farmington-hills"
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
          <h1 className="text-4xl font-bold text-black">Chester's Chicken Menu</h1>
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
        {/* Banner Image */}
        <div className={`mb-12 ${bannerClass} w-full overflow-hidden rounded-xl shadow-lg`}>
          <img 
            src="/images/photos/farmington-hills/chesters-chicken-banner.jpg" 
            alt="Chester's Chicken Display" 
            className="h-full w-full object-cover"
          />
        </div>

        <div className="space-y-16">
          {/* Header */}
          <div className="text-center mb-12">
            <img
              src="/images/logos/chesters-chicken-logo.png"
              alt="Chester's Chicken"
              className="h-24 mx-auto mb-4 object-contain"
            />
          </div>

          {/* Combos */}
          <MenuSection
            title={chestersMenu.combos.title}
            description={chestersMenu.combos.description}
            items={chestersMenu.combos.items}
          />

          {/* Sides */}
          <MenuSection title={chestersMenu.sides.title} items={chestersMenu.sides.items} />

          {/* Big Meals */}
          <MenuSection
            title={chestersMenu.bigMeals.title}
            items={chestersMenu.bigMeals.items}
          />

          {/* Fuel Up */}
          <MenuSection title={chestersMenu.fuelUp.title} items={chestersMenu.fuelUp.items} />

          {/* To Go */}
          <MenuSection title={chestersMenu.toGo.title} items={chestersMenu.toGo.items} />

          {/* Catering */}
          <MenuSection
            id="catering"
            title={chestersMenu.catering.title}
            description={chestersMenu.catering.description}
            items={chestersMenu.catering.items}
          />

          {/* CTA Banner */}
          <div className="relative mt-16 overflow-hidden rounded-xl text-center text-white">
            <div className="absolute inset-0">
              <img 
                src="/images/photos/farmington-hills/chesters-chicken-banner.jpg" 
                alt="Chester's Chicken" 
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-black/60" />
            </div>
            <div className="relative z-10 p-12">
              <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Ready for the Crunch?</h2>
              <p className="mb-8 text-lg text-gray-100 max-w-2xl mx-auto">
                Our chicken is hand-breaded and fried fresh all day. Stop by today for the perfect meal!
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

export default MenuChesters;
