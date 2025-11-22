import {useState, useEffect} from 'react';
import {ChevronRight} from 'lucide-react';
import {supabase, Product} from '../lib/supabase';
import {ProductCard} from './ProductCard';

type CategorySectionProps = {
    title: string;
    category: string;
    onAuthRequired: () => void;
};

export function CategorySection({title, category, onAuthRequired}: CategorySectionProps) {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    const mergeData = [
        {id: "d2944b3c-cec9-4610-843a-7b92eed2715f", img: "https://i.imgur.com/7GA8046.jpeg"},
        {id: "4a26bec4-dc8b-4ab2-bec1-b7e07cf194fe", img: "https://i.imgur.com/lftWzqr.jpeg"},
        {id: "b6b19698-7593-4548-ae72-f54cad539b69", img: "https://i.imgur.com/vcCODl5.jpeg"},
        //Blusas
        {id: "0f819a0b-8366-47b5-a9ab-85636b13c005", img: "https://i.imgur.com/rKb5eK5.jpeg",},
        {id: "bfca3e47-1f95-45be-8a06-9d8aee51b648", img: "https://i.imgur.com/g2ahfu0.jpeg"},
        {id: "7f50cda5-7c54-4bc5-9463-d1b44fcf7bae", img: "https://i.imgur.com/kjXljd1.jpeg"},
        //Vestidos
        {id: "52e76996-df82-416c-90dc-8927d3a7819c", img: "https://i.imgur.com/5tYfiz5.jpeg"},
        {id: "40a82fdb-d8bb-4f20-807c-9f4ac1859c78", img: "https://i.imgur.com/iPG2woV.jpeg"},
        {id: "470d94a1-d099-41db-8529-f6b55ba1f188", img: "https://i.imgur.com/5fvTo1B.jpeg"},
        //Faldas
        {id: "e8dadf02-2b85-4655-9663-9d7a458339b2", img: "https://i.imgur.com/VwBHmQ2.jpg"},
        {id: "5ab519ec-f649-4d69-b1b9-7b9d569be0d9", img: "https://i.imgur.com/Swsrmjg.jpeg"},
        {id: "c262dcce-1950-4ecf-a590-96f1443d1d55", img: "https://i.imgur.com/jjx4qPJ.jpg"},
        //Conjuntos
        {id: "75e1da9f-e8c1-44e9-b900-ede86b8c5f2a", img: "https://i.imgur.com/mw9u5Un.jpeg"},
        {id: "465e1bb4-5d97-4a22-8b9e-b34542f8591e", img: "https://i.imgur.com/yln1FqR.jpeg"},
        {id: "c9f96f6b-b5e1-4297-9740-c47d77312efc", img: "https://i.imgur.com/sRvlvIF.jpeg"},
        //nuevos
        {id: "09d566e6-79b5-4caa-943b-683b3e165309", img: "https://i.imgur.com/FrEpEz2.jpeg"},
        {id: "8945d576-5710-40ee-8aee-b37316468eab", img: "https://i.imgur.com/NhCI8iG.jpeg"},
        {id: "027d9e00-497a-4a0b-a2fc-af756ee2dffd", img: "https://i.imgur.com/wbXt8ZC.jpeg"},
        {id: "69b0204a-1e43-4cde-8b6b-a2faa18473f4", img: "https://i.imgur.com/2Ez9J9v.jpeg"},
    ]
    useEffect(() => {
        loadProducts();
    }, [category]);

    const loadProducts = async () => {
        try {
            const {data, error} = await supabase
                .from('products')
                .select('*')
                .eq('category', category)
                .order('featured', {ascending: false})
                .limit(4);

            if (error) throw error;

            for (const p of data) {
                const nProductImage = mergeData.find(e => e.id === p.id);
                if (nProductImage) {
                    p.image_url = nProductImage.img;
                    if(nProductImage.name) {
                      p.name = nProductImage.name;
                    }

                    if(nProductImage.description) {
                      p.description = nProductImage.description;
                    }
                }
            }
            setProducts(data || []);
        } catch (error) {
            console.error('Error loading products:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="py-8">
                <p className="text-center text-gray-600">Cargando...</p>
            </div>
        );
    }

    if (products.length === 0) {
        return null;
    }

    return (
        <section className="py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-3xl font-bold text-gray-900">{title}</h2>
                    <button
                        className="flex items-center space-x-1 text-[#9C0666] hover:text-[#7d0552] font-semibold transition-colors">
                        <span>Ver todo</span>
                        <ChevronRight size={20}/>
                    </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {products.map(product => (
                        <ProductCard key={product.id} product={product} onAuthRequired={onAuthRequired}/>
                    ))}
                </div>
            </div>
        </section>
    );
}
