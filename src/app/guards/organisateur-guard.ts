import { CanActivateFn } from '@angular/router';

export const organisateurGuard: CanActivateFn = (route, state) => {
  return true;
};
