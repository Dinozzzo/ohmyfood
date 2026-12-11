import MenuItem from "@/components/MenuItem/MenuItem";
import RestaurantHeader from "@/components/RestaurantHeader/RestaurantHeader";
import { restaurants } from "@/data/restaurants.json";
import Image from "next/image";
import { notFound } from "next/navigation";

export default async function RestaurantPage({ params }) {
  const { slug } = await params;
  const restaurant = restaurants.find((restaurant) => restaurant.slug === slug);

  if (!restaurant) {
    notFound();
  }

  return (
    <>
      <div className="heroImage">
        <Image className="image" src={restaurant.image} alt={restaurant.name} fill priority />
      </div>
      <div className="mainWrapper">
        <RestaurantHeader name={restaurant.name} />
        <div className="contentWrapper">
          <div className="menu">
            {Object.entries(restaurant.menu).map(([category, dishes]) => (
              <section key={category}>
                <h3 className="sectionTitle">{category}</h3>
                {dishes.map((dish, index) => (
                  <MenuItem key={dish.nom} item={dish} index={index} />
                ))}
              </section>
            ))}
          </div>
          <button type="button" className="orderButton">
            Commander
          </button>
        </div>
      </div>
    </>
  );
}
