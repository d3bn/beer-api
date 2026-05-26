import { setSeederFactory } from 'typeorm-extension';
import { Beer, BeerType } from '../../entities/beer.entity';

const BEER_DATA: Record<BeerType, { names: string[]; ibuRange: [number, number]; abvRange: [number, number]; descriptions: string[] }> = {
  [BeerType.IPA]: {
    names: ['Hazy Horizon', 'Cascade Crush', 'Lupulin Dream', 'Mosaic Haze', 'Citra Burst', 'Galaxy Hop', 'Amarillo Gold', 'Double Haze'],
    ibuRange: [40, 100],
    abvRange: [5.5, 9.0],
    descriptions: [
      'A heavily hopped ale bursting with tropical fruit aromas and a bitter citrus finish.',
      'Bright and hazy with notes of mango, pineapple, and a smooth resinous bitterness.',
      'A west-coast style IPA showcasing bold pine, grapefruit, and floral hop character.',
    ],
  },
  [BeerType.PALE_ALE]: {
    names: ['Sunset Pale', 'Golden Wave', 'Hop Garden', 'Pacific Pale', 'Sierra Breeze', 'Amber Light'],
    ibuRange: [25, 45],
    abvRange: [4.5, 6.0],
    descriptions: [
      'A balanced pale ale with gentle hop bitterness, light caramel malt, and a clean finish.',
      'Crisp and refreshing with floral hop notes and a hint of biscuit malt.',
    ],
  },
  [BeerType.STOUT]: {
    names: ['Midnight Runner', 'Dark Matter', 'Black Velvet', 'Iron Forge', 'Obsidian Pour', 'Roast Master'],
    ibuRange: [25, 60],
    abvRange: [4.0, 10.0],
    descriptions: [
      'A rich and velvety stout with deep roasted coffee, dark chocolate, and a creamy finish.',
      'Bold and complex with notes of espresso, molasses, and a whisper of vanilla.',
    ],
  },
  [BeerType.PORTER]: {
    names: ['Smoky Mountain', 'Brown Bear', 'Coal Porter', 'Anchor Point', 'Dark Horizon'],
    ibuRange: [20, 40],
    abvRange: [4.0, 6.5],
    descriptions: [
      'A robust porter with smooth roasted malt, toffee sweetness, and a lightly smoky finish.',
      'Dark and approachable with chocolate and caramel notes balanced by a gentle hop bitterness.',
    ],
  },
  [BeerType.LAGER]: {
    names: ['Crystal Clear', 'Alpine Fresh', 'Golden Pillar', 'Bavarian Sun', 'Crisp Lager', 'Clean Break'],
    ibuRange: [10, 25],
    abvRange: [4.0, 5.5],
    descriptions: [
      'A clean and crisp lager with subtle malt sweetness and a refreshing dry finish.',
      'Light-bodied and well-balanced with delicate hop aroma and a smooth, easy-drinking character.',
    ],
  },
  [BeerType.PILSNER]: {
    names: ['Prague Gold', 'Bohemian Dream', 'Crystal Pils', 'Noble Hop', 'Saaz Classic'],
    ibuRange: [25, 45],
    abvRange: [4.0, 5.5],
    descriptions: [
      'A traditional Bohemian pilsner with noble Saaz hop spice and a brilliant golden clarity.',
      'Crisp and refreshing with fine carbonation, herbal hop notes, and a clean bitter finish.',
    ],
  },
  [BeerType.WHEAT]: {
    names: ['Cloud Nine', 'Hefeweizen Classic', 'Banana Split', 'Wheat Wave', 'Sunny Haze', 'Clove & Coriander'],
    ibuRange: [10, 20],
    abvRange: [4.0, 5.5],
    descriptions: [
      'A classic Bavarian Hefeweizen with aromas of banana, clove, and a soft, fluffy mouthfeel.',
      'Hazy and pale with refreshing wheat tartness, lemon zest, and subtle spice.',
    ],
  },
  [BeerType.ALE]: {
    names: ['Red Barn', 'Harvest Ale', 'Old Reliable', 'Amber Waves', 'Copper Kettle', 'Fireside Ale'],
    ibuRange: [15, 35],
    abvRange: [4.0, 6.5],
    descriptions: [
      'A traditional English-style ale with toasted malt, earthy hops, and a warm amber colour.',
      'Balanced and malty with hints of toffee, nuts, and a smooth bitterness on the finish.',
    ],
  },
  [BeerType.SOUR]: {
    names: ['Lemon Tart', 'Wild Ferment', 'Gose Grove', 'Berliner Bliss', 'Kettle Sour', 'Lambic Lane'],
    ibuRange: [5, 20],
    abvRange: [3.5, 6.0],
    descriptions: [
      'A refreshingly tart Berliner Weisse with bright lemon acidity and a clean, dry finish.',
      'Funky and complex with notes of green apple, stone fruit, and a pleasantly sour pucker.',
    ],
  },
  [BeerType.SAISON]: {
    names: ['Farmhouse Gold', 'Rustic Season', 'Belgian Fields', 'Spiced Earth', 'Wild Saison'],
    ibuRange: [20, 35],
    abvRange: [5.0, 8.0],
    descriptions: [
      'A classic Belgian farmhouse ale with fruity esters, spicy phenols, and a dry, refreshing finish.',
      'Golden and effervescent with notes of pepper, citrus zest, and a subtle earthy hop character.',
    ],
  },
};

