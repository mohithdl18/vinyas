'use client';
import { createContext, useContext } from 'react';

/** Current route: 'home' or a service slug. Provided by SiteShell. */
export const RouteCtx = createContext({ route: 'home' });
export const useRoute = () => useContext(RouteCtx);
