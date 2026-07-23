import image2 from '../assets/images/image2.jpeg';
import image4 from '../assets/images/image4.jpeg';
import image5 from '../assets/images/image5.jpeg';

const collections = [
  {
    id: 1,
    image: image2,
    alt: "Collection 1"
  },
  {
    id: 2,
    image: image4,
    alt: "Collection 2"
  },
  {
    id: 3,
    image: image5,
    alt: "Collection 3"
  }
];

export default function ShopByCollection() {
  return (
    <section className="py-20 px-6 md:px-12 max-w-[1400px] mx-auto">
      <h2 className="text-3xl md:text-4xl font-serif text-center mb-16 text-gray-900">
        Shop By Collection
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
        {collections.map((item) => (
          <div key={item.id} className="aspect-[3/4] overflow-hidden group cursor-pointer bg-gray-50 relative">
            <img 
              src={item.image}
              alt={item.alt}
              className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
