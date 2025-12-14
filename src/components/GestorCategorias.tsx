import CategoryList from "./CategoryList";
import useCategories from "../hooks/useCategories";

const GestorCategorias = () => {
    const {
        categories,
        loading,
    } = useCategories();
    
    return (
        <div className="container mx-auto max-w-7xl">
            <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-10 tracking-tight">
                Listado de Categorías
            </h1>

            <CategoryList
                categories={categories}
                loading={loading} 
            />
        </div>
    );
}

export default GestorCategorias;