export function isValidPathCheck(path, isProductLinkCheck) {
  let isProtectedRoute =
    path === '/account' ||
    path === '/create' ||
    path === '/subscription' ||
    path === '/settings' ||
    path === '/addPremium' ||
    path === '/train' ||
    path === '/myRanges' ||
    path === '/addRange' ||
    path === '/editRange' ||
    path === '/editSubRange' ||
    path === '/dashboard' ||
    path === '/addPack' ||
    path === '/rng' ||
    path === '/score' ||
    path === '/leaderboard' ||
    path === '/trainHistory' ||
    path === '/subRanges' ||
    path === '/compPack' ||
    path === '/allProducts' ||
    path === '/trainHistoryAdmin' ||
    path === '/cart' ||
    path === '/testPage' ||
    path === '/post' ||
    path === '/postFlop';

  if (isProductLinkCheck && path.startsWith('/product')) {
    isProtectedRoute = true;
  }

  return isProtectedRoute;
}
