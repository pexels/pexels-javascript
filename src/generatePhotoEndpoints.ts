import createFetchWrapper from "./createFetchWrapper";
import {
  Photo,
  PaginationParams,
  PhotoFilterParams,
  ErrorResponse,
  Photos,
  PhotosWithTotalResults,
  WithHeaders,
} from "./types";
import { isPhotos } from "./typeCheckers";

type SearchReturn = (PhotosWithTotalResults | ErrorResponse) & WithHeaders;
type CuratedReturn = (Photos | ErrorResponse) & WithHeaders;
type ShowReturn = (Photo | ErrorResponse) & WithHeaders;
type RandomReturn = (Photo | ErrorResponse) & WithHeaders;

export default function generatePhotoEndpoints(apiKey: string) {
  const fetchWrapper = createFetchWrapper(apiKey, "photo");

  return {
    search(
      params: PaginationParams & PhotoFilterParams & { query: string }
    ): Promise<SearchReturn> {
      return fetchWrapper(`/search`, params);
    },
    curated(params: PaginationParams = {}): Promise<CuratedReturn> {
      return fetchWrapper(`/curated`, params);
    },
    show({ id }: { id: string | number }): Promise<ShowReturn> {
      return fetchWrapper(`/photos/${id}`);
    },
    async random(): Promise<RandomReturn> {
      const randomPage = Math.floor(1000 * Math.random());
      const response = await this.curated({ page: randomPage, per_page: 1 });

      if (isPhotos(response)) {
        const photo = response.photos[0];

        Object.defineProperty(photo, "headers", {
          value: response.headers,
          enumerable: false,
        });

        return photo as RandomReturn;
      }

      return response as RandomReturn;
    },
  };
}
