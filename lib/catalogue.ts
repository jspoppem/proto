export type Attributes = { sweetness: number; acidity: number; body: number; fruit: number; tannin: number };
export type Wine = {
  id: string;
  name: string;
  maker: string;
  grape: string;
  colour: "white" | "red" | "rose" | "sparkling";
  region: string;
  bc: boolean;
  price: number;
  attributes: Attributes;
  notes: string[];
  pairing: string;
};

const rows: [string, string, string, Wine["colour"], string, boolean, number, number[], string[], string][] = [
  ["Orchard Light", "Valley & Vine", "Pinot Gris", "white", "Okanagan Valley, BC", true, 23, [1,4,2,4,0], ["Pear", "Green apple", "Citrus"], "Roasted vegetables"],
  ["Coastal Daybreak", "Salt & Stone", "Sauvignon Blanc", "white", "Vancouver Island, BC", true, 26, [0,5,1,4,0], ["Lime", "Gooseberry", "Herbs"], "Goat cheese toast"],
  ["Golden Hour", "Sunfold Cellars", "Chardonnay", "white", "Okanagan Valley, BC", true, 29, [1,3,4,3,0], ["Apple", "Vanilla", "Toast"], "Mushroom risotto"],
  ["Riverbend", "North Orchard", "Riesling", "white", "Similkameen Valley, BC", true, 24, [3,5,2,5,0], ["Peach", "Lemon", "Apricot"], "Ginger tofu"],
  ["Alpine Meadow", "Maison du Lac", "Pinot Blanc", "white", "Alsace, France", false, 21, [1,3,2,3,0], ["Apple", "White flowers", "Pear"], "Vegetable quiche"],
  ["Lemon Grove", "Casa Serena", "Vermentino", "white", "Sardinia, Italy", false, 22, [0,4,2,3,0], ["Lemon", "Almond", "Sea salt"], "Lemon pasta"],
  ["Sunday Terrace", "Sol Claro", "Vinho Verde", "white", "Minho, Portugal", false, 18, [1,5,1,4,0], ["Lime", "Melon", "Apple"], "Summer salads"],
  ["Stonefruit", "Valley & Vine", "Viognier", "white", "Okanagan Valley, BC", true, 27, [2,2,4,5,0], ["Apricot", "Peach", "Flowers"], "Mild vegetable curry"],
  ["Moon Garden", "Fern House", "Gewurztraminer", "white", "Okanagan Valley, BC", true, 25, [3,2,3,5,0], ["Lychee", "Rose", "Ginger"], "Spiced noodles"],
  ["Old Orchard", "North Orchard", "Chenin Blanc", "white", "Stellenbosch, South Africa", false, 20, [1,4,3,4,0], ["Quince", "Apple", "Honey"], "Roast squash"],
  ["Wild Coast", "Salt & Stone", "Albarino", "white", "Rias Baixas, Spain", false, 28, [0,5,2,4,0], ["Lemon", "Peach", "Saline"], "Herbed potatoes"],
  ["Harvest Gold", "Sunfold Cellars", "Late Harvest Riesling", "white", "Okanagan Valley, BC", true, 34, [5,4,3,5,0], ["Apricot", "Honey", "Citrus"], "Fruit tart"],
  ["Soft Landing", "Fern House", "Pinot Noir", "red", "Okanagan Valley, BC", true, 30, [0,4,2,4,2], ["Cherry", "Raspberry", "Earth"], "Mushroom flatbread"],
  ["Cedar & Sky", "Ridge Assembly", "Merlot", "red", "Okanagan Valley, BC", true, 28, [1,3,4,4,3], ["Plum", "Blackberry", "Cedar"], "Lentil shepherd's pie"],
  ["Desert Road", "Ridge Assembly", "Cabernet Sauvignon", "red", "Okanagan Valley, BC", true, 36, [0,3,5,4,5], ["Blackcurrant", "Cedar", "Cocoa"], "Grilled portobello"],
  ["Evening Ember", "Sunfold Cellars", "Syrah", "red", "Similkameen Valley, BC", true, 32, [0,3,5,4,4], ["Blackberry", "Pepper", "Olive"], "Smoky eggplant"],
  ["Cherry Lane", "Maison du Lac", "Gamay", "red", "Beaujolais, France", false, 25, [0,5,1,5,1], ["Cherry", "Violet", "Cranberry"], "Herbed lentils"],
  ["Tuscan Table", "Casa Serena", "Sangiovese", "red", "Tuscany, Italy", false, 24, [0,5,3,3,4], ["Sour cherry", "Herbs", "Leather"], "Tomato pasta"],
  ["Velvet Hills", "Sol Claro", "Malbec", "red", "Mendoza, Argentina", false, 22, [1,3,5,5,4], ["Plum", "Blackberry", "Cocoa"], "Charred vegetables"],
  ["Red Earth", "Bodega Brisa", "Tempranillo", "red", "Rioja, Spain", false, 27, [0,3,4,3,4], ["Cherry", "Vanilla", "Spice"], "Roasted peppers"],
  ["Wild Raspberry", "Fern House", "Gamay", "red", "Okanagan Valley, BC", true, 26, [1,4,2,5,1], ["Raspberry", "Cherry", "Flowers"], "Vegetable tart"],
  ["Deep Roots", "Valley & Vine", "Cabernet Franc", "red", "Okanagan Valley, BC", true, 33, [0,4,4,3,4], ["Raspberry", "Herbs", "Pepper"], "Bean stew"],
  ["Terrace Rose", "Valley & Vine", "Pinot Noir Rose", "rose", "Okanagan Valley, BC", true, 24, [1,4,2,4,0], ["Strawberry", "Watermelon", "Citrus"], "Tomato salad"],
  ["Petal Pink", "Maison du Lac", "Grenache Rose", "rose", "Provence, France", false, 28, [0,4,1,3,0], ["Peach", "Citrus", "Herbs"], "Olive tapenade"],
  ["Berry Blush", "Fern House", "Rose Blend", "rose", "Vancouver Island, BC", true, 22, [3,3,2,5,0], ["Strawberry", "Raspberry", "Melon"], "Spicy chickpeas"],
  ["First Light", "North Orchard", "Brut", "sparkling", "Okanagan Valley, BC", true, 31, [0,5,2,3,0], ["Apple", "Brioche", "Lemon"], "Salted popcorn"],
  ["Little Celebration", "Casa Serena", "Prosecco", "sparkling", "Veneto, Italy", false, 20, [2,4,1,4,0], ["Pear", "Apple", "Flowers"], "Vegetable antipasti"],
  ["Peach Blossom", "Sol Claro", "Moscato", "sparkling", "Piedmont, Italy", false, 19, [5,3,1,5,0], ["Peach", "Grape", "Orange blossom"], "Peach dessert"],
];

export const wines: Wine[] = rows.map(([name, maker, grape, colour, region, bc, price, a, notes, pairing]) => ({
  id: name.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-"), name, maker, grape, colour, region, bc, price,
  attributes: { sweetness: a[0], acidity: a[1], body: a[2], fruit: a[3], tannin: a[4] }, notes, pairing,
}));

export const money = (price: number) => new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD" }).format(price);
