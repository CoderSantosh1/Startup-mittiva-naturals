/** Ask the image CDN for a smaller width of a URL stored in data.json */
export const sized = (url: string, width: number) => url.replace(/([?&]w=)\d+/, `$1${width}`);
