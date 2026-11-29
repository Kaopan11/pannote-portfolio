// A project card. url is the main link. githubUrls may be empty.
export type Project = {
  name: string;
  url: string;
  githubUrls: string[];
  description: string;
  tags: string[];
  coverImage: string;
};

// A note or article link. source is the site name shown on the card.
export type NoteLink = {
  name: string;
  source: string;
  url: string;
  description: string;
};

// A product is either waiting or ready to buy.
export type ProductStatus = "coming-soon" | "available";

// A digital product. price and buyUrl stay empty until they are known.
export type Product = {
  name: string;
  platform: string;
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
