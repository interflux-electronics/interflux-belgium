import type { Icon } from '$lib/components/Svg.svelte';

export interface Country {
  id: string;
  nameNative?: string;
  nameEnglish?: string;
}

export interface Category {
  id: string;
  label: string;
  long?: string;
  icon: Icon;
}

export interface Language {
  id: string;
  label: string;
}

export interface ProductVideo {
  // database
  id: string;
  video: Video;
  product: Product;
  public: boolean;
  rank: number;

  // extended
  // ...
}

export interface ProductImage {
  // database
  id: string;
  image: Image;
  product: Product;
  public: boolean;
  rank: number;

  // extended
  // ...
}

export interface Image {
  // database
  id: string;
  path: string;
  alt: string;
  variations: ImageVariationList;
  caption: string;
  company: Company;
  productImages: ProductImage[];

  // extended
  // ...
}

export interface Video {
  // database
  id: string;
  path: string;
  title: string;
  variations: ImageVariationList;
  productVideos: ProductVideo[];

  // extended
  // ...
}

// not in database
export interface ImageVariant {
  url: string;
  width: string;
  height: string;
  alt: string;
}

export type ImageSize = `${number}x${number}`;
export type ImageExtension = 'webp' | 'jpg' | 'png' | 'svg' | 'mp4' | 'webm' | 'ogg';
export type ImageSuffix = `@${ImageSize}.${ImageExtension}`;
export type ImageVariationList =
  | ImageSuffix
  | `${ImageSuffix},${ImageSuffix}`
  | `${ImageSuffix},${ImageSuffix},${ImageSuffix}`
  | `${ImageSuffix},${ImageSuffix},${ImageSuffix},${ImageSuffix}`;

export type GroupBy = 'mainFamily' | 'subFamily' | 'alloy' | 'mainFamilyForUse' | 'none';

export interface Product {
  // database
  id: string;
  name: string;
  mainFamily: ProductFamily;
  subFamily: ProductFamily;
  label: string;
  pitch: string;
  summary: string;
  instructions: string;
  status: 'new' | 'popular' | 'recommended' | 'outdated' | 'discontinued' | 'offline';
  avatarAlt: string;
  avatarCaption: string;
  avatarPath: string;
  avatarVariations: ImageVariationList;
  compliesWithIec: boolean;
  compliesWithIpcjstd004A: boolean;
  compliesWithIpcjstd004B: boolean;
  compliesWithIpcjstd005: boolean;
  compliesWithIso: boolean;
  compliesWithRohs: boolean;
  documents: Document[];
  frontPageRank: boolean;
  image: Image;
  onFrontPage: boolean;
  productDocuments: ProductDocument[];
  productImages: ProductImage[];
  productQualities: ProductQuality[];
  productUses: ProductUse[];
  productVideos: ProductVideo[];
  properties: string;
  qualities: Quality[];
  rankAmongFamily: number;
  superiorProduct: Product;
  testResults: string;
  uses: Use[];

  // extended
  familyLabel: string;
}

export interface ProductFamily {
  id: string;
  nameSingle?: string;
  namePlural?: string;
  productFamily?: string;
  rank?: number;
  slug?: string;
  gist?: string;
  theFullMonty?: string;
  products?: Product[];
}

export interface Use {
  // database
  id: string;
  slug: string;
  text: string;
  icon?: string;
  gist?: string;
  rank?: number;
  image?: Image;
  products?: Product[];
  productUses?: ProductUse[];

  // extended
  iconURL: string;
}

export interface Quality {
  // database
  id: string;
  slug: string;
  text: string;
  icon?: string;
  gist?: string;
  rank?: number;
  products?: Product[];
  productQualities?: ProductQuality[];

  // extended
  iconURL: string;
}

export interface ProductUse {
  product: Product;
  use: Use;
  showAlternativeAvatar: boolean;
  rankAmongProducts: number;
  image: Image;
}

export interface ProductQuality {
  product: Product;
  quality: Quality;
  showAlternativeAvatar: boolean;
  rankAmongProducts: number;
  image: Image;
}

export interface Event {
  id: string;
  name: string;
  dates: string;
  startDate: string;
  endDate: string;
  city: string;
  description: string;
  website: string;
  country: Country;
  hasEnded: boolean;
  hasRegistrationForm: boolean;
  datesCombined: string;
  websiteShort: string;
}

export interface Document {
  id: string;
  name: string;
  path: string;
  variations: string;
  documentCategory: DocumentCategory;
  productDocuments: ProductDocument[];
}

export interface DocumentCategory {
  id: string;
}

export interface DocumentVariation {
  // extended
  id: string;
  label: string;
  language: Language;
  category: Category;
  url?: string;
  onClick?: (v: DocumentVariation) => void;
}

export interface ProductDocument {
  id: string;
}

export interface Person {
  id: string;
  fullName: string;
  avatarPath: string;
  avatarVariations: ImageVariationList;
  avatarAlt: string;
}

export interface CompanyMember {
  id: string;
  title: string;
  email?: string;
  phone?: string;
  landline?: string;

  publicEmail: boolean;
  publicPhone: boolean;
  publicLandline: boolean;

  phoneForRobots?: string;
  landlineForRobots?: string;

  person: Person;
}

export interface CompanyMarket {
  id: string;
  rankAmongCompanies: number;
  rankAmongCountries: number;
  companyIsRecommended: boolean;
  company: Company;
  country: Country;
}

export interface Company {
  id: string;
  slug: string;
  businessName: string;
  country?: Country;
  legalName?: string;
  address?: string;
  order?: number;
  publicMembers?: CompanyMember[];
  companyMarkets?: CompanyMarket[];
  website?: string;
  emailGeneral?: string;
  emailSupport?: string;
  emailOrders?: string;
  emailAccounting?: string;
  phone?: string;
  landline?: string;
  fax?: string;
  description?: string;
  longitude?: string;
  latitude?: string;
  coordinates?: { lon: number; lat: number };
  websiteForRobots?: string;
  websiteForHumans?: string;
  phoneForRobots?: string;
  phoneForHumans?: string;
  faxForRobots?: string;
  faxForHumans?: string;
  hasOneEmail?: boolean;
  hasMultipleContacts?: boolean;
  isHeadquarter?: boolean;
}

export interface Device {
  type: string;
}

export interface Webinar {
  id: string;
  title: string;
  topic: string;
  audience: string;
  url: string;
  startTime: number;
  duration: number;
  public: boolean;
  isUpcoming: boolean;
  imagePath: string;
  imageVariations: string;
  imageCaption: string;
  imageAlt: string;
  person: Person;
  image: Image;
  video: Video;
  document: Document;
}