const COUNTRIES_BY_TYPE: Record<BeerType, string[]> = {
  [BeerType.IPA]: ['United States', 'United Kingdom', 'Australia', 'Canada', 'New Zealand'],
  [BeerType.PALE_ALE]: ['United States', 'United Kingdom', 'Australia', 'Canada'],
  [BeerType.STOUT]: ['Ireland', 'United Kingdom', 'United States', 'Australia'],
  [BeerType.PORTER]: ['United Kingdom', 'United States', 'Ireland'],
  [BeerType.LAGER]: ['Germany', 'Czech Republic', 'Mexico', 'Netherlands', 'Denmark'],
  [BeerType.PILSNER]: ['Czech Republic', 'Germany', 'Poland', 'Netherlands'],
  [BeerType.WHEAT]: ['Germany', 'Belgium', 'United States', 'Austria'],
  [BeerType.ALE]: ['United Kingdom', 'Ireland', 'United States', 'Canada'],
  [BeerType.SOUR]: ['Belgium', 'Germany', 'United States', 'Denmark'],
  [BeerType.SAISON]: ['Belgium', 'France', 'United States'],
};

const BREWERIES = [
  'Stone Brewing', 'Dogfish Head', 'Sierra Nevada', 'Founders Brewing', 'Bell\'s Brewery',
  'Allagash Brewing', 'Goose Island', 'Brooklyn Brewery', 'New Belgium Brewing', 'Oskar Blues',
  'Firestone Walker', 'Deschutes Brewery', 'Lagunitas Brewing', 'Anchor Brewing', 'Rogue Ales',
  'Weihenstephaner', 'Paulaner', 'Chimay', 'Duvel Moortgat', 'Brasserie Dupont',
  'Guinness', 'Fuller\'s Brewery', 'Samuel Smith', 'Meantime Brewing', 'BrewDog',
  'Little Creatures', 'Mountain Goat Beer', 'Coopers Brewery', 'Moo Brew', 'Young Henrys',
];

export const BeerFactory = setSeederFactory(Beer, (faker) => {
  const type = faker.helpers.enumValue(BeerType);
  const data = BEER_DATA[type];
  const countries = COUNTRIES_BY_TYPE[type];

  const beer = new Beer();
  beer.name = faker.helpers.arrayElement(data.names) + ' ' + faker.helpers.arrayElement(['No.' + faker.number.int({ min: 1, max: 99 }), faker.number.int({ min: 1, max: 9 }) + '.' + faker.number.int({ min: 1, max: 9 }), '']);
  beer.name = beer.name.trim();
  beer.type = type;
  beer.brewery = faker.helpers.arrayElement(BREWERIES);
  beer.country = faker.helpers.arrayElement(countries);
  beer.description = faker.helpers.arrayElement(data.descriptions);
  beer.abv = parseFloat(
    faker.number.float({ min: data.abvRange[0], max: data.abvRange[1], fractionDigits: 1 }).toFixed(1),
  );
  beer.ibu = faker.number.int({ min: data.ibuRange[0], max: data.ibuRange[1] });
  beer.isAvailable = faker.datatype.boolean({ probability: 0.9 });
  return beer;
});
