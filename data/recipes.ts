import { RecipeType, MealType, IRecipe } from "@/types/recipes"

export const recipes: RecipeType[] = [
  {
    image: "https://th.bing.com/th/id/R.99a429149891b8331ab9a4d9dcdeca89?rik=ZFGjK2aI0XNcog&riu=http%3a%2f%2fwww.pixelstalk.net%2fwp-content%2fuploads%2f2016%2f08%2fFresh-hot-delicious-food-wallpaper.jpg&ehk=YcpVrjnOnSm%2fhnTl3VFd3ve98wBRCKiyDEZj%2fJ43ix8%3d&risl=&pid=ImgRaw&r=0",
    name: "Fried Fish with vegetables",
    mealType: "dinner",
    vege: false,

  },
  {
    image: "https://www.pixelstalk.net/wp-content/uploads/2016/08/Fresh-Salad-2-fast-food-wallpaper-1920x1080.jpg",
    name: "Fresh Salad with olives",
    mealType: "breakfast",
    vege: true

  },
  {
    image: "https://static.vecteezy.com/system/resources/previews/021/333/207/original/white-plate-with-food-isolated-on-a-transparent-background-png.png",
    name: "Egg with smoked salmon",
    mealType: "breakfast",
    vege: false

  },
]




// dietType ...

export const mealTypes: MealType[] = ["breakfast", "2nd breakfast", "lunch", "snack", "dinner"]

export const exampleRecipes: IRecipe[] = [
  {
    name: "Fried Fish with vegetables",
    image: "https://th.bing.com/th/id/R.99a429149891b8331ab9a4d9dcdeca89?rik=ZFGjK2aI0XNcog&riu=http%3a%2f%2fwww.pixelstalk.net%2fwp-content%2fuploads%2f2016%2f08%2fFresh-hot-delicious-food-wallpaper.jpg&ehk=YcpVrjnOnSm%2fhnTl3VFd3ve98wBRCKiyDEZj%2fJ43ix8d&risl=&pid=ImgRaw&r=0",
    description: "Delicious fried fish with a side of fresh vegetables. Perfect for a healthy dinner.",
    steps: [
      { text: "Season the fish with salt and pepper." },
      { text: "Heat oil in a pan over medium heat." },
      { text: "Fry the fish for 3-4 minutes on each side until golden brown." },
      { text: "Serve with a side of steamed vegetables." }
    ],
    ingredients: [
      {
        id: "1",
        image: "https://example.com/fish.jpg",
        unit: "g",
        kcal: 200,
        quantity: 150,
        fat: 5,
        carbon: 0,
        protein: 30,
        availableUnits: ["g", "piece"]
      },
      {
        id: "2",
        image: "https://example.com/vegetables.jpg",
        unit: "g",
        kcal: 50,
        quantity: 100,
        fat: 0,
        carbon: 10,
        protein: 2,
        availableUnits: ["g", "cup"]
      }
    ],
    prepareTime: 20,
    portions: 1,
    tags: ["healthy", "dinner", "fish"]
  },

]
