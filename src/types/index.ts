// A project card. url is the main link. githubUrls may be empty.
export type Project = {
  name: string;
  url: string;
  githubUrls: string[];
};

// A note or article link.
export type NoteLink = {
  name: string;
  url: string;
};

// A product is either waiting or ready to buy.
export type ProductStatus = "coming-soon" | "available";

// A digital product. price and buyUrl stay empty until they are known.
export type Product = {
  name: string;
  description: string;
  price: string;
  status: ProductStatus;
  buyUrl: string;
};

// An outside profile, including email.
export type Social = {
  name: string;
  url: string;
};
