let result = {};
try {
  const path = $request.url.split("?")[0];
  const payload = JSON.parse($response.body);
  if (payload.errCode === "0" || payload.errCode === 0) {
    if (path.endsWith("/getSplash") && Array.isArray(payload.infos)) {
      payload.infos = [];
      result = { body: JSON.stringify(payload) };
    } else if (path.endsWith("/adConfig/get") && payload.data && payload.data.splashAd) {
      const splash = payload.data.splashAd;
      splash.on = false;
      splash.adList = [];
      if (splash.hotStart && typeof splash.hotStart === "object") {
        splash.hotStart.on = false;
      }
      result = { body: JSON.stringify(payload) };
    }
  }
} catch (_) {
  result = {};
}
$done(result);
