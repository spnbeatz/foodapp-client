import { ProductProps } from "@/types/products";

export const exampleProducts: ProductProps[] = [
    {
        name: "Pepper",
        image: "https://i5.walmartimages.com/seo/Fresh-Red-Bell-Pepper-1-Each_7be94a8e-9a5d-4f87-842f-5fe4084138ba.c95d36e140f5e0d492ca632b42e4543c.jpeg",
        calories: 32,
        protein: 1,
        fat: 1,
        carbon: 7,
        type: "vegetable",
        availableUnits: ["g", "piece", "cup"], // papryka w gramach, sztukach lub szklankach pokrojonej
    },
    {
        name: "Chicken Breast",
        image: "https://goodfinds.ph/wp-content/uploads/2022/08/Chicken-Breast.jpg",
        calories: 165,
        protein: 31,
        fat: 3.6,
        carbon: 0,
        type: "meat",
        availableUnits: ["g", "piece", "cup"], // mięso na wagę, sztuka lub w kubkach pokrojonego
    },
    {
        name: "Olive Oil",
        image: "https://cdn.pixabay.com/photo/2024/06/16/16/34/oil-8833782_1280.jpg",
        calories: 884,
        protein: 0,
        fat: 100,
        carbon: 0,
        type: "fat",
        availableUnits: ["g", "ml", "tbsp", "tsp", "cup"], // płyn – g, ml, łyżki, łyżeczki, kubki
    },
    {
        name: "Rice",
        image: "https://images.eatthismuch.com/img/101813_elm333_d1401be1-6b2c-4e2d-a21d-5c74bcbbce73.jpg",
        calories: 130,
        protein: 2.7,
        fat: 0.3,
        carbon: 28,
        type: "grain",
        availableUnits: ["g", "cup", "tbsp"], // ryż w gramach, kubkach lub łyżkach
    },
    {
        name: "Tomato",
        image: "https://i5.walmartimages.com/seo/Fresh-Slicing-Tomato-Each_a1e8e44a-2b82-48ab-9c09-b68420f6954c.04f6e0e87807fc5457f57e3ec0770061.jpeg",
        calories: 18,
        protein: 0.9,
        fat: 0.2,
        carbon: 3.9,
        type: "vegetable",
        availableUnits: ["g", "piece", "cup"], // pomidory w gramach, sztukach lub kubkach
    },
    {
        name: "Egg",
        image: "https://clipart-library.com/images_k/transparent-eggs/transparent-eggs-18.png",
        calories: 155,
        protein: 13,
        fat: 11,
        carbon: 1.1,
        type: "animal product",
        availableUnits: ["g", "piece"], // jajka w gramach lub sztukach
    },
    {
        name: "Apple",
        image: "https://pluspng.com/img-png/one-apple-png-fruit-red-apple-transparent-image-number-two-600.png",
        calories: 52,
        protein: 0.3,
        fat: 0.2,
        carbon: 14,
        type: "fruit",
        availableUnits: ["g", "piece", "cup"], // jabłka w gramach, sztukach lub kubkach pokrojonych
    },
    {
        name: "Salmon",
        image: "https://img.freepik.com/premium-photo/piece-salmon-with-herbs-white-background_997195-172.jpg",
        calories: 208,
        protein: 20,
        fat: 13,
        carbon: 0,
        type: "fish",
        availableUnits: ["g", "piece", "cup"], // łosoś w gramach, kawałkach lub kubkach kawałków
    },
    {
        name: "Broccoli",
        image: "https://1.bp.blogspot.com/-leWhxWqvytY/XUDSvLanZTI/AAAAAAAAQ_M/GiMqLTjJK2sBA9k-vq4mT_59DCg0anlqwCLcBGAs/s1600/brokul_f.png",
        calories: 55,
        protein: 3.7,
        fat: 0.6,
        carbon: 11,
        type: "vegetable",
        availableUnits: ["g", "piece", "cup"], // brokuł w gramach, różyczkach lub kubkach
    },
    {
        name: "Cheddar Cheese",
        image: "https://t3.ftcdn.net/jpg/01/24/47/44/360_F_124474490_CnWSZW8paQCOonqko9PnBDWQmHFnK60N.jpg",
        calories: 403,
        protein: 25,
        fat: 33,
        carbon: 1.3,
        type: "dairy",
        availableUnits: ["g", "cup", "tbsp"], // ser w gramach, kubkach starty lub łyżkach
    },
];

export const filterProductsByQuery = (query: string) => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return exampleProducts;

    return exampleProducts.filter(product =>
        product.name.toLowerCase().includes(normalizedQuery)
    );
};

export type UnitType = "g" | "ml" | "piece" | "tbsp" | "tsp" | "cup";

export const units: Record<UnitType, { name: string; grams: number }> = {
    g: { name: "Gram", grams: 1 },
    ml: { name: "Milliliter", grams: 1 },
    piece: { name: "Piece", grams: 50 }, // np. 1 jajko
    tbsp: { name: "Tablespoon", grams: 15 },
    tsp: { name: "Teaspoon", grams: 5 },
    cup: { name: "Cup", grams: 240 },
};
