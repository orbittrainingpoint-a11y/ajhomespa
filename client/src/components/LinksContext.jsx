import { createContext, useContext, useEffect, useState } from 'react';
import { api, BRAND } from '../lib/api.js';

const LinksContext = createContext(BRAND);

export function LinksProvider({ children }) {
  const [links, setLinks] = useState(BRAND);

  useEffect(() => {
    api.getLinks().then((l) => {
      if (l && l.phone) setLinks(l);
    }).catch(() => {});
  }, []);

  return <LinksContext.Provider value={links}>{children}</LinksContext.Provider>;
}

export function useLinks() {
  return useContext(LinksContext);
}
