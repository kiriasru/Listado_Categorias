import type { Category } from "../types/Category";

interface CategoryListProps {
    categories: Category[];
    loading: boolean;
}

const CategoryList = ({ categories, loading }: CategoryListProps) => {
    return(
        <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
                Categorías de Productos
            </h2>
            { loading && <div className="text-center text-gray-500 mb-4">Cargando categorías...</div>}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {
                    categories.map(category => (
                        <div key={category.id} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                            <img 
                                src={category.image || 'https://placehold.co/600x400/E5E7EB/4B5563?text=Sin+Imagen'} 
                                alt={category.name} 
                                className="w-full h-48 object-cover rounded-xl mb-4" 
                            />
                            <h3 className="text-xl font-bold text-gray-800 mb-2">{category.name}</h3>
                            <p className="text-sm text-gray-600 mb-2">
                                <span className="font-semibold">Slug:</span> {category.slug}
                            </p>
                        </div>
                    ))
                }
            </div>
        </div>
    );
}

export default CategoryList;