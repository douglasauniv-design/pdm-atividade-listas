import { Motorcycle, MotorcycleSection } from "../types/Motorcycle";

// Transforma o array plano em seções agrupadas pela categoria
export function groupByCategory(motorcycles: Motorcycle[]): MotorcycleSection[] {
  // Objeto indexado pela categoria: achar o grupo de cada moto é imediato
  const groups: Record<string, Motorcycle[]> = {};

  // Uma única passada pelas 1000 motos
  for (const motorcycle of motorcycles) {
    if (!groups[motorcycle.category]) {
      groups[motorcycle.category] = [];
    }
    groups[motorcycle.category].push(motorcycle);
  }

  // Converte o objeto em seções, com as categorias em ordem alfabética
  return Object.keys(groups)
    .sort()
    .map((category) => ({ title: category, data: groups[category] }));
}
