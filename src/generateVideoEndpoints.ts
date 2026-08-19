import createFetchWrapper from "./createFetchWrapper";
import {
  PaginationParams,
  ErrorResponse,
  Video,
  Videos,
  VideoFilterParams,
  WithHeaders,
} from "./types";

type SearchReturn = (Videos | ErrorResponse) & WithHeaders;
type PopularReturn = (Videos | ErrorResponse) & WithHeaders;
type ShowReturn = Video & WithHeaders;

export default function generatePhotoEndpoints(apiKey: string) {
  const fetchWrapper = createFetchWrapper(apiKey, "video");

  return {
    search(
      params: PaginationParams &
        VideoFilterParams & {
          query: string;
        }
    ): Promise<SearchReturn> {
      return fetchWrapper(`/search`, params);
    },
    popular(
      params: PaginationParams & VideoFilterParams = {}
    ): Promise<PopularReturn> {
      return fetchWrapper(`/popular`, params);
    },
    show({ id }: { id: string | number }): Promise<ShowReturn> {
      return fetchWrapper(`/videos/${id}`);
    },
  };
}
