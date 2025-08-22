import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

interface Icon {
  id: string;
  concept: string;
  refinedPrompt: string;
  imageUrl: string;
  category: string;
  createdAt: string;
}

const categories = ["All", "Business", "Technology", "Creative", "Education"];

export default function IconGallery() {
  const { data: icons = [], isLoading } = useQuery<Icon[]>({
    queryKey: ["/api/icons/recent"],
  });

  if (isLoading) {
    return (
      <section className="py-16 bg-white" id="gallery">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Recent Creations
            </h2>
            <p className="text-lg text-gray-600">
              Explore icons created by our community
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="bg-gray-50 rounded-xl p-6">
                <Skeleton className="w-full h-24 rounded-lg mb-3" />
                <Skeleton className="h-3 w-3/4 mx-auto" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-white" id="gallery">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4" data-testid="heading-gallery">
            Recent Creations
          </h2>
          <p className="text-lg text-gray-600">
            Explore icons created by our community
          </p>
        </div>

        {/* Gallery Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {categories.map((category, index) => (
            <Button
              key={category}
              variant={index === 0 ? "default" : "outline"}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                index === 0 
                  ? "bg-brand-indigo text-white" 
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
              data-testid={`button-filter-${category.toLowerCase()}`}
            >
              {category}
            </Button>
          ))}
        </div>

        {icons.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg" data-testid="text-no-icons">
              No icons generated yet. Be the first to create one!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
            {icons.map((icon) => (
              <div
                key={icon.id}
                className="group cursor-pointer"
                data-testid={`card-icon-${icon.id}`}
              >
                <div className="bg-gray-50 rounded-xl p-6 group-hover:shadow-lg transition-all duration-200 group-hover:scale-105">
                  <img
                    src={icon.imageUrl}
                    alt={icon.concept}
                    className="w-full h-24 object-cover rounded-lg mb-3"
                    data-testid={`img-icon-${icon.id}`}
                  />
                  <p className="text-xs text-gray-600 text-center truncate" data-testid={`text-concept-${icon.id}`}>
                    {icon.concept}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {icons.length > 0 && (
          <div className="text-center mt-8">
            <Button
              variant="outline"
              className="border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors"
              data-testid="button-load-more"
            >
              Load More Icons
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
