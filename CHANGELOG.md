# Changelog

## 1.1.1

- Fixed: the `otherAmenities` type spells `apartmentCommunity` correctly, as the API now does.

## 1.1.0

- Fixed: every request returned 404, because the client called an old address.
- Fixed: lists with one item were rejected as invalid.
- Renamed: `@scrapeit-cloud/zillow-api` is now `zillow-scraper-api`.
- Fixed: the TypeScript types now compile and match the module.
- Changed: errors carry `statusCode` and `validationErrors`.
- Removed: the `listingType` type, which the API no longer has. Use `listingPublishOptions`.
- Added: a request timeout of 300 seconds.
