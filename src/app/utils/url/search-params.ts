import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";

interface SetSearchParamOptions {
  /**
   * Swap the current history entry instead of adding one. Use it when the app
   * picked the param, not the user — a default the user never asked for should
   * not be something they have to press Back through.
   */
  replace?: boolean;
}

export const useSetSearchParams = () => {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const createQueryString = useCallback(
    (name: string, value: string | null) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value === null) {
        params.delete(name);
      } else {
        params.set(name, value);
      }
      return params.toString();
    },
    [searchParams]
  );

  const set = (
    name: string,
    value: string | null,
    options?: SetSearchParamOptions
  ) => {
    const url = pathname + "?" + createQueryString(name, value);
    return options?.replace ? router.replace(url) : router.push(url);
  };

  return set;
};
