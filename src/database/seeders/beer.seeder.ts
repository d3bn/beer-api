import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';
import { Beer, BeerType } from '../../entities/beer.entity';

// A set of curated beers that are always seeded for consistency
const FEATURED_BEERS: Partial<Beer>[] = [
  {
    name: 'Pliny the Elder',
    type: BeerType.IPA,
    brewery: 'Russian River Brewing',
    country: 'United States',
    description: 'A legendary double IPA with intense hop aroma of pine, citrus, and floral notes balanced by a clean malt backbone. One of the most celebrated IPAs in the world.',
    abv: 8.0,
    ibu: 100,
    isAvailable: true,
  },
  {
    name: 'Guinness Draught',
    type: BeerType.STOUT,
    brewery: 'Guinness',
    country: 'Ireland',
    description: 'The world\'s most iconic dry stout. Velvety smooth with a creamy tan head, roasted barley bitterness, and notes of coffee and dark chocolate.',
    abv: 4.2,
    ibu: 45,
    isAvailable: true,
  },
  {
    name: 'Pilsner Urquell',
    type: BeerType.PILSNER,
    brewery: 'Pilsner Urquell Brewery',
    country: 'Czech Republic',
    description: 'The original pilsner, brewed in Plzeň since 1842. Brilliant golden clarity, rich malt flavour, and the signature bitterness of Bohemian Saaz hops.',
    abv: 4.4,
    ibu: 40,
    isAvailable: true,
  },
  {
    name: 'Duvel',
    type: BeerType.ALE,
    brewery: 'Duvel Moortgat',
    country: 'Belgium',
    description: 'A strong golden ale with a rocky white head, fine carbonation, and complex yeast-driven aromas of pear, anise, and subtle spice. Deceptively drinkable.',
    abv: 8.5,
    ibu: 32,
    isAvailable: true,
  },
  {
    name: 'Weihenstephaner Hefeweissbier',
    type: BeerType.WHEAT,
    brewery: 'Weihenstephaner',
    country: 'Germany',
    description: 'Brewed at the world\'s oldest brewery. A quintessential Bavarian Hefeweizen with banana and clove aromas, a hazy golden pour, and a refreshingly soft finish.',
    abv: 5.4,
    ibu: 14,
    isAvailable: true,
  },
  {
    name: 'Cantillon Gueuze',
    type: BeerType.SOUR,
    brewery: 'Brasserie Cantillon',
    country: 'Belgium',
    description: 'A masterclass in spontaneous fermentation. Blending lambics of one, two, and three years creates a complex, tart, and funky sour with notes of lemon, oak, and green apple.',
    abv: 5.0,
    ibu: 11,
    isAvailable: true,
  },
  {
    name: 'Saison Dupont',
    type: BeerType.SAISON,
    brewery: 'Brasserie Dupont',
    country: 'Belgium',
    description: 'The benchmark Belgian farmhouse ale. Dry and effervescent with fruity esters, herbal and spicy hop notes, and a characteristically long, bitter finish.',
    abv: 6.5,
    ibu: 30,
    isAvailable: true,
  },
  {
    name: 'Sierra Nevada Pale Ale',
    type: BeerType.PALE_ALE,
    brewery: 'Sierra Nevada Brewing',
    country: 'United States',
    description: 'The beer that defined American craft brewing. Piney and floral Cascade hops balance a firm malt backbone in this enduring classic.',
    abv: 5.6,
    ibu: 38,
    isAvailable: true,
  },
];

export class BeerSeeder implements Seeder {
  async run(
    dataSource: DataSource,
    factoryManager: SeederFactoryManager,
  ): Promise<void> {
    const repo = dataSource.getRepository(Beer);

    // Seed featured beers idempotently
    let seeded = 0;
    for (const beer of FEATURED_BEERS) {
      const exists = await repo.findOne({ where: { name: beer.name } });
      if (!exists) {
        await repo.save(repo.create(beer));
        seeded++;
      }
    }
    console.log(`✅ Featured beers: ${seeded} seeded, ${FEATURED_BEERS.length - seeded} already existed`);

    // Seed random beers via factory
    const beerFactory = factoryManager.get(Beer);
    await beerFactory.saveMany(40);
    console.log('✅ Seeded 40 random beers via factory');
  }
}
