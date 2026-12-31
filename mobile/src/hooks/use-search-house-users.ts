import { SearchHouseUsersResponse } from "@/models/house-member";
import { ApiRoutes } from "@/routes/routes";
import useApiQuery from "./use-api-query";
import { useHouseId } from "./use-house";

/** The server only finds somebody by their whole email address. */
export const isEmailAddress = (value: string) => /^\S+@\S+\.\S+$/.test(value);

const useSearchHouseUsers = (query: string, enabled = true) => {
  const houseId = useHouseId();
  const searchQuery = query.trim();

  return useApiQuery<SearchHouseUsersResponse>(ApiRoutes.HouseUsers, {
    searchParams: { houseId: houseId ?? "", query: searchQuery },
    queryConfig: {
      enabled: Boolean(houseId && isEmailAddress(searchQuery) && enabled),
      staleTime: 1000 * 30,
    },
  });
};

export default useSearchHouseUsers;
