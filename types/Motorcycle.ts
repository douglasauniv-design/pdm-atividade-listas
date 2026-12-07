// Formato de cada moto no arquivo motorcycles.json
export interface Motorcycle {
  id: string;
  brand: string;
  model: string;
  year: number;
  category: string;
}

// Formato que a SectionList espera: um título e os itens daquela seção
export interface MotorcycleSection {
  title: string;
  data: Motorcycle[];
}
