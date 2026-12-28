type Range = { min?: number, max?: number };

declare class ZillowAPI {
  constructor(apiKey: string);

  search(params: ZillowAPI.SearchParams): Promise<Record<string, any>>;
  property(params: ZillowAPI.PropertyParams): Promise<Record<string, any>>;
}

declare namespace ZillowAPI {
  type SearchParams = {
    keyword: string
    type: 'forSale' | 'forRent' | 'sold'
    sort?: 'verifiedSource' | 'homesForYou' | 'priceHighToLow' | 'priceLowToHigh' | 'paymentHighToLow'
      | 'paymentLowToHigh' | 'newest' | 'bedrooms' | 'bathrooms' | 'squareFeet' | 'lotSize'
    price?: Range
    beds?: Range
    baths?: Range
    yearBuilt?: Range
    lotSize?: Range
    squareFeet?: Range
    homeTypes?: Array<'house' | 'townhome' | 'multiFamily' | 'condo' | 'lot' | 'apartment' | 'manufactured'>
    listingPublishOptions?: Array<'ownerPosted' | 'agentListed' | 'newConstruction' | 'foreclosures'
      | 'auctions' | 'foreclosed' | 'preForeclosures'>
    hoa?: number
    propertyStatus?: Array<'comingSoon' | 'acceptingBackupOffers' | 'pendingAndUnderContract'>
    tours?: Array<'open' | '3d'>
    otherAmenities?: Array<'ac' | 'pool' | 'waterfront' | 'onsiteParking' | 'inUnitLaundry'
      | 'acceptZillowApplications' | 'incomeRestricted' | 'appartmentCommunity'>
    views?: Array<'city' | 'mountain' | 'park' | 'water'>
    pets?: Array<'allowsLargeDogs' | 'allowsSmallDogs' | 'allowsCats'>
    basement?: Array<'finished' | 'unfinished'>
    singleStoryOnly?: boolean
    hide55plusCommunities?: boolean
    daysOnZillow?: string | number
    moveInDate?: string
    mustHaveGarage?: boolean
    parkingSpotsMin?: number
    keywords?: string
    page?: number
  }

  type PropertyParams = {
    url: string
    extractAgentEmails?: boolean
  }
}

export = ZillowAPI;
