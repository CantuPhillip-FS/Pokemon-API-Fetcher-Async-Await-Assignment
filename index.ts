type Pokemon = {
  name: string;
  height: number;
  weight: number;
  habitat: string;
  isLegendary: boolean;
  types: string[];
  Flavors: string[];
};

// The method of "mutliple fetches" I'm follow comes from this YouTube video:
// https://www.youtube.com/watch?v=gwY5wMe7Xbw
// I learned some great stuff from it!!

async function getPokemonData(id: number) {
  const array = [
    fetch(`https://pokeapi.co/api/v2/pokemon/${id}/`),
    fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}/`),
  ];
  try {
    const res = await Promise.all(array);
    const data: Array<Record<string, any>> = await Promise.all(
      res.map((item) => {
        return item.json();
      })
    );
    const height: number = await data[0].height;
    const name: string = await data[0].name;
    const weight: number = await data[0].weight;
    const habitat: string = await data[1].habitat.name;
    const isLegendary: boolean = await data[1].is_legendary;
    // 100% I had to ask ChatGPT for the TypeScript type I put on rawTypes/rawFlavors
    // However, it's not completely foreign to me as just literally I learned
    // the Record type yesterday from that O'Reilly course.
    const rawTypes: Array<Record<string, any>> = await data[0].types;
    const extractedTypes: string[] = [];
    rawTypes.forEach((obj) => extractedTypes.push(obj.type.name));
    const rawFlavors: Array<Record<string, any>> = await data[1]
      .flavor_text_entries;
    const extractedFlavors: string[] = [];
    rawFlavors.forEach((obj) => {
      if (obj.language.name === "en") {
        extractedFlavors.push(obj.flavor_text);
      }
    });

    const pokemon: Pokemon = {
      name: name,
      height: height,
      weight: weight,
      habitat: habitat,
      isLegendary: isLegendary,
      types: extractedTypes,
      Flavors: extractedFlavors,
    };

    console.log(
      `Congratulations! You've caught a ${
        name.charAt(0).toUpperCase() + name.slice(1)
      }.\n\n`,
      pokemon
    );
    return pokemon;
  } catch (error) {
    console.log(
      "Apologies, something went wrong. Please try again later.",
      error
    );
  }
}

function assignmentTask() {
  const id = Math.floor(Math.random() * 151 + 1);
  getPokemonData(id);
}

assignmentTask();
