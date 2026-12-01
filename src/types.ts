export type CarResponse = {
  brand: string;
  model: string;
  color: string;
  registerNumber: string;
  year: number;
  price: number;
  _links: {
    self: {
      href: string;
    };
    car: {
      href: string;
    };
    owner: {
      href: string;
    };
  };
};

// Car without links: this is what the user enters in the form
export type Car = {
  brand: string;
  model: string;
  color: string;
  registerNumber: string;
  year: number;
  price: number;
};

// useMutation accepts only one parameter, so we pass car and url together
export type CarEntry = {
  car: Car;
  url: string;
};
