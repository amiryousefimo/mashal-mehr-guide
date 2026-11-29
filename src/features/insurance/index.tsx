import type { RouteObject } from 'react-router-dom';
import { R } from '../../contract/routes';
import { InsuranceWallet } from './Wallet';
import { Claims } from './Claims';
import { ClaimDetail } from './ClaimDetail';
import { ClaimNew } from './ClaimNew';
import { Providers } from './Providers';
import { CoverageCalculator } from './Calculator';
import { Dependents } from './Dependents';
import { InsuranceShop } from './Shop';

const rel = (p: string) => p.replace(`${R.app}/`, '');

export const insuranceRoutes: RouteObject[] = [
  { path: rel(R.insurance), element: <InsuranceWallet /> },
  { path: rel(R.claims), element: <Claims /> },
  { path: rel(R.claimNew), element: <ClaimNew /> },
  { path: rel(R.claim(':id')), element: <ClaimDetail /> },
  { path: rel(R.providers), element: <Providers /> },
  { path: rel(R.calculator), element: <CoverageCalculator /> },
  { path: rel(R.dependents), element: <Dependents /> },
  { path: rel(R.shop), element: <InsuranceShop /> },
];

export const routes = insuranceRoutes;
